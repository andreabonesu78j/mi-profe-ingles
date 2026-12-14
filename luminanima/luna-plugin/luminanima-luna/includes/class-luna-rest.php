<?php
defined( 'ABSPATH' ) || exit;

/** REST routes, namespace luna/v1. Write routes need a logged-in user and the wp_rest nonce (checked by WordPress). */
class Luna_Rest {

	const NS = 'luna/v1';

	public static function register() {
		register_rest_route(
			self::NS,
			'/cards',
			array(
				'methods'             => 'GET',
				'permission_callback' => '__return_true',
				'callback'            => function () {
					$r = rest_ensure_response( Luna_Repo::cards() );
					$r->header( 'Cache-Control', 'public, max-age=3600' );
					return $r;
				},
			)
		);
		register_rest_route(
			self::NS,
			'/cards/(?P<slug>[a-z0-9-]{2,40})',
			array(
				'methods'             => 'GET',
				'permission_callback' => '__return_true',
				'callback'            => function ( WP_REST_Request $req ) {
					$c = Luna_Repo::card_by_slug( $req['slug'] );
					return $c ? $c : new WP_Error( 'luna_not_found', 'Esa carta no existe.', array( 'status' => 404 ) );
				},
			)
		);
		register_rest_route(
			self::NS,
			'/spreads',
			array(
				'methods'             => 'GET',
				'permission_callback' => '__return_true',
				'callback'            => array( 'Luna_Repo', 'spreads' ),
			)
		);
		register_rest_route(
			self::NS,
			'/me',
			array(
				'methods'             => 'GET',
				'permission_callback' => 'is_user_logged_in',
				'callback'            => function () {
					return Luna_Repo::me( get_current_user_id() );
				},
			)
		);
		register_rest_route(
			self::NS,
			'/daily',
			array(
				'methods'             => 'POST',
				'permission_callback' => 'is_user_logged_in',
				'args'                => array(
					'tz' => array( 'type' => 'string', 'required' => false, 'sanitize_callback' => 'sanitize_text_field' ),
				),
				'callback'            => function ( WP_REST_Request $req ) {
					$uid = get_current_user_id();
					return Luna_Repo::daily( $uid, Luna_Repo::tz( $uid, (string) $req['tz'] ) );
				},
			)
		);
		register_rest_route(
			self::NS,
			'/readings',
			array(
				array(
					'methods'             => 'GET',
					'permission_callback' => 'is_user_logged_in',
					'callback'            => function ( WP_REST_Request $req ) {
						return Luna_Repo::readings( get_current_user_id(), (int) $req['page'] );
					},
				),
				array(
					'methods'             => 'POST',
					'permission_callback' => 'is_user_logged_in',
					'args'                => array(
						'question' => array( 'type' => 'string', 'required' => true ),
						'topic'    => array( 'type' => 'string', 'enum' => array( 'general', 'love', 'work', 'money', 'spiritual' ), 'default' => 'general' ),
						'spread'   => array( 'type' => 'string', 'default' => 'pasado-presente-futuro' ),
						'picks'    => array( 'type' => 'array', 'items' => array( 'type' => 'integer' ), 'required' => true ),
						'ad_nonce' => array( 'type' => 'string', 'default' => '' ),
					),
					'callback'            => function ( WP_REST_Request $req ) {
						$q = trim( sanitize_textarea_field( (string) $req['question'] ) );
						if ( mb_strlen( $q ) < 5 ) {
							return new WP_Error( 'luna_question', 'Escribe tu pregunta (al menos unas palabras).', array( 'status' => 400 ) );
						}
						if ( mb_strlen( $q ) > 600 ) {
							return new WP_Error( 'luna_question', 'Tu pregunta es demasiado larga (máximo 600 caracteres).', array( 'status' => 400 ) );
						}
						if ( ! Luna_AI::has_key() ) {
							return new WP_Error( 'luna_no_ai', 'Las lecturas todavía no están activadas.', array( 'status' => 503 ) );
						}
						return Luna_Repo::create_reading( get_current_user_id(), $q, $req['topic'], $req['spread'], $req['picks'], (string) $req['ad_nonce'] );
					},
				),
			)
		);
		register_rest_route(
			self::NS,
			'/readings/(?P<token>[A-Za-z0-9_-]{22})',
			array(
				'methods'             => 'GET',
				'permission_callback' => 'is_user_logged_in',
				'callback'            => function ( WP_REST_Request $req ) {
					$r = Luna_Repo::reading( get_current_user_id(), $req['token'] );
					return $r ? $r : new WP_Error( 'luna_not_found', 'No encontramos esa lectura.', array( 'status' => 404 ) );
				},
			)
		);
		register_rest_route(
			self::NS,
			'/readings/(?P<token>[A-Za-z0-9_-]{22})/report',
			array(
				'methods'             => 'POST',
				'permission_callback' => 'is_user_logged_in',
				'args'                => array(
					'reason' => array(
						'type'    => 'string',
						'default' => '',
					),
				),
				'callback'            => array( __CLASS__, 'report_reading' ),
			)
		);
		register_rest_route(
			self::NS,
			'/readings/(?P<token>[A-Za-z0-9_-]{22})/generate',
			array(
				'methods'             => 'POST',
				'permission_callback' => 'is_user_logged_in',
				'callback'            => function ( WP_REST_Request $req ) {
					ignore_user_abort( true ); // the reading is saved even if the phone locks
					if ( function_exists( 'set_time_limit' ) ) {
						@set_time_limit( 180 ); // phpcs:ignore WordPress.PHP.NoSilencedErrors
					}
					$r = Luna_Repo::generate( get_current_user_id(), $req['token'] );
					return $r ? $r : new WP_Error( 'luna_not_found', 'No encontramos esa lectura.', array( 'status' => 404 ) );
				},
			)
		);
	}

	/**
	 * In-app report of an AI reading (Google Play AI-generated content policy): kept in the option
	 * luna_reports (last 200) and emailed to the site admin so a person reviews it.
	 */
	public static function report_reading( WP_REST_Request $req ) {
		$uid = get_current_user_id();
		$r   = Luna_Repo::reading( $uid, $req['token'] );
		if ( ! $r ) {
			return new WP_Error( 'luna_not_found', 'No encontramos esa lectura.', array( 'status' => 404 ) );
		}
		$key = 'luna_rep_' . $uid;
		$n   = (int) get_transient( $key );
		if ( $n >= 10 ) {
			return new WP_Error( 'luna_slow', 'Ya recibimos tus reportes de hoy. Gracias.', array( 'status' => 429 ) );
		}
		set_transient( $key, $n + 1, DAY_IN_SECONDS );
		$reason  = mb_substr( sanitize_textarea_field( (string) $req['reason'] ), 0, 500 );
		$reports = get_option( 'luna_reports', array() );
		if ( ! is_array( $reports ) ) {
			$reports = array();
		}
		$reports[] = array(
			'time'   => current_time( 'mysql' ),
			'user'   => $uid,
			'token'  => $req['token'],
			'reason' => $reason,
		);
		update_option( 'luna_reports', array_slice( $reports, -200 ), false );
		$text = isset( $r['text'] ) && is_array( $r['text'] ) ? wp_json_encode( $r['text'], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT ) : '';
		wp_mail(
			get_option( 'admin_email' ),
			'Lumia Tarot: una lectura fue reportada',
			"Usuario #$uid reportó una lectura.\n\nMotivo: " . ( $reason ? $reason : '(sin motivo)' ) . "\n\nPregunta: " . $r['question'] . "\n\nLectura:\n" . $text
		);
		return array( 'ok' => true );
	}
}
