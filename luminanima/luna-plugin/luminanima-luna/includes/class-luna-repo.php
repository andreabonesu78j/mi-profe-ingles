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
			'free_left' => self::reading_allowance( $user_id )['free_left'],
			'ads_left'  => Luna_Ads::left_today( $user_id ),
			'ai_ready'  => Luna_AI::has_key(),
		);
	}


	// ---------------------------------------------------------------- readings

	const FREE_PER_DAY = 1;      // free readings per account per local day (until rewarded ads are live)
	const GLOBAL_DAY_CAP = 400;  // safety cap on free AI readings per day for the whole site

	public static function spread( $slug ) {
		foreach ( self::spreads() as $i => $s ) {
			if ( $s['slug'] === $slug ) {
				global $wpdb;
				$s['id'] = (int) $wpdb->get_var( $wpdb->prepare( 'SELECT id FROM ' . self::t( 'spreads' ) . ' WHERE slug = %s', $slug ) );
				return $s;
			}
		}
		return null;
	}

	private static function spread_by_id( $id ) {
		global $wpdb;
		$slug = $wpdb->get_var( $wpdb->prepare( 'SELECT slug FROM ' . self::t( 'spreads' ) . ' WHERE id = %d', $id ) );
		return $slug ? self::spread( $slug ) : null;
	}

	/** Accounts without a daily limit (e.g. the Google Play review account): option luna_unlimited_emails, comma-separated. */
	private static function is_unlimited( $user_id ) {
		$list = strtolower( (string) get_option( 'luna_unlimited_emails', '' ) );
		if ( '' === trim( $list ) ) {
			return false;
		}
		$u = get_userdata( $user_id );
		return $u && in_array( strtolower( $u->user_email ), array_map( 'trim', explode( ',', $list ) ), true );
	}

	/** What the user may do right now: free reading left today? */
	public static function reading_allowance( $user_id ) {
		global $wpdb;
		if ( user_can( $user_id, 'manage_options' ) || self::is_unlimited( $user_id ) ) {
			return array( 'unlock' => 'admin', 'free_left' => 99 );
		}
		$tz    = self::tz( $user_id );
		$today = self::local_date( $tz );
		$start = ( new DateTimeImmutable( $today . ' 00:00:00', new DateTimeZone( $tz ) ) )->setTimezone( new DateTimeZone( 'UTC' ) )->format( 'Y-m-d H:i:s' );
		$used  = (int) $wpdb->get_var(
			$wpdb->prepare(
				'SELECT COUNT(*) FROM ' . self::t( 'readings' ) . " WHERE user_id = %d AND unlock_type = 'daily' AND status <> 'failed' AND created_at >= %s",
				$user_id,
				$start
			)
		);
		return array( 'unlock' => 'daily', 'free_left' => max( 0, self::FREE_PER_DAY - $used ) );
	}

	private static function global_free_today() {
		global $wpdb;
		return (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COUNT(*) FROM ' . self::t( 'readings' ) . " WHERE unlock_type = 'daily' AND created_at >= %s", gmdate( 'Y-m-d 00:00:00' ) ) );
	}

	/**
	 * Creates a reading. The deck is shuffled here with random_int(); the user's picks are positions in
	 * that face-down deck, so the cards are random and fixed before the AI is called (no re-rolls).
	 */
	public static function create_reading( $user_id, $question, $topic, $spread_slug, $picks, $ad_nonce = '' ) {
		global $wpdb;
		$spread = self::spread( $spread_slug );
		if ( ! $spread ) {
			return new WP_Error( 'luna_spread', 'Esa tirada no existe.', array( 'status' => 400 ) );
		}
		$allow     = self::reading_allowance( $user_id );
		$reward_id = 0;
		if ( $allow['free_left'] < 1 ) {
			if ( '' === (string) $ad_nonce ) {
				return new WP_Error( 'luna_limit', 'Ya usaste tu lectura gratis de hoy. Vuelve mañana.', array( 'status' => 402, 'ads_left' => Luna_Ads::left_today( $user_id ) ) );
			}
			$reward_id = Luna_Ads::redeemable( $user_id, $ad_nonce );
			if ( is_wp_error( $reward_id ) ) {
				return $reward_id;
			}
			$allow = array( 'unlock' => 'ad', 'free_left' => 0 );
		}
		if ( 'daily' === $allow['unlock'] && self::global_free_today() >= self::GLOBAL_DAY_CAP ) {
			return new WP_Error( 'luna_busy', 'Lumia Tarot ha leído muchas cartas hoy. Vuelve mañana, por favor.', array( 'status' => 429 ) );
		}
		$n     = $spread['card_count'];
		$picks = array_values( array_unique( array_map( 'intval', (array) $picks ) ) );
		if ( count( $picks ) !== $n || min( $picks ) < 0 || max( $picks ) > 77 ) {
			return new WP_Error( 'luna_picks', 'Elige ' . $n . ' cartas distintas.', array( 'status' => 400 ) );
		}
		$deck = range( 0, 77 );
		for ( $i = 77; $i > 0; $i-- ) { // Fisher–Yates with a CSPRNG
			$j = random_int( 0, $i );
			list( $deck[ $i ], $deck[ $j ] ) = array( $deck[ $j ], $deck[ $i ] );
		}
		$cards = array();
		foreach ( $picks as $pos => $pick ) {
			$cards[] = array( 'card' => $deck[ $pick ], 'pos' => $pos, 'rev' => random_int( 0, 99 ) < 30 );
		}
		$token = substr( strtr( base64_encode( random_bytes( 18 ) ), '+/', '-_' ), 0, 22 );
		$now   = current_time( 'mysql', true );
		$ok    = $wpdb->insert(
			self::t( 'readings' ),
			array(
				'token'       => $token,
				'user_id'     => $user_id,
				'question'    => $question,
				'topic'       => $topic,
				'spread_id'   => $spread['id'],
				'cards'       => wp_json_encode( $cards ),
				'unlock_type' => $allow['unlock'],
				'ad_reward_id' => $reward_id ? $reward_id : null,
				'status'      => 'drawn',
				'created_at'  => $now,
				'updated_at'  => $now,
			)
		);
		if ( ! $ok ) {
			return new WP_Error( 'luna_db', 'No pudimos guardar tu lectura.', array( 'status' => 500 ) );
		}
		if ( $reward_id ) {
			Luna_Ads::mark_used( $reward_id, (int) $wpdb->insert_id );
		}
		return self::reading( $user_id, $token );
	}

	private static function reading_row( $user_id, $token ) {
		global $wpdb;
		return $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . self::t( 'readings' ) . ' WHERE user_id = %d AND token = %s', $user_id, $token ), ARRAY_A );
	}

	private static function reading_out( $r ) {
		$spread = self::spread_by_id( $r['spread_id'] );
		$cards  = array();
		foreach ( (array) json_decode( $r['cards'], true ) as $c ) {
			$cards[] = array(
				'id'       => (int) $c['card'],
				'reversed' => (bool) $c['rev'],
				'position' => $spread['positions'][ $c['pos'] ]['label'] ?? '',
			);
		}
		return array(
			'token'    => $r['token'],
			'question' => $r['question'],
			'topic'    => $r['topic'],
			'spread'   => $spread ? $spread['name'] : '',
			'cards'    => $cards,
			'status'   => $r['status'],
			'text'     => $r['ai_text'] ? json_decode( $r['ai_text'], true ) : null,
			'created'  => mysql_to_rfc3339( $r['created_at'] ),
		);
	}

	public static function reading( $user_id, $token ) {
		$r = self::reading_row( $user_id, $token );
		return $r ? self::reading_out( $r ) : null;
	}

	public static function readings( $user_id, $page = 1 ) {
		global $wpdb;
		$rows = $wpdb->get_results(
			$wpdb->prepare( 'SELECT * FROM ' . self::t( 'readings' ) . " WHERE user_id = %d AND status <> 'failed' ORDER BY created_at DESC LIMIT 20 OFFSET %d", $user_id, 20 * ( max( 1, (int) $page ) - 1 ) ),
			ARRAY_A
		);
		return array_map( array( __CLASS__, 'reading_out' ), (array) $rows );
	}

	/**
	 * Calls the AI once. Safe to call again: a reading that is done is returned as is; one that another
	 * request is generating right now (less than 2 minutes ago) is left alone.
	 */
	public static function generate( $user_id, $token ) {
		global $wpdb;
		$r = self::reading_row( $user_id, $token );
		if ( ! $r ) {
			return null;
		}
		if ( in_array( $r['status'], array( 'done', 'refused' ), true ) ) {
			return self::reading_out( $r );
		}
		$table = self::t( 'readings' );
		$stale = gmdate( 'Y-m-d H:i:s', time() - 120 );
		// Claim the row atomically so two tabs never pay for two AI calls.
		$claimed = $wpdb->query(
			$wpdb->prepare(
				"UPDATE $table SET status = 'generating', updated_at = %s WHERE id = %d AND ( status IN ('drawn','failed') OR ( status = 'generating' AND updated_at < %s ) )",
				current_time( 'mysql', true ),
				$r['id'],
				$stale
			)
		);
		if ( ! $claimed ) {
			return self::reading( $user_id, $token );
		}
		$reading          = $r;
		$reading['cards'] = json_decode( $r['cards'], true );
		$spread           = self::spread_by_id( $r['spread_id'] );
		$model            = in_array( $r['unlock_type'], array( 'credit', 'subscription' ), true ) ? Luna_AI::MODEL_PAID : Luna_AI::MODEL_FREE;
		$res              = Luna_AI::read( $reading, $spread, $model );
		$wpdb->update(
			$table,
			array(
				'status'          => $res['status'],
				'ai_model'        => $res['model'] ?? null,
				'ai_text'         => isset( $res['text'] ) ? wp_json_encode( $res['text'] ) : null,
				'input_tokens'    => $res['in'] ?? null,
				'output_tokens'   => $res['out'] ?? null,
				'cost_microcents' => $res['cost'] ?? null,
				'updated_at'      => current_time( 'mysql', true ),
			),
			array( 'id' => $r['id'] )
		);
		// A failed or refused reading does not count against the free reading of the day (see reading_allowance).
		if ( 'refused' === $res['status'] ) {
			$wpdb->update( $table, array( 'unlock_type' => 'admin' ), array( 'id' => $r['id'], 'unlock_type' => 'daily' ) );
			if ( 'ad' === $r['unlock_type'] && $r['ad_reward_id'] ) { // give the watched ad back for another question
				$wpdb->update( self::t( 'ad_rewards' ), array( 'used_by_reading_id' => null ), array( 'id' => $r['ad_reward_id'] ) );
			}
		}
		return self::reading( $user_id, $token );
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
