<?php
defined( 'ABSPATH' ) || exit;

/**
 * Rewarded ads (AdMob) for extra readings.
 *
 * Flow: the app asks /ads/start for a nonce, shows a rewarded ad with that nonce as SSV custom data and the
 * WordPress user id as SSV user id, then tells us /ads/claim when the SDK reports the reward. Google calls
 * /ads/ssv (server-side verification) with a signed query string; we check the signature against Google's
 * public keys and mark the nonce verified. POST /readings with ad_nonce then unlocks one extra reading.
 *
 * Option luna_ads_require_ssv = '1' makes the server accept only SSV-verified rewards. Until SSV is set up
 * in AdMob it stays off, so the client's own reward report is accepted (still capped per user and day).
 */
class Luna_Ads {

	const PER_DAY      = 3;   // extra readings from ads per account per local day
	const STARTS_PER_DAY = 10; // nonces per account per day (ads that fail to load also use one)
	const NONCE_TTL    = 3600;
	const KEYS_URL     = 'https://www.gstatic.com/admob/reward/verifier-keys.json';

	private static function t() {
		global $wpdb;
		return $wpdb->prefix . 'luna_ad_rewards';
	}

	private static function require_ssv() {
		return '1' === (string) get_option( 'luna_ads_require_ssv', '0' );
	}

	/** Start of the user's local day, in UTC MySQL format. */
	private static function day_start( $user_id ) {
		$tz    = Luna_Repo::tz( $user_id );
		$today = Luna_Repo::local_date( $tz );
		return ( new DateTimeImmutable( $today . ' 00:00:00', new DateTimeZone( $tz ) ) )->setTimezone( new DateTimeZone( 'UTC' ) )->format( 'Y-m-d H:i:s' );
	}

	/** Extra readings from ads the user can still get today. */
	public static function left_today( $user_id ) {
		global $wpdb;
		$used = (int) $wpdb->get_var(
			$wpdb->prepare(
				'SELECT COUNT(*) FROM ' . self::t() . ' WHERE user_id = %d AND created_at >= %s AND (ssv_verified_at IS NOT NULL OR client_granted_at IS NOT NULL)',
				$user_id,
				self::day_start( $user_id )
			)
		);
		return max( 0, self::PER_DAY - $used );
	}

	/** An unused reward the user already earned (e.g. the reading failed to start); reused before a new ad. */
	private static function pending_reward( $user_id ) {
		global $wpdb;
		$cond = self::require_ssv() ? 'ssv_verified_at IS NOT NULL' : '(ssv_verified_at IS NOT NULL OR client_granted_at IS NOT NULL)';
		return $wpdb->get_var(
			$wpdb->prepare(
				'SELECT nonce FROM ' . self::t() . " WHERE user_id = %d AND used_by_reading_id IS NULL AND $cond AND created_at >= %s ORDER BY id DESC LIMIT 1",
				$user_id,
				gmdate( 'Y-m-d H:i:s', time() - self::NONCE_TTL )
			)
		);
	}

	public static function start( $user_id ) {
		global $wpdb;
		$pending = self::pending_reward( $user_id );
		if ( $pending ) {
			return array( 'nonce' => $pending, 'already_rewarded' => true, 'left' => self::left_today( $user_id ) );
		}
		if ( self::left_today( $user_id ) < 1 ) {
			return new WP_Error( 'luna_ads_limit', 'Ya usaste tus lecturas extra de hoy. Vuelve mañana.', array( 'status' => 429 ) );
		}
		$starts = (int) $wpdb->get_var( $wpdb->prepare( 'SELECT COUNT(*) FROM ' . self::t() . ' WHERE user_id = %d AND created_at >= %s', $user_id, self::day_start( $user_id ) ) );
		if ( $starts >= self::STARTS_PER_DAY ) {
			return new WP_Error( 'luna_ads_limit', 'Hoy no hay más anuncios disponibles. Vuelve mañana.', array( 'status' => 429 ) );
		}
		$nonce = bin2hex( random_bytes( 16 ) );
		$ip    = isset( $_SERVER['REMOTE_ADDR'] ) ? (string) $_SERVER['REMOTE_ADDR'] : '';
		$wpdb->insert(
			self::t(),
			array(
				'user_id'    => $user_id,
				'nonce'      => $nonce,
				'ip_hash'    => hash_hmac( 'sha256', $ip, wp_salt( 'auth' ) ),
				'created_at' => current_time( 'mysql', true ),
			)
		);
		return array( 'nonce' => $nonce, 'already_rewarded' => false, 'left' => self::left_today( $user_id ) );
	}

	/** The app reports that the SDK granted the reward. */
	public static function claim( $user_id, $nonce ) {
		global $wpdb;
		$row = self::row( $user_id, $nonce );
		if ( ! $row ) {
			return new WP_Error( 'luna_ads_nonce', 'No encontramos ese anuncio.', array( 'status' => 404 ) );
		}
		if ( ! $row['client_granted_at'] ) {
			$wpdb->update( self::t(), array( 'client_granted_at' => current_time( 'mysql', true ) ), array( 'id' => $row['id'] ) );
		}
		return array( 'ok' => true, 'verified' => (bool) $row['ssv_verified_at'] );
	}

	private static function row( $user_id, $nonce ) {
		global $wpdb;
		if ( ! preg_match( '/^[a-f0-9]{32}$/', (string) $nonce ) ) {
			return null;
		}
		return $wpdb->get_row( $wpdb->prepare( 'SELECT * FROM ' . self::t() . ' WHERE nonce = %s AND user_id = %d', $nonce, $user_id ), ARRAY_A );
	}

