<?php
defined( 'ABSPATH' ) || exit;

require_once LUNA_DIR . 'includes/practica/moon.php';
require_once LUNA_DIR . 'includes/practica/rituales.php';
require_once LUNA_DIR . 'includes/practica/view-rituales.php';
require_once LUNA_DIR . 'includes/practica/desarrollo.php';
require_once LUNA_DIR . 'includes/practica/meditacion.php';
require_once LUNA_DIR . 'includes/practica/astrologia.php';
require_once LUNA_DIR . 'includes/practica/horoscopo.php';
require_once LUNA_DIR . 'includes/practica/diario.php';

/**
 * "Espiritualidad práctica" sections under /espiritualidad-practica/<section>/, rendered inside the site theme
 * (header and footer of the block theme), server-side so search engines read everything.
 */
class Luna_Practica {

	const HUB      = 'espiritualidad-practica';
	const SECTIONS = array( 'rituales', 'desarrollo-personal', 'meditacion', 'astrologia', 'horoscopo' );

	public static function init() {
		add_action( 'init', array( __CLASS__, 'add_rewrite' ) );
		add_action( 'init', array( __CLASS__, 'maybe_flush' ), 99 );
		add_filter( 'query_vars', array( __CLASS__, 'query_vars' ) );
		add_filter( 'template_include', array( __CLASS__, 'template' ), 99 );
		add_filter( 'redirect_canonical', array( __CLASS__, 'no_canonical_redirect' ) );
		add_filter( 'wpseo_sitemap_index', array( __CLASS__, 'sitemap_index_entry' ) );
		add_action( 'init', array( __CLASS__, 'serve_sitemap' ), 1 );
	}

	public static function add_rewrite() {
		$s = implode( '|', self::SECTIONS );
		add_rewrite_rule( '^' . self::HUB . '/(' . $s . ')/?$', 'index.php?luna_pr=$matches[1]&luna_pr_path=', 'top' );
		add_rewrite_rule( '^' . self::HUB . '/(' . $s . ')/(.+?)/?$', 'index.php?luna_pr=$matches[1]&luna_pr_path=$matches[2]', 'top' );
	}

	/**
	 * New sections need new rewrite rules. Flush when the stored rules lack ours (for example after a plugin
	 * update flushed them before our rules were registered), at most once a minute.
	 */
	public static function maybe_flush() {
		$rules = get_option( 'rewrite_rules' );
		$key   = '^' . self::HUB . '/(' . implode( '|', self::SECTIONS ) . ')/?$';
		if ( is_array( $rules ) && isset( $rules[ $key ] ) ) {
			return;
		}
		if ( get_transient( 'luna_rewrite_flush' ) ) {
			return;
		}
		set_transient( 'luna_rewrite_flush', 1, MINUTE_IN_SECONDS );
		flush_rewrite_rules( false );
	}

	public static function query_vars( $vars ) {
		$vars[] = 'luna_pr';
		$vars[] = 'luna_pr_path';
		return $vars;
	}

	public static function no_canonical_redirect( $redirect ) {
		return get_query_var( 'luna_pr' ) ? false : $redirect;
	}

	public static function url( $path = '' ) {
		return home_url( '/' . self::HUB . '/' . ( $path ? trailingslashit( $path ) : '' ) );
	}

	/** The page for the current request, or null for a 404. */
	public static function route() {
		$section = (string) get_query_var( 'luna_pr' );
		$path    = trim( strtolower( (string) get_query_var( 'luna_pr_path' ) ), '/' );
		if ( 'rituales' === $section ) {
			return luna_rituales_route( $path );
		}
		if ( 'desarrollo-personal' === $section ) {
			return luna_dp_route( $path );
		}
		if ( 'meditacion' === $section ) {
			return luna_med_route( $path );
		}
		if ( 'astrologia' === $section ) {
			return luna_astro_route( $path );
		}
		if ( 'horoscopo' === $section ) {
			return luna_horo_route( $path );
		}
		return null;
	}

	public static function template( $template ) {
		if ( ! get_query_var( 'luna_pr' ) ) {
			return $template;
		}
		$page = self::route();
		global $wp_query;
		if ( ! $page ) {
			$wp_query->set_404();
			status_header( 404 );
			return get_404_template() ? get_404_template() : $template;
		}
		$wp_query->is_404 = false;
		status_header( 200 );
		$GLOBALS['luna_pr_page'] = $page;
		self::head_hooks( $page );
		wp_enqueue_style( 'luna-practica', LUNA_URL . 'assets/practica.css', array(), LUNA_VERSION );
		wp_enqueue_style( 'luna-brand', LUNA_URL . 'assets/brand.css', array( 'luna-practica' ), LUNA_VERSION );
		wp_enqueue_script( 'luna-practica', LUNA_URL . 'assets/practica.js', array(), LUNA_VERSION, array( 'strategy' => 'defer', 'in_footer' => true ) );
		if ( 'horoscopo' === get_query_var( 'luna_pr' ) ) {
			wp_enqueue_style( 'luna-astro', LUNA_URL . 'assets/astro.css', array( 'luna-brand' ), LUNA_VERSION );
		}
		if ( 'astrologia' === get_query_var( 'luna_pr' ) ) {
			wp_enqueue_style( 'luna-astro', LUNA_URL . 'assets/astro.css', array( 'luna-brand' ), LUNA_VERSION );
			wp_enqueue_script( 'luna-astro-calc', LUNA_URL . 'assets/astro-calc.js', array(), LUNA_VERSION, array( 'strategy' => 'defer', 'in_footer' => true ) );
			wp_enqueue_script( 'luna-astro', LUNA_URL . 'assets/astro.js', array( 'luna-astro-calc' ), LUNA_VERSION, array( 'strategy' => 'defer', 'in_footer' => true ) );
		}
		return LUNA_DIR . 'templates/practica.php';
	}

