<?php
defined( 'ABSPATH' ) || exit;

/**
 * Digital products: a protected upload endpoint for the paid PDFs and the promo cards shown on the free pages.
 *
 * Files go to uploads/woocommerce_uploads/luminanima/, which WooCommerce protects from direct access,
 * so the only way to get them is through a paid order's download link.
 */
class Luna_Shop {

	/** Products we promote, by SKU. Only published, purchasable ones are shown. */
	const PRODUCTS = array(
		'guia'       => 'LUM-GUIA-RITUALES',
		'calendario' => 'LUM-CALENDARIO-2027',
		'diario'     => 'LUM-DIARIO-13-LUNAS',
		'pack'       => 'LUM-PACK-LUNAR',
		'anonuevo'   => 'LUM-GUIA-ANO-NUEVO-2027',
		'dia1'       => 'LUM-RITUAL-DIA-1-2027',
		'hogar'      => 'LUM-GUIA-LIMPIEZA-HOGAR',
		'personal'   => 'LUM-GUIA-LIMPIEZA-PERSONAL',
		'packlimp'   => 'LUM-PACK-LIMPIEZA',
		'rueda'      => 'LUM-GUIA-RUEDA-ANO',
		'hadas'      => 'LUM-GUIA-PEQUENO-PUEBLO',
	);

	public static function init() {
		add_action( 'rest_api_init', array( __CLASS__, 'routes' ) );
		// LightStart (wp-maintenance-mode) sends every page it does not exclude to the home page.
		// Keep the shop open while the rest of the site stays in maintenance. Option luna_store_open = 'no' closes it again.
		add_filter( 'wpmm_is_excluded', array( __CLASS__, 'store_is_open' ), 10, 1 );
		add_action( 'wp_enqueue_scripts', array( __CLASS__, 'brand_css' ), 20 );
		add_action( 'woocommerce_after_add_to_cart_form', array( __CLASS__, 'trust_list' ) );
	}

	/** Brand layer (fonts, gold buttons) on shop pages. */
	public static function brand_css() {
		if ( function_exists( 'is_woocommerce' ) && ( is_woocommerce() || is_cart() || is_checkout() || is_account_page() ) ) {
			wp_enqueue_style( 'luna-brand', LUNA_URL . 'assets/brand.css', array(), LUNA_VERSION );
		}
	}

	/** Reassurance under the buy button of our digital guides. */
	public static function trust_list() {
		global $product;
		if ( ! $product || ! is_a( $product, 'WC_Product' ) || ! $product->is_downloadable() ) {
			return;
		}
		echo '<ul class="lb-trust"><li>Descarga inmediata</li><li>PDF para imprimir o leer en el móvil</li><li>Pago seguro</li><li>Enlace también en tu correo</li></ul>';
	}

	/** True when the request is for a shop page: products, categories, cart, checkout, account, legal pages and WooCommerce endpoints. */
	public static function store_is_open( $excluded ) {
		static $busy = false, $memo = null;
		if ( $excluded || $busy ) {
			return $excluded;
		}
		if ( null !== $memo ) {
			return $memo;
		}
		$busy = true;
		try {
			$memo = self::is_store_request();
		} catch ( \Throwable $e ) {
			$memo = false;
		}
		$busy = false;
		return $memo || $excluded;
	}

