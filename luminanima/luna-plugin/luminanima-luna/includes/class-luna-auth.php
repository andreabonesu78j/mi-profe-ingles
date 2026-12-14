<?php
/**
 * Sign-in for the Lumia Tarot mobile app.
 *
 * The app cannot use WordPress cookies, so it signs in with Google (the phone's Google account),
 * gets a long random app token back, and sends it as "Authorization: Bearer lt_<user>_<secret>".
 * Only a hash of each token is stored (user meta), so a database leak does not leak sessions.
 * Fingerprint / face unlock happens on the phone: it protects the saved token, the server never sees it.
 */
defined( 'ABSPATH' ) || exit;

class Luna_Auth {
	const META   = 'luna_app_tokens';
	const MAX    = 5; // devices per account
	const PREFIX = 'lt_';

	public static function init() {
		add_filter( 'determine_current_user', array( __CLASS__, 'from_bearer' ), 30 );
		add_action( 'rest_api_init', array( __CLASS__, 'routes' ) );
		add_action( 'admin_init', array( __CLASS__, 'register_settings' ) );
		add_action( 'rest_api_init', array( __CLASS__, 'register_settings' ) );
	}

	/** Google OAuth client ids allowed as the token audience (the "Web" client id of the Google Cloud project). */
	public static function register_settings() {
		register_setting(
			'general',
			'luna_google_client_ids',
			array( 'type' => 'string', 'default' => '', 'show_in_rest' => true, 'sanitize_callback' => 'sanitize_text_field' )
		);
		register_setting(
			'general',
			'luna_unlimited_emails',
			array( 'type' => 'string', 'default' => '', 'show_in_rest' => true, 'sanitize_callback' => 'sanitize_text_field' )
		);
		register_setting(
			'general',
			'luna_ads_require_ssv',
			array( 'type' => 'string', 'default' => '0', 'show_in_rest' => true, 'sanitize_callback' => 'sanitize_text_field' )
		);
	}

	private static function client_ids() {
		$raw = defined( 'LUNA_GOOGLE_CLIENT_IDS' ) ? LUNA_GOOGLE_CLIENT_IDS : get_option( 'luna_google_client_ids', '' );
		return array_values( array_filter( array_map( 'trim', explode( ',', (string) $raw ) ) ) );
	}

	public static function google_ready() {
		return (bool) self::client_ids();
	}

	// ---------- bearer tokens