	/** Our own title, description, canonical, Open Graph and JSON-LD; Yoast stays quiet on these pages. */
	private static function head_hooks( $page ) {
		$title = $page['title'] . ' | Luminanima';
		add_filter( 'pre_get_document_title', function () use ( $title ) { return $title; }, 99 );
		add_filter( 'wpseo_frontend_presenters', '__return_empty_array', 99 );
		add_filter( 'wpseo_json_ld_output', '__return_false', 99 );
		add_filter( 'body_class', function ( $c ) { $c[] = 'luna-practica'; return array_diff( $c, array( 'error404' ) ); } );
		add_action( 'wp_head', function () use ( $page, $title ) {
			echo '<meta name="description" content="' . esc_attr( $page['description'] ) . "\">\n";
			echo '<link rel="canonical" href="' . esc_url( $page['canonical'] ) . "\">\n";
			echo '<meta property="og:type" content="article">' . "\n";
			echo '<meta property="og:locale" content="es_ES">' . "\n";
			echo '<meta property="og:site_name" content="Luminanima">' . "\n";
			echo '<meta property="og:title" content="' . esc_attr( $title ) . "\">\n";
			echo '<meta property="og:description" content="' . esc_attr( $page['description'] ) . "\">\n";
			echo '<meta property="og:url" content="' . esc_url( $page['canonical'] ) . "\">\n";
			if ( ! empty( $page['image'] ) ) {
				echo '<meta property="og:image" content="' . esc_url( $page['image'] ) . "\">\n";
			}
			$graph = array( self::breadcrumb_schema( $page['crumbs'] ) );
			foreach ( (array) ( $page['schema'] ?? array() ) as $s ) {
				$graph[] = $s;
			}
			echo '<script type="application/ld+json">' . wp_json_encode( array( '@context' => 'https://schema.org', '@graph' => $graph ), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES ) . "</script>\n";
		}, 1 );
	}

	private static function breadcrumb_schema( $crumbs ) {
		$items = array();
		foreach ( $crumbs as $i => $c ) {
			$items[] = array( '@type' => 'ListItem', 'position' => $i + 1, 'name' => $c[0], 'item' => $c[1] );
		}
		return array( '@type' => 'BreadcrumbList', 'itemListElement' => $items );
	}

	/** Breadcrumb trail, starting at the hub. */
	public static function crumbs( $extra ) {
		return array_merge( array( array( 'Espiritualidad práctica', self::url() ) ), $extra );
	}

	public static function faq_schema( $faq ) {
		$q = array();
		foreach ( $faq as $f ) {
			$q[] = array( '@type' => 'Question', 'name' => $f[0], 'acceptedAnswer' => array( '@type' => 'Answer', 'text' => $f[1] ) );
		}
		return array( '@type' => 'FAQPage', 'mainEntity' => $q );
	}

	/* ---------- sitemap: these pages and the Lumia Tarot app pages are not WordPress posts ---------- */

	public static function sitemap_urls() {
		$urls = array();
		foreach ( array_merge( luna_rituales_paths(), luna_dp_paths(), luna_med_paths(), luna_astro_paths(), luna_horo_paths(), luna_horod_paths() ) as $p ) {
			$urls[] = self::url( $p );
		}
		$app = home_url( '/' . LUNA_BASE . '/' );
		foreach ( array( '', 'carta-del-dia', 'cartas', 'preguntar' ) as $p ) {
			$urls[] = $app . ( $p ? $p . '/' : '' );
		}
		foreach ( Luna_Repo::cards() as $c ) {
			$urls[] = $app . 'cartas/' . $c['slug'] . '/';
		}
		return $urls;
	}

	public static function sitemap_index_entry( $xml ) {
		return $xml . '<sitemap><loc>' . esc_url( home_url( '/luna-sitemap.xml' ) ) . '</loc><lastmod>' . esc_html( gmdate( 'c', filemtime( LUNA_FILE ) ) ) . "</lastmod></sitemap>\n";
	}

	public static function serve_sitemap() {
		$path = isset( $_SERVER['REQUEST_URI'] ) ? strtok( (string) $_SERVER['REQUEST_URI'], '?' ) : '';
		if ( '/luna-sitemap.xml' !== $path ) {
			return;
		}
		status_header( 200 );
		header( 'Content-Type: application/xml; charset=utf-8' );
		header( 'X-Robots-Tag: noindex' );
		echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n" . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
		foreach ( self::sitemap_urls() as $u ) {
			echo '<url><loc>' . esc_url( $u ) . "</loc></url>\n";
		}
		echo "</urlset>\n";
		exit;
	}
}
