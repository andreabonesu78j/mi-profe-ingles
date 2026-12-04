<?php
defined( 'ABSPATH' ) || exit;

/**
 * The only place that reads or writes the luna_* tables.
 * Every per-user method takes the user id and filters on it itself (MySQL has no row-level security).
 */
class Luna_Repo {

	private static function t( $name ) {
		global $wpdb;
		return $wpdb->prefix . 'luna_' . $name;
	}

	/** All 78 cards, public. Cached for a day; the cache is cleared when the texts are re-seeded. */
	public static function cards() {
		$cached = get_transient( 'luna_cards' );
		if ( is_array( $cached ) ) {
			return $cached;
		}
		global $wpdb;
		$rows = $wpdb->get_results( 'SELECT * FROM ' . self::t( 'cards' ) . ' ORDER BY id', ARRAY_A );
		$out  = array_map( array( __CLASS__, 'card_out' ), (array) $rows );
		set_transient( 'luna_cards', $out, DAY_IN_SECONDS );
		return $out;
	}

	public static function card( $id ) {
		foreach ( self::cards() as $c ) {
			if ( $c['id'] === (int) $id ) {
				return $c;
			}
		}
		return null;
	}

	public static function card_by_slug( $slug ) {
		foreach ( self::cards() as $c ) {
			if ( $c['slug'] === $slug ) {
				return $c;
			}
		}
		return null;
	}

	private static function card_out( $r ) {
		$id   = (int) $r['id'];
		$file = sprintf( '%02d-%s.webp', $id, $r['slug'] );
		return array(
			'id'       => $id,
			'slug'     => $r['slug'],
			'name'     => $r['name_es'],
			'arcana'   => $r['arcana'],
			'suit'     => $r['suit'],
			'number'   => (int) $r['number'],
			'kw_up'    => $r['keywords_up'],
			'kw_rev'   => $r['keywords_rev'],
			'up'       => $r['meaning_up'],
			'rev'      => $r['meaning_rev'],
			'img'      => LUNA_URL . 'assets/cards/' . $file,
			'thumb'    => LUNA_URL . 'assets/thumbs/' . $file,
		);
	}

	public static function spreads() {
		global $wpdb;
		$rows = $wpdb->get_results( 'SELECT slug, name_es, topic, positions, card_count, tier FROM ' . self::t( 'spreads' ) . ' WHERE active = 1 ORDER BY sort', ARRAY_A );
		return array_map(
			function ( $r ) {
				return array(
					'slug'       => $r['slug'],
					'name'       => $r['name_es'],
					'topic'      => $r['topic'],
					'positions'  => json_decode( $r['positions'], true ),
					'card_count' => (int) $r['card_count'],
					'paid'       => 'paid' === $r['tier'],
				);
			},
			(array) $rows
		);
	}

	/** A valid IANA zone, else the site's zone. */
	public static function tz( $user_id, $requested = '' ) {
		if ( $requested && in_array( $requested, timezone_identifiers_list(), true ) ) {
			if ( $user_id && get_user_meta( $user_id, 'luna_tz', true ) !== $requested ) {
				update_user_meta( $user_id, 'luna_tz', $requested );
			}
			return $requested;
		}
		$saved = $user_id ? get_user_meta( $user_id, 'luna_tz', true ) : '';
		return $saved ? $saved : wp_timezone_string();
	}

	public static function local_date( $tz ) {
		try {
			$zone = new DateTimeZone( $tz );
		} catch ( Exception $e ) {
			$zone = wp_timezone();
		}
		return ( new DateTimeImmutable( 'now', $zone ) )->format( 'Y-m-d' );
	}

	/** Today's card for this user: drawn once on the server, then always the same one. */
	public static function daily( $user_id, $tz ) {
		global $wpdb;
		$date  = self::local_date( $tz );
		$table = self::t( 'daily_cards' );
		$row   = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM $table WHERE user_id = %d AND local_date = %s", $user_id, $date ), ARRAY_A );
		$new   = false;
		if ( ! $row ) {
			// INSERT IGNORE: if two tabs draw at the same moment, the primary key keeps only the first.
			$wpdb->query(
				$wpdb->prepare(
					"INSERT IGNORE INTO $table (user_id, local_date, card_id, reversed, created_at) VALUES (%d, %s, %d, %d, %s)",
					$user_id,
					$date,
					random_int( 0, 77 ),
					random_int( 0, 99 ) < 30 ? 1 : 0, // about 3 in 10 come out reversed
					current_time( 'mysql', true )
				)
			);
			$new = (bool) $wpdb->rows_affected;
			$row = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM $table WHERE user_id = %d AND local_date = %s", $user_id, $date ), ARRAY_A );
			if ( $new ) {
				self::bump_streak( $user_id, $date );
			}
		}
		return array(
			'date'     => $date,
			'card'     => self::card( $row['card_id'] ),
			'reversed' => (bool) $row['reversed'],
			'text'     => $row['ai_text'],
			'new'      => $new,
			'streak'   => self::streak( $user_id ),
		);
	}

	private static function bump_streak( $user_id, $date ) {
		global $wpdb;
		$table     = self::t( 'streaks' );
		$s         = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM $table WHERE user_id = %d", $user_id ), ARRAY_A );
		$yesterday = ( new DateTimeImmutable( $date ) )->modify( '-1 day' )->format( 'Y-m-d' );
		if ( ! $s ) {
			$wpdb->insert( $table, array( 'user_id' => $user_id, 'current' => 1, 'best' => 1, 'last_local_date' => $date ) );
			return;
		}
		if ( $s['last_local_date'] === $date ) {
			return;
		}
		$current = $s['last_local_date'] === $yesterday ? (int) $s['current'] + 1 : 1;
		$wpdb->update(
			$table,
			array( 'current' => $current, 'best' => max( $current, (int) $s['best'] ), 'last_local_date' => $date ),
			array( 'user_id' => $user_id )
		);
	}

	/** The streak as the user sees it: a streak whose last day is older than yesterday counts as 0. */
	public static function streak( $user_id ) {
		global $wpdb;
		$s = $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . self::t( 'streaks' ) . ' WHERE user_id = %d', $user_id ), ARRAY_A );
		if ( ! $s ) {
			return array( 'current' => 0, 'best' => 0 );
		}
		$today     = self::local_date( self::tz( $user_id ) );
		$yesterday = ( new DateTimeImmutable( $today ) )->modify( '-1 day' )->format( 'Y-m-d' );
		$alive     = in_array( $s['last_local_date'], array( $today, $yesterday ), true );
		return array( 'current' => $alive ? (int) $s['current'] : 0, 'best' => (int) $s['best'] );
	}

	public static function credits( $user_id ) {
		global $wpdb;
		return (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COALESCE(SUM(delta),0) FROM ' . self::t( 'credit_ledger' ) . ' WHERE user_id = %d', $user_id ) );
	}

	public static function me( $user_id ) {
		$u = get_userdata( $user_id );
		return array(
			'id'      => $user_id,
			'name'    => $u ? $u->display_name : '',
			'credits' => self::credits( $user_id ),
			'streak'  => self::streak( $user_id ),
			'plan'    => null,
		);
	}

	/** Called on delete_user: removes every row that belongs to the user. */
	public static function delete_user_data( $user_id ) {
		global $wpdb;
		$user_id = (int) $user_id;
		foreach ( array( 'readings', 'notes', 'daily_cards', 'credit_ledger', 'subscriptions', 'ad_rewards', 'streaks' ) as $t ) {
			$wpdb->delete( self::t( $t ), array( 'user_id' => $user_id ) );
		}
	}
}
