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
	}
}