	private static function is_store_request() {
		if ( 'no' === get_option( 'luna_store_open', 'yes' ) ) {
			return false;
		}
		$uri = isset( $_SERVER['REQUEST_URI'] ) ? rawurldecode( (string) $_SERVER['REQUEST_URI'] ) : ''; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
		if ( preg_match( '#[?&](wc-ajax|wc-api|add-to-cart|download_file|key=wc_order)=?#', $uri ) ) {
			return true;
		}
		$path = '/' . trim( (string) parse_url( $uri, PHP_URL_PATH ), '/' ) . '/'; // phpcs:ignore WordPress.WP.AlternativeFunctions
		$home = trim( (string) parse_url( (string) get_option( 'home' ), PHP_URL_PATH ), '/' ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		// Plain slugs only (no permalink filters, so nothing can call back into the maintenance plugin).
		$slugs = array();
		$ids   = array( 'woocommerce_shop_page_id', 'woocommerce_cart_page_id', 'woocommerce_checkout_page_id', 'woocommerce_myaccount_page_id', 'woocommerce_terms_page_id', 'woocommerce_refund_returns_page_id', 'wp_page_for_privacy_policy' );
		foreach ( $ids as $opt ) {
			$id = (int) get_option( $opt );
			if ( $id > 0 ) {
				$post = get_post( $id );
				if ( $post && 'publish' === $post->post_status && '' !== $post->post_name ) {
					$slugs[] = $post->post_name;
				}
			}
		}
		$wcp = (array) get_option( 'woocommerce_permalinks', array() );
		foreach ( array( 'product_base' => 'producto', 'category_base' => 'categoria-producto', 'tag_base' => 'etiqueta-producto' ) as $k => $default ) {
			$base    = ! empty( $wcp[ $k ] ) ? preg_replace( '#/?%[^/]+%.*$#', '', (string) $wcp[ $k ] ) : $default;
			$slugs[] = trim( $base, '/' );
		}
		foreach ( array_filter( $slugs ) as $slug ) {
			$prefix = '/' . ( '' !== $home ? $home . '/' : '' ) . $slug . '/';
			if ( 0 === strpos( $path, $prefix ) ) {
				return true;
			}
		}
		return false;
	}

	public static function routes() {
		register_rest_route(
			'luna/v1',
			'/admin/download-file',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'upload' ),
				'permission_callback' => function () {
					return current_user_can( 'manage_woocommerce' );
				},
			)
		);
	}

	/** Store an uploaded PDF or ZIP in the protected WooCommerce folder and return its URL. */
	public static function upload( WP_REST_Request $req ) {
		$files = $req->get_file_params();
		if ( empty( $files['file'] ) || ! empty( $files['file']['error'] ) ) {
			return new WP_Error( 'luna_no_file', 'Falta el archivo.', array( 'status' => 400 ) );
		}
		$f    = $files['file'];
		$name = sanitize_file_name( $f['name'] );
		$ext  = strtolower( pathinfo( $name, PATHINFO_EXTENSION ) );
		if ( ! in_array( $ext, array( 'pdf', 'zip' ), true ) ) {
			return new WP_Error( 'luna_bad_type', 'Solo PDF o ZIP.', array( 'status' => 400 ) );
		}
		$up  = wp_upload_dir();
		$dir = trailingslashit( $up['basedir'] ) . 'woocommerce_uploads/luminanima';
		if ( ! wp_mkdir_p( $dir ) ) {
			return new WP_Error( 'luna_dir', 'No se pudo crear la carpeta.', array( 'status' => 500 ) );
		}
		// WooCommerce protects its folder with .htaccess and an index; add ours too.
		if ( ! file_exists( $dir . '/index.html' ) ) {
			file_put_contents( $dir . '/index.html', '' ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		}
		if ( ! file_exists( $dir . '/.htaccess' ) ) {
			file_put_contents( $dir . '/.htaccess', "deny from all\n" ); // phpcs:ignore WordPress.WP.AlternativeFunctions
		}
		$target = $dir . '/' . wp_generate_password( 12, false ) . '-' . $name;
		if ( ! @move_uploaded_file( $f['tmp_name'], $target ) && ! @rename( $f['tmp_name'], $target ) ) { // phpcs:ignore
			return new WP_Error( 'luna_move', 'No se pudo guardar el archivo.', array( 'status' => 500 ) );
		}
		@chmod( $target, 0644 ); // phpcs:ignore
		return array(
			'url'  => trailingslashit( $up['baseurl'] ) . 'woocommerce_uploads/luminanima/' . basename( $target ),
			'size' => filesize( $target ),
		);
	}

	/** A published, purchasable product by our key, or null. */
	public static function product( $key ) {
		if ( ! function_exists( 'wc_get_product_id_by_sku' ) || empty( self::PRODUCTS[ $key ] ) ) {
			return null;
		}
		$id = wc_get_product_id_by_sku( self::PRODUCTS[ $key ] );
		$p  = $id ? wc_get_product( $id ) : null;
		return ( $p && 'publish' === $p->get_status() && $p->is_purchasable() ) ? $p : null;
	}

	/** The promo card for the ritual guide. Empty string when the product is not on sale yet. */
	public static function promo( $key = 'guia', $variant = 'wide' ) {
		$p = self::product( $key );
		if ( ! $p && 'guia' !== $key ) {
			$key = 'guia';
			$p   = self::product( $key );
		}
		if ( ! $p ) {
			return '';
		}
		$img   = wp_get_attachment_image_url( $p->get_image_id(), 'large' );
		$copy  = array(
			'guia'       => array( 'Llévate los rituales contigo', 'La guía <strong>Rituales Lunares</strong> en PDF: 8 rituales con versión rápida de 5 minutos, páginas de diario, hojas para imprimir y todas las lunas de 2027 en hora de España, México y Argentina.' ),
			'calendario' => array( 'Calendario Lunar 2027', 'Todas las fases, eclipses y lunas llenas con su nombre, para imprimir.' ),
			'diario'     => array( 'Diario de 13 lunas', 'Un año de páginas guiadas para cada luna nueva y llena.' ),
			'pack'       => array( 'Pack lunar completo', 'Guía, calendario y diario juntos, con descuento.' ),
			'dia1'       => array( 'Un ritual para cada día 1', 'La guía <strong>El ritual del día 1</strong> en PDF: la canela paso a paso, un tema y un gesto para cada mes de 2027 y una hoja para abrir y cerrar cada mes con intención.' ),
			'hogar'      => array( 'Tu casa, ligera de nuevo', 'La guía <strong>Limpieza y bendición del hogar</strong> en PDF: el ritual completo, la versión de 10 minutos, habitación por habitación, aguas de limpieza seguras y la bendición de una casa nueva.' ),
			'personal'   => array( 'Baños para volver a ti', 'La guía <strong>Limpieza energética personal</strong> en PDF: cinco baños rituales (sal, flores, hierbas, ducha y pies), prácticas sin agua y una tabla de hierbas con sus precauciones.' ),
			'packlimp'   => array( 'Tu casa y tú, ligeras de nuevo', 'El <strong>Pack Limpieza</strong>: las guías del hogar y del cuerpo juntas, 40 páginas en PDF con descuento.' ),
			'rueda'      => array( 'Vive las ocho fiestas del año', 'La guía <strong>La Rueda del Año</strong> en PDF: folclore, un ritual sencillo, una manualidad y páginas para escribir en cada una de las 8 celebraciones, con fechas 2027 para los dos hemisferios.' ),
			'hadas'      => array( 'Leyendas para leer y vivir', 'La guía <strong>El Pequeño Pueblo</strong> en PDF: hadas, duendes y elfos del folclore de España y Europa, cómo hacer un jardín de hadas, las noches mágicas de 2027 y juegos en familia.' ),
			'anonuevo'   => array( 'Cierra el año con calma', 'La guía <strong>Año Nuevo 2027</strong> en PDF: el ritual completo de cierre y nuevo comienzo, del 21 de diciembre al 6 de enero, con hojas para escribir y las 12 intenciones del año.' ),
		);
		list( $title, $text ) = $copy[ $key ];
		ob_start();
		?>
		<section class="lp-shop lp-shop--<?php echo esc_attr( $variant ); ?>" aria-label="<?php echo esc_attr( $p->get_name() ); ?>">
			<span class="lp-stars" aria-hidden="true"></span>
			<?php if ( $img ) : ?>
				<a class="lp-shop-img" href="<?php echo esc_url( $p->get_permalink() ); ?>" tabindex="-1" aria-hidden="true"><img src="<?php echo esc_url( $img ); ?>" alt="" loading="lazy" width="420" height="420"></a>
			<?php endif; ?>
			<div class="lp-shop-text">
				<p class="lp-shop-kicker">Guía en PDF · descarga inmediata</p>
				<h2><?php echo esc_html( $title ); ?></h2>
				<p><?php echo wp_kses( $text, array( 'strong' => array() ) ); ?></p>
				<p class="lp-shop-buy">
					<a class="lp-btn" href="<?php echo esc_url( $p->get_permalink() ); ?>">Ver la guía</a>
				</p>
				<p class="lp-shop-note">Pago seguro. Recibes el enlace de descarga al momento y por correo.</p>
			</div>
		</section>
		<?php
		return ob_get_clean();
	}
}
