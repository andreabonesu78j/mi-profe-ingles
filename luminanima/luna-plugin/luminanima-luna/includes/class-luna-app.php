<?php
defined( 'ABSPATH' ) || exit;

/**
 * Serves the app at /espiritualidad/ and every sub-path (the app routes in the browser).
 * Uses template_include (not an early exit) so maintenance-mode plugins still run first.
 */
class Luna_App {

	public static function init() {
		add_action( 'init', array( __CLASS__, 'add_rewrite' ) );
		add_filter( 'query_vars', array( __CLASS__, 'query_vars' ) );
		add_filter( 'template_include', array( __CLASS__, 'template' ), 99 );
		add_action( 'init', array( __CLASS__, 'register_settings' ) );
		add_filter( 'redirect_canonical', array( __CLASS__, 'no_canonical_redirect' ), 10, 2 );
	}

	/** luna_portrait_id: media-library id of the Lumia Tarot portrait (settable in the REST settings endpoint). */
	public static function register_settings() {
		register_setting(
			'general',
			'luna_portrait_id',
			array( 'type' => 'integer', 'default' => 0, 'show_in_rest' => true, 'sanitize_callback' => 'absint' )
		);
	}

	/** The portrait: the media-library image if set, else the bundled file, else none. */
	public static function portrait() {
		$id = (int) get_option( 'luna_portrait_id' );
		if ( $id && wp_attachment_is_image( $id ) ) {
			$img = wp_get_attachment_image_src( $id, 'large' );
			if ( $img ) {
				return array( 'src' => $img[0], 'w' => $img[1], 'h' => $img[2], 'srcset' => wp_get_attachment_image_srcset( $id, 'large' ) );
			}
		}
		if ( file_exists( LUNA_DIR . 'assets/lumia-tarot.webp' ) ) {
			return array( 'src' => LUNA_URL . 'assets/lumia-tarot.webp', 'w' => 800, 'h' => 996, 'srcset' => '' );
		}
		return array( 'src' => '', 'w' => 0, 'h' => 0, 'srcset' => '' );
	}

	/** The "Espiritualidad práctica" WordPress page (outside the app), or the home page. */
	public static function hub_url() {
		$page = get_page_by_path( 'espiritualidad-practica' );
		return $page && 'publish' === $page->post_status ? get_permalink( $page ) : home_url( '/' );
	}

	public static function add_rewrite() {
		add_rewrite_rule( '^' . LUNA_BASE . '/?$', 'index.php?luna_app=1&luna_path=', 'top' );
		add_rewrite_rule( '^' . LUNA_BASE . '/(.+?)/?$', 'index.php?luna_app=1&luna_path=$matches[1]', 'top' );
	}

	public static function query_vars( $vars ) {
		$vars[] = 'luna_app';
		$vars[] = 'luna_path';
		return $vars;
	}

	public static function no_canonical_redirect( $redirect, $requested ) {
		return get_query_var( 'luna_app' ) ? false : $redirect;
	}

	public static function template( $template ) {
		if ( ! get_query_var( 'luna_app' ) ) {
			return $template;
		}
		$route = self::route( (string) get_query_var( 'luna_path' ) );
		global $wp_query;
		$wp_query->is_404 = false;
		status_header( $route['status'] );
		$GLOBALS['luna_route'] = $route;
		return LUNA_DIR . 'templates/app.php';
	}

