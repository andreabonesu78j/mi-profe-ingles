<?php
defined( 'ABSPATH' ) || exit;

/** Creates the tables (dbDelta), seeds the 78 cards and the spreads, registers the /espiritualidad/ route. */
class Luna_Install {

	public static function activate() {
		self::install();
		Luna_App::add_rewrite();
		flush_rewrite_rules();
	}

	public static function deactivate() {
		flush_rewrite_rules();
	}

	public static function maybe_upgrade() {
		if ( get_option( 'luna_db_version' ) !== LUNA_DB_VERSION ) {
			self::install();
		}
	}

	public static function install() {
		global $wpdb;
		require_once ABSPATH . 'wp-admin/includes/upgrade.php';

		$sql     = file_get_contents( LUNA_DIR . 'data/schema.sql' );
		$sql     = preg_replace( '/--[^\n]*/', '', $sql );       // strip comments, dbDelta does not like them
		$sql     = str_replace( '{prefix}', $wpdb->prefix, $sql );
		$charset = $wpdb->get_charset_collate();
		foreach ( array_filter( array_map( 'trim', explode( ';', $sql ) ) ) as $stmt ) {
			if ( 0 === stripos( $stmt, 'CREATE TABLE' ) ) {
				dbDelta( $stmt . ' ' . $charset . ';' );
			}
		}
		self::seed();
		update_option( 'luna_db_version', LUNA_DB_VERSION );
	}

	/** Cards and spreads come from data/*.json; re-running updates the texts in place. */
	public static function seed() {
		global $wpdb;
		$cards = json_decode( file_get_contents( LUNA_DIR . 'data/cards.json' ), true );
		foreach ( (array) $cards as $c ) {
			$wpdb->replace(
				$wpdb->prefix . 'luna_cards',
				array(
					'id'           => $c['id'],
					'slug'         => $c['slug'],
					'name_es'      => $c['name'],
					'arcana'       => $c['arcana'],
					'suit'         => $c['suit'],
					'number'       => $c['number'],
					'keywords_up'  => $c['kw_up'],
					'keywords_rev' => $c['kw_rev'],
					'meaning_up'   => $c['up'],
					'meaning_rev'  => $c['rev'],
				)
			);
		}
		$spreads = json_decode( file_get_contents( LUNA_DIR . 'data/spreads.json' ), true );
		foreach ( (array) $spreads as $i => $s ) {
			$table = $wpdb->prefix . 'luna_spreads';
			$row   = array(
				'slug'       => $s['slug'],
				'name_es'    => $s['name'],
				'topic'      => $s['topic'],
				'positions'  => wp_json_encode( $s['positions'] ),
				'card_count' => count( $s['positions'] ),
				'tier'       => $s['tier'],
				'sort'       => $i,
				'active'     => 1,
			);
			$id = $wpdb->get_var( $wpdb->prepare( "SELECT id FROM $table WHERE slug = %s", $s['slug'] ) );
			if ( $id ) {
				$wpdb->update( $table, $row, array( 'id' => $id ) );
			} else {
				$wpdb->insert( $table, $row );
			}
		}
		delete_transient( 'luna_cards' );
	}
}
