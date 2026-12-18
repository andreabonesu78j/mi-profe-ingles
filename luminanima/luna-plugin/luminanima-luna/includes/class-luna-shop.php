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
		'gratitud'   => 'LUM-DIARIO-GRATITUD-90',
		'amorpropio' => 'LUM-CUADERNO-AMOR-PROPIO',
		'vision'     => 'LUM-KIT-VISION-2027',
		'calma'      => 'LUM-GUIA-CALMA',
		'consciente' => 'LUM-PACK-ANO-CONSCIENTE',
		'naturaleza' => 'LUM-PACK-NATURALEZA',
		'biblioteca' => 'LUM-BIBLIOTECA',
		'habitos'    => 'LUM-TRACKER-HABITOS-2027',
		'nino'       => 'LUM-CUADERNO-NINO-INTERIOR',
		'tarot'      => 'LUM-CUADERNO-TAROT',
		'suenos'     => 'LUM-DIARIO-SUENOS',
		'sombra'     => 'LUM-CUADERNO-LUZ-SOMBRA',
		'meditaciones' => 'LUM-CUADERNO-MEDITACIONES',
		'afirmaciones' => 'LUM-DIARIO-AFIRMACIONES',
		'cristales'    => 'LUM-GUIA-CRISTALES-VELAS',
		'chakras'      => 'LUM-MEDITACIONES-CHAKRAS',
		'mindfulness'  => 'LUM-MINDFULNESS-21',
		'visualizaciones' => 'LUM-VISUALIZACIONES',
		'bienestar'    => 'LUM-PACK-BIENESTAR',
		'signos'       => 'LUM-GUIA-12-SIGNOS',
		'cartanatal'   => 'LUM-CUADERNO-CARTA-NATAL',
		'agenda'       => 'LUM-AGENDA-ASTRO-2027',
		'astropack'    => 'LUM-PACK-ASTROLOGIA',
		'horo2027'     => 'LUM-HOROSCOPO-2027',
		'mercurio'     => 'LUM-MERCURIO-RETRO-2027',
		'compat'       => 'LUM-COMPATIBILIDAD-SIGNOS',
		'numero'       => 'LUM-NUMEROLOGIA-2027',
		'runas'        => 'LUM-GUIA-RUNAS',
		'tiradas'      => 'LUM-TIRADAS-TAROT',
	);

	public static function init() {
		add_action( 'rest_api_init', array( __CLASS__, 'routes' ) );
		// LightStart (wp-maintenance-mode) sends every page it does not exclude to the home page.
		// Keep the shop open while the rest of the site stays in maintenance. Option luna_store_open = 'no' closes it again.
		add_filter( 'wpmm_is_excluded', array( __CLASS__, 'store_is_open' ), 10, 1 );
		add_action( 'wp_enqueue_scripts', array( __CLASS__, 'brand_css' ), 20 );
		add_action( 'woocommerce_after_add_to_cart_form', array( __CLASS__, 'trust_list' ) );
		// Site-wide: brand colours for the currency notice and the cookie banner, and Spanish text for the notice.
		add_action( 'wp_head', array( __CLASS__, 'banner_css' ), 99 );
		// /tienda/ is the address people guess: send it to the real shop page.
		add_action( 'template_redirect', array( __CLASS__, 'tienda_redirect' ), 1 );
		add_filter( 'gettext_woocommerce-payments', array( __CLASS__, 'currency_notice_text' ), 10, 2 );
	}

	public static function tienda_redirect() {
		$path = trim( (string) parse_url( isset( $_SERVER['REQUEST_URI'] ) ? (string) $_SERVER['REQUEST_URI'] : '', PHP_URL_PATH ), '/' ); // phpcs:ignore
		if ( in_array( $path, array( 'tienda', 'shop' ), true ) && function_exists( 'wc_get_page_permalink' ) ) {
			$to = wc_get_page_permalink( 'shop' );
			if ( $to && false === strpos( $to, '/' . $path . '/' ) ) {
				wp_safe_redirect( $to, 301 );
				exit;
			}
		}
	}

	/** Spanish wording for the WooPayments currency notice (its own translation is missing). */
	public static function currency_notice_text( $translation, $text ) {
		if ( 0 === strpos( $text, 'We noticed you\'re visiting from' ) ) {
			return 'Hola, nos visitas desde %1$s: te mostramos los precios en %2$s. <a href="%4$s">Prefiero verlos en %3$s</a>';
		}
		if ( 'Dismiss' === $text ) {
			return 'Cerrar';
		}
		return $translation;
	}

	/** Night-and-gold look for the store notice and the Complianz cookie banner. */
	public static function banner_css() {
		echo '<style id="luna-banners">'
			. 'p.woocommerce-store-notice,p.demo_store{background:linear-gradient(90deg,#211936,#2b2140 50%,#211936)!important;color:#f4efe2!important;font-size:14px!important;line-height:1.5!important;padding:12px 48px 12px 20px!important;margin:0!important;border-top:1px solid rgba(214,175,91,.45);box-shadow:0 -8px 30px rgba(0,0,0,.25);text-align:center;letter-spacing:.01em}'
			. 'p.woocommerce-store-notice a,p.demo_store a{color:#e2c47c!important;text-decoration:underline;text-underline-offset:3px;font-weight:600}'
			. 'p.woocommerce-store-notice a.woocommerce-store-notice__dismiss-link{display:inline-block;margin-left:14px;padding:3px 14px;border:1px solid rgba(214,175,91,.6);border-radius:999px;text-decoration:none;font-weight:600}'
			. 'body .cmplz-cookiebanner{--cmplz_banner_background_color:#fbf7ee;--cmplz_banner_border_color:rgba(214,175,91,.45);--cmplz_banner_border_width:1px;--cmplz_banner_border_radius:18px;--cmplz_text_color:#2b2140;--cmplz_hyperlink_color:#8a6a2a;'
			. '--cmplz_button_accept_background_color:#d6af5b;--cmplz_button_accept_border_color:#d6af5b;--cmplz_button_accept_text_color:#2b2140;'
			. '--cmplz_button_deny_background_color:#fff;--cmplz_button_deny_border_color:#2b2140;--cmplz_button_deny_text_color:#2b2140;'
			. '--cmplz_button_settings_background_color:#fff;--cmplz_button_settings_border_color:#cdbf9f;--cmplz_button_settings_text_color:#2b2140;'
			. '--cmplz_button_border_radius:999px;--cmplz_slider_active_color:#b8913f;box-shadow:0 20px 50px rgba(43,33,64,.22)!important}'
			. 'body .cmplz-cookiebanner .cmplz-title{font-family:"Luna Literata",Literata,Georgia,serif;font-size:19px;color:#2b2140}'
			. 'body .cmplz-cookiebanner .cmplz-btn{font-weight:700;letter-spacing:.02em}'
			. 'body .cmplz-cookiebanner .cmplz-btn.cmplz-accept{background:linear-gradient(180deg,#e2c47c,#c79a3b)!important}'
			. '</style>';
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
		if ( ! $product || ! is_a( $product, 'WC_Product' ) ) {
			return;
		}
		if ( $product->get_meta( '_luna_pass_days' ) ) {
			echo '<ul class="lb-trust"><li>Acceso inmediato</li><li>Sin renovación automática</li><li>Pago seguro</li><li>Aviso antes de que termine</li></ul>';
			return;
		}
		if ( ! $product->is_downloadable() ) {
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
		$slugs = array( 'tienda', 'shop', 'aviso-legal', 'contacto', 'cookie-policy-eu', 'derecho-de-desistimiento', 'preguntas-frecuentes', 'privacidad', 'terminos-y-condiciones', 'envios-y-devoluciones' );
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
			'gratitud'   => array( 'Noventa días mirando lo bueno', 'El <strong>Diario de Gratitud</strong> en PDF: una pregunta distinta para cada día, tres gratitudes con su «porque…», un repaso al final de cada mes y una rueda para ver cómo cambia tu mirada.' ),
			'amorpropio' => array( 'Treinta días para tratarte con cariño', 'El <strong>Cuaderno de Amor Propio</strong> en PDF: un ejercicio, una pregunta y una afirmación para cada día, en cuatro semanas para conocerte, cuidarte, poner límites y celebrarte.' ),
			'vision'     => array( 'Tu tablero de sueños para 2027', 'El <strong>Kit Visión 2027</strong> en PDF: rueda de la vida, láminas para recortar y crear tu tablero, tres metas con pasos por trimestre y una hoja para cada luna nueva del año.' ),
			'calma'      => array( 'Respirar mejor, dormir mejor', 'La <strong>Guía de Calma</strong> en PDF: cuatro respiraciones paso a paso, pausas de un minuto, una rutina para la noche, ejercicios para cuando la cabeza no para y un diario de sueño de 4 semanas.' ),
			'consciente' => array( 'Un año con más calma e intención', 'El <strong>Pack Año Consciente 2027</strong>: Kit Visión, Diario de Gratitud, Cuaderno de Amor Propio y Guía de Calma. Cuatro guías en PDF por 27,90 € en lugar de 41,60 €.' ),
			'naturaleza' => array( 'La naturaleza, todo el año', 'El <strong>Pack Magia de la Naturaleza</strong>: La Rueda del Año y El Pequeño Pueblo juntos, por 18,90 € en lugar de 24,80 €.' ),
			'biblioteca' => array( 'Todas las guías en una', 'La <strong>Biblioteca Luminanima</strong>: las 33 guías en PDF, de los rituales lunares a la astrología y el tarot, más de 1.050 páginas por 69,90 € en lugar de 327,70 €.' ),
			'tarot'      => array( 'Aprende tarot escribiendo', 'El <strong>Cuaderno de Tarot para principiantes</strong> en PDF: las 78 cartas con su imagen, sus claves y una pregunta para escribir, seis tiradas sencillas y un reto de 22 días.' ),
			'suenos'     => array( 'Lo que la noche te cuenta', 'El <strong>Diario de Sueños</strong> en PDF: trucos para recordar lo que sueñas, 30 símbolos frecuentes, tu propio diccionario y una página para cada sueño durante 30 noches.' ),
			'sombra'     => array( 'Conoce tu lado oculto', 'El cuaderno <strong>Luz y sombra</strong> en PDF: 30 preguntas para ver, comprender y abrazar lo que escondes, el ejercicio del espejo y tus dones escondidos.' ),
			'chakras'      => array( 'Un viaje por tus siete centros', 'Las <strong>Meditaciones de los 7 chakras</strong> en PDF: una meditación guiada para cada chakra, con preguntas, un plan de 21 días y diario.' ),
			'mindfulness'  => array( 'Atención plena en 21 días', '<strong>Mindfulness en 21 días</strong>: una práctica corta al día, en PDF, con espacio para anotar lo que notas.' ),
			'visualizaciones' => array( 'Viajes interiores', '<strong>12 visualizaciones guiadas</strong> en PDF para leer o grabar con tu voz: el jardín, el lago, la casa interior y más.' ),
			'bienestar'    => array( 'Tu kit de calma', 'El <strong>Pack Bienestar</strong>: meditaciones, afirmaciones, calma y mindfulness, 4 guías en PDF por 24,90 € en lugar de 38,60 €.' ),
			'signos'       => array( 'Los 12 signos, a fondo', 'La guía ilustrada <strong>Los 12 signos del zodiaco</strong> en PDF: luz y sombra, amor, trabajo, una afirmación y un ritual para cada signo.' ),
			'cartanatal'   => array( 'Aprende a leer tu carta', 'El <strong>Cuaderno de tu carta natal</strong> en PDF: planetas, casas y aspectos explicados paso a paso, con fichas para rellenar con tu carta.' ),
			'agenda'       => array( 'Todo el cielo de 2027', 'La <strong>Agenda astrológica 2027</strong> en PDF: lunas con su signo, eclipses y Mercurio retrógrado, con horas de España y México.' ),
			'astropack'    => array( 'Empieza con la astrología', 'El <strong>Pack Astrología</strong>: los 12 signos, el cuaderno de carta natal y la agenda 2027, 3 guías en PDF por 22,90 € en lugar de 31,70 €.' ),
			'horo2027'     => array( 'Tu año 2027, mes a mes', 'El <strong>Horóscopo 2027</strong> en PDF: el año de los 12 signos, con amor, trabajo, bienestar, tus mejores meses y una tabla mes a mes con lunas y eclipses.' ),
			'mercurio'     => array( 'Mercurio retrógrado, sin miedo', 'La guía <strong>Mercurio retrógrado 2027</strong> en PDF: las fechas exactas de los 3 periodos con horas de España y México, qué revisar y cómo lo vive cada signo.' ),
			'compat'       => array( '¿Cómo os lleváis?', 'La guía <strong>Compatibilidad entre signos</strong> en PDF: las 78 parejas del zodiaco, con lo que os une, vuestro reto, un plan y la clave para entenderos.' ),
			'numero'       => array( 'Tus números para 2027', 'La guía <strong>Numerología 2027</strong> en PDF: calcula tu número de vida y tu año personal, con el significado del 1 al 9, los números maestros y tus meses personales.' ),
			'runas'        => array( 'Piedras que hablan', 'La guía <strong>Las runas</strong> en PDF: las 24 runas del futhark antiguo con su mensaje, cómo hacerlas a mano, cuatro tiradas y un diario rúnico.' ),
			'tiradas'      => array( 'Una tirada para cada pregunta', 'La guía <strong>30 tiradas de tarot</strong> en PDF: amor, trabajo, decisiones, autoconocimiento, lunas y estaciones, la cruz celta y la herradura, con esquemas y espacio para escribir.' ),
			'meditaciones' => array( 'Medita con tu propia voz', 'El <strong>Cuaderno de Meditaciones guiadas</strong> en PDF: 12 guiones para leer o grabar, de la respiración ancla a la luna llena, con un reto de 30 días y diario.' ),
			'afirmaciones' => array( 'Háblate con más cariño', 'El <strong>Diario de Afirmaciones</strong> en PDF: cómo escribir frases que te creas, 120 afirmaciones en 10 temas, 30 días de práctica y 32 tarjetas para recortar.' ),
			'cristales'    => array( 'Una llama y una piedra', 'La <strong>Guía de Cristales y Velas</strong> en PDF: el significado tradicional de 12 colores y 16 cristales, seguridad con el fuego y 8 rituales sencillos.' ),
			'habitos'    => array( 'Pequeños pasos al ritmo de la luna', 'El <strong>Tracker de Hábitos Lunar 2027</strong> en PDF: una hoja por mes con las lunas ya marcadas, 40 ideas de hábitos pequeños, intención en luna nueva y repaso en luna llena.' ),
			'nino'       => array( 'Escucha a la niña o el niño que fuiste', 'El cuaderno <strong>Tu niña o niño interior</strong> en PDF: 21 días con un ejercicio, una pregunta y una frase para cada día, un kit de calma, tu lista de juego y tarjetas para recortar.' ),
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
				<p class="lp-shop-kicker">PDF imprimible · descarga inmediata</p>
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