	/**
	 * Checks a nonce for POST /readings. Returns the reward id, or WP_Error.
	 * When SSV is required and Google's callback has not arrived yet, waits a few seconds for it.
	 */
	public static function redeemable( $user_id, $nonce ) {
		$row = self::row( $user_id, $nonce );
		if ( ! $row || $row['used_by_reading_id'] || strtotime( $row['created_at'] . ' UTC' ) < time() - self::NONCE_TTL ) {
			return new WP_Error( 'luna_ads_nonce', 'Ese anuncio ya no es válido. Mira otro para tu lectura extra.', array( 'status' => 402 ) );
		}
		for ( $i = 0; $i < 6 && self::require_ssv() && ! $row['ssv_verified_at']; $i++ ) {
			sleep( 1 );
			$row = self::row( $user_id, $nonce );
		}
		$ok = $row['ssv_verified_at'] || ( ! self::require_ssv() && $row['client_granted_at'] );
		if ( ! $ok ) {
			return new WP_Error( 'luna_ads_pending', 'Todavía estamos confirmando tu anuncio. Inténtalo de nuevo en unos segundos.', array( 'status' => 409 ) );
		}
		return (int) $row['id'];
	}

	public static function mark_used( $reward_id, $reading_id ) {
		global $wpdb;
		$wpdb->update( self::t(), array( 'used_by_reading_id' => $reading_id, 'ads_granted' => 1 ), array( 'id' => $reward_id ) );
	}

	// ------------------------------------------------------------ Google SSV callback

	/** GET /ads/ssv — called by Google. Must answer 200 for valid callbacks, otherwise Google retries. */
	public static function ssv() {
		$uri   = isset( $_SERVER['REQUEST_URI'] ) ? (string) $_SERVER['REQUEST_URI'] : '';
		$query = (string) wp_parse_url( $uri, PHP_URL_QUERY );
		if ( '' === $query ) {
			// AdMob's "verify URL" button and plain pings.
			return new WP_REST_Response( array( 'ok' => true ), 200 );
		}
		$cut = strpos( $query, '&signature=' );
		if ( false === $cut ) {
			return new WP_REST_Response( array( 'error' => 'unsigned' ), 400 );
		}
		$message = substr( $query, 0, $cut );
		parse_str( substr( $query, $cut + 1 ), $tail );
		parse_str( $message, $p );
		$sig    = base64_decode( strtr( (string) ( $tail['signature'] ?? '' ), '-_', '+/' ) );
		$key_id = (string) ( $tail['key_id'] ?? '' );
		$pem    = self::key_pem( $key_id );
		if ( ! $sig || ! $pem || 1 !== openssl_verify( $message, $sig, $pem, OPENSSL_ALGO_SHA256 ) ) {
			return new WP_REST_Response( array( 'error' => 'bad signature' ), 403 );
		}

		global $wpdb;
		$nonce   = (string) ( $p['custom_data'] ?? '' );
		$user_id = (int) ( $p['user_id'] ?? 0 );
		if ( preg_match( '/^[a-f0-9]{32}$/', $nonce ) && $user_id > 0 ) {
			$wpdb->query(
				$wpdb->prepare(
					'UPDATE ' . self::t() . ' SET ssv_verified_at = %s WHERE nonce = %s AND user_id = %d AND ssv_verified_at IS NULL',
					current_time( 'mysql', true ),
					$nonce,
					$user_id
				)
			);
		}
		// Signed by Google but not ours (e.g. AdMob test callback): still 200 so Google does not retry.
		return new WP_REST_Response( array( 'ok' => true ), 200 );
	}

	private static function key_pem( $key_id ) {
		$keys = get_transient( 'luna_admob_keys' );
		if ( ! is_array( $keys ) || ! isset( $keys[ $key_id ] ) ) {
			$res = wp_remote_get( self::KEYS_URL, array( 'timeout' => 8 ) );
			$doc = is_wp_error( $res ) ? null : json_decode( wp_remote_retrieve_body( $res ), true );
			$keys = array();
			foreach ( (array) ( $doc['keys'] ?? array() ) as $k ) {
				if ( isset( $k['keyId'], $k['pem'] ) ) {
					$keys[ (string) $k['keyId'] ] = $k['pem'];
				}
			}
			if ( $keys ) {
				set_transient( 'luna_admob_keys', $keys, DAY_IN_SECONDS );
			}
		}
		return $keys[ $key_id ] ?? null;
	}

	// ------------------------------------------------------------ routes

	public static function register() {
		register_rest_route(
			Luna_Rest::NS,
			'/ads/start',
			array(
				'methods'             => 'POST',
				'permission_callback' => 'is_user_logged_in',
				'callback'            => function () {
					return self::start( get_current_user_id() );
				},
			)
		);
		register_rest_route(
			Luna_Rest::NS,
			'/ads/claim',
			array(
				'methods'             => 'POST',
				'permission_callback' => 'is_user_logged_in',
				'args'                => array( 'nonce' => array( 'type' => 'string', 'required' => true ) ),
				'callback'            => function ( WP_REST_Request $req ) {
					return self::claim( get_current_user_id(), $req['nonce'] );
				},
			)
		);
		register_rest_route(
			Luna_Rest::NS,
			'/ads/ssv',
			array(
				'methods'             => 'GET',
				'permission_callback' => '__return_true',
				'callback'            => array( __CLASS__, 'ssv' ),
			)
		);
	}
}