	private static function bearer() {
		$h = '';
		if ( isset( $_SERVER['HTTP_AUTHORIZATION'] ) ) {
			$h = wp_unslash( $_SERVER['HTTP_AUTHORIZATION'] );
		} elseif ( isset( $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ) ) {
			$h = wp_unslash( $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] );
		} elseif ( isset( $_SERVER['HTTP_X_LUMIA_TOKEN'] ) ) { // some hosts strip Authorization
			$h = 'Bearer ' . wp_unslash( $_SERVER['HTTP_X_LUMIA_TOKEN'] );
		}
		if ( ! preg_match( '/^Bearer\s+(' . self::PREFIX . '(\d+)_([A-Za-z0-9]{43}))$/', trim( $h ), $m ) ) {
			return null;
		}
		return array( 'token' => $m[1], 'user' => (int) $m[2] );
	}

	/** Only for REST requests that carry an app token; never touches normal page loads. */
	public static function from_bearer( $user_id ) {
		if ( $user_id || ! self::is_rest() ) {
			return $user_id;
		}
		$b = self::bearer();
		if ( ! $b ) {
			return $user_id;
		}
		$tokens = get_user_meta( $b['user'], self::META, true );
		$hash   = hash( 'sha256', $b['token'] );
		if ( is_array( $tokens ) && isset( $tokens[ $hash ] ) ) {
			if ( time() - (int) $tokens[ $hash ]['last'] > HOUR_IN_SECONDS ) {
				$tokens[ $hash ]['last'] = time();
				update_user_meta( $b['user'], self::META, $tokens );
			}
			return $b['user'];
		}
		return $user_id;
	}

	private static function is_rest() {
		if ( defined( 'REST_REQUEST' ) && REST_REQUEST ) {
			return true;
		}
		$uri = isset( $_SERVER['REQUEST_URI'] ) ? wp_unslash( $_SERVER['REQUEST_URI'] ) : '';
		return false !== strpos( $uri, '/wp-json/' ) || false !== strpos( $uri, 'rest_route=' );
	}

	private static function issue( $user_id, $device ) {
		$token  = self::PREFIX . $user_id . '_' . wp_generate_password( 43, false, false );
		$tokens = get_user_meta( $user_id, self::META, true );
		$tokens = is_array( $tokens ) ? $tokens : array();
		uasort( $tokens, fn( $a, $b ) => $b['last'] <=> $a['last'] );
		$tokens = array_slice( $tokens, 0, self::MAX - 1, true );
		$tokens[ hash( 'sha256', $token ) ] = array( 'created' => time(), 'last' => time(), 'device' => substr( sanitize_text_field( $device ), 0, 60 ) );
		update_user_meta( $user_id, self::META, $tokens );
		return $token;
	}

	// ---------- routes

	public static function routes() {
		register_rest_route(
			Luna_Rest::NS,
			'/auth/google',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'google' ),
				'permission_callback' => '__return_true',
				'args'                => array(
					'id_token' => array( 'type' => 'string', 'required' => true ),
					'device'   => array( 'type' => 'string', 'default' => '' ),
				),
			)
		);
		register_rest_route(
			Luna_Rest::NS,
			'/auth/logout',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'logout' ),
				'permission_callback' => 'is_user_logged_in',
			)
		);
		register_rest_route(
			Luna_Rest::NS,
			'/account/delete',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'delete_account' ),
				'permission_callback' => 'is_user_logged_in',
				'args'                => array( 'confirm' => array( 'type' => 'string', 'required' => true ) ),
			)
		);
		register_rest_route(
			Luna_Rest::NS,
			'/app/config',
			array(
				'methods'             => 'GET',
				'callback'            => fn() => array( 'google' => self::google_ready(), 'google_client_id' => self::client_ids() ? self::client_ids()[0] : '', 'ai_ready' => Luna_AI::has_key() ),
				'permission_callback' => '__return_true',
			)
		);
	}

	/** Checks the Google ID token with Google, then finds or creates the WordPress user for that email. */
	public static function google( WP_REST_Request $req ) {
		$ids = self::client_ids();
		if ( ! $ids ) {
			return new WP_Error( 'luna_google_off', 'El inicio de sesión con Google todavía no está activado.', array( 'status' => 503 ) );
		}
		$ip  = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '';
		$key = 'luna_auth_' . md5( $ip );
		$n   = (int) get_transient( $key );
		if ( $n > 30 ) {
			return new WP_Error( 'luna_slow_down', 'Demasiados intentos. Espera unos minutos.', array( 'status' => 429 ) );
		}
		set_transient( $key, $n + 1, 10 * MINUTE_IN_SECONDS );

		$res = wp_remote_get( 'https://oauth2.googleapis.com/tokeninfo?id_token=' . rawurlencode( (string) $req['id_token'] ), array( 'timeout' => 10 ) );
		if ( is_wp_error( $res ) || 200 !== wp_remote_retrieve_response_code( $res ) ) {
			return new WP_Error( 'luna_google_bad', 'Google no confirmó tu cuenta. Inténtalo de nuevo.', array( 'status' => 401 ) );
		}
		$t = json_decode( wp_remote_retrieve_body( $res ), true );
		$ok = is_array( $t )
			&& in_array( $t['aud'] ?? '', $ids, true )
			&& in_array( $t['iss'] ?? '', array( 'accounts.google.com', 'https://accounts.google.com' ), true )
			&& (int) ( $t['exp'] ?? 0 ) > time()
			&& ! empty( $t['email'] ) && 'true' === (string) ( $t['email_verified'] ?? '' );
		if ( ! $ok ) {
			return new WP_Error( 'luna_google_bad', 'Google no confirmó tu cuenta. Inténtalo de nuevo.', array( 'status' => 401 ) );
		}
		$email = sanitize_email( $t['email'] );
		$sub   = sanitize_text_field( $t['sub'] );

		$found = get_users( array( 'meta_key' => 'luna_google_sub', 'meta_value' => $sub, 'number' => 1, 'fields' => 'ID' ) );
		$uid   = $found ? (int) $found[0] : (int) email_exists( $email );
		$new   = false;
		if ( ! $uid ) {
			$base  = sanitize_user( current( explode( '@', $email ) ), true );
			$base  = $base ? $base : 'lumia';
			$login = $base;
			for ( $i = 2; username_exists( $login ); $i++ ) {
				$login = $base . $i;
			}
			$uid = wp_insert_user(
				array(
					'user_login'   => $login,
					'user_email'   => $email,
					'user_pass'    => wp_generate_password( 32 ),
					'first_name'   => sanitize_text_field( $t['given_name'] ?? '' ),
					'last_name'    => sanitize_text_field( $t['family_name'] ?? '' ),
					'display_name' => sanitize_text_field( $t['given_name'] ?? $login ),
					'role'         => get_role( 'customer' ) ? 'customer' : get_option( 'default_role', 'subscriber' ),
				)
			);
			if ( is_wp_error( $uid ) ) {
				return new WP_Error( 'luna_signup', 'No pudimos crear tu cuenta. Inténtalo de nuevo.', array( 'status' => 500 ) );
			}
			$new = true;
		}
		update_user_meta( $uid, 'luna_google_sub', $sub );
		if ( ! get_user_meta( $uid, 'first_name', true ) && ! empty( $t['given_name'] ) ) {
			update_user_meta( $uid, 'first_name', sanitize_text_field( $t['given_name'] ) );
		}
		$u = get_userdata( $uid );
		return array(
			'token' => self::issue( $uid, (string) $req['device'] ),
			'new'   => $new,
			'user'  => array( 'id' => $uid, 'name' => $u->first_name ? $u->first_name : $u->display_name ),
		);
	}

	public static function logout() {
		$b = self::bearer();
		if ( $b ) {
			$tokens = get_user_meta( $b['user'], self::META, true );
			if ( is_array( $tokens ) ) {
				unset( $tokens[ hash( 'sha256', $b['token'] ) ] );
				update_user_meta( $b['user'], self::META, $tokens );
			}
		}
		return array( 'ok' => true );
	}

	/** Google Play requires deleting the account from inside the app. Staff accounts are never deleted this way. */
	public static function delete_account( WP_REST_Request $req ) {
		if ( 'BORRAR' !== $req['confirm'] ) {
			return new WP_Error( 'luna_confirm', 'Escribe BORRAR para confirmar.', array( 'status' => 400 ) );
		}
		$uid = get_current_user_id();
		if ( user_can( $uid, 'edit_posts' ) ) {
			return new WP_Error( 'luna_staff', 'Las cuentas de administración no se borran desde la app.', array( 'status' => 403 ) );
		}
		require_once ABSPATH . 'wp-admin/includes/user.php';
		wp_delete_user( $uid ); // also fires delete_user → Luna_Repo::delete_user_data
		return array( 'deleted' => true );
	}
}