	/** Title, description and server-rendered text for each app path (for search engines and no-JS). */
	public static function route( $path ) {
		$path  = trim( strtolower( $path ), '/' );
		$base  = home_url( '/' . LUNA_BASE . '/' );
		$route = array(
			'status'      => 200,
			'title'       => 'Lumia Tarot · Tarot gratis y espiritualidad | Luminanima',
			'description' => 'Tu carta del día gratis, el significado de las 78 cartas del tarot y lecturas personales con Lumia Tarot.',
			'canonical'   => $base,
			'html'        => '',
			'noindex'     => false,
		);
		$simple = array(
			'hoy'           => array( 'Hoy · Lumia Tarot', 'Tu carta del día y tus lecturas de tarot.' ),
			'carta-del-dia' => array( 'Tu carta del día · Lumia Tarot', 'Saca una carta del tarot cada día y descubre qué te propone para hoy. Gratis.' ),
			'cartas'        => array( 'Significado de las 78 cartas del tarot · Lumia Tarot', 'Arcanos mayores y menores: significado de cada carta del tarot, al derecho e invertida, con palabras clave.' ),
			'preguntar'     => array( 'Pregúntale a Lumia Tarot', 'Haz tu pregunta al tarot y recibe una lectura personal.' ),
			'diario'        => array( 'Tu diario de tarot · Lumia Tarot', 'Tus lecturas y notas guardadas.' ),
			'cuenta'        => array( 'Tu cuenta · Lumia Tarot', 'Tu perfil, créditos y ajustes.' ),
		);
		if ( '' === $path ) {
			$route['landing']     = true;
			$route['title']       = LUNA_LANDING_TITLE;
			$route['description'] = LUNA_LANDING_DESC;
			$route['image']       = self::portrait()['src'];
			return $route;
		}
		if ( 'tarot' === $path ) { // short-lived address in 0.3.0
			wp_safe_redirect( $base, 301 );
			exit;
		}
		if ( isset( $simple[ $path ] ) ) {
			$route['title']       = $simple[ $path ][0] . ' | Luminanima';
			$route['description'] = $simple[ $path ][1];
			$route['canonical']   = $base . $path . '/';
			$route['noindex']     = in_array( $path, array( 'diario', 'cuenta' ), true );
			if ( 'cartas' === $path ) {
				$items = '';
				foreach ( Luna_Repo::cards() as $c ) {
					$items .= '<li><a href="' . esc_url( $base . 'cartas/' . $c['slug'] . '/' ) . '">' . esc_html( $c['name'] ) . '</a></li>';
				}
				$route['html'] = '<h1>Las 78 cartas del tarot</h1><ul>' . $items . '</ul>';
			}
			return $route;
		}
		if ( preg_match( '#^cartas/([a-z0-9-]{2,40})$#', $path, $m ) ) {
			$c = Luna_Repo::card_by_slug( $m[1] );
			if ( $c ) {
				$route['title']       = $c['name'] . ': significado en el tarot · Lumia Tarot | Luminanima';
				$route['description'] = wp_trim_words( $c['up'], 26, '…' );
				$route['canonical']   = $base . 'cartas/' . $c['slug'] . '/';
				$route['image']       = $c['img'];
				$route['html']        = '<h1>' . esc_html( $c['name'] ) . '</h1>'
					. '<img src="' . esc_url( $c['img'] ) . '" alt="' . esc_attr( $c['name'] ) . '" width="350" height="600">'
					. '<h2>Al derecho</h2><p><strong>' . esc_html( $c['kw_up'] ) . '</strong></p><p>' . esc_html( $c['up'] ) . '</p>'
					. '<h2>Invertida</h2><p><strong>' . esc_html( $c['kw_rev'] ) . '</strong></p><p>' . esc_html( $c['rev'] ) . '</p>';
				return $route;
			}
		}
		$route['status']  = 404;
		$route['title']   = 'Página no encontrada · Lumia Tarot | Luminanima';
		$route['noindex'] = true;
		return $route;
	}

	/** Data the browser app starts with. */
	public static function boot_data() {
		$user = wp_get_current_user();
		return array(
			'base'     => wp_make_link_relative( home_url( '/' . LUNA_BASE . '/' ) ),
			'rest'     => esc_url_raw( rest_url( Luna_Rest::NS . '/' ) ),
			'nonce'    => wp_create_nonce( 'wp_rest' ),
			'assets'   => LUNA_URL . 'assets/',
			'hub'      => self::hub_url(),
			'site'     => home_url( '/' ),
			'login'    => wp_login_url( home_url( '/' . LUNA_BASE . '/' ) ),
			'register' => function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'myaccount' ) : wp_registration_url(),
			'logout'   => $user->ID ? wp_logout_url( home_url( '/' . LUNA_BASE . '/' ) ) : '',
			'privacy'  => get_privacy_policy_url(),
			'user'     => $user->ID ? array( 'id' => $user->ID, 'name' => $user->first_name ? $user->first_name : $user->display_name ) : null,
			'version'  => LUNA_VERSION,
			'ai_ready' => Luna_AI::has_key(),
		);
	}
}
