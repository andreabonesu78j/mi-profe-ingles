<?php
/**
 * Hub pieces for the "Espiritualidad práctica" page, as shortcodes the page content can place:
 * [luminanima_hub_hero] the night hero with today's moon in an orbit, [luminanima_caminos] the path cards.
 */
defined( 'ABSPATH' ) || exit;

class Luna_Hub {

	public static function init() {
		add_shortcode( 'luminanima_hub_hero', array( __CLASS__, 'hero' ) );
		add_shortcode( 'luminanima_caminos', array( __CLASS__, 'caminos' ) );
		add_filter( 'body_class', array( __CLASS__, 'body_class' ) );
	}

	public static function body_class( $classes ) {
		$post = is_singular() ? get_post() : null;
		if ( $post && has_shortcode( $post->post_content, 'luminanima_hub_hero' ) ) {
			$classes[] = 'lb-hub';
		}
		return $classes;
	}

	private static function assets() {
		wp_enqueue_style( 'luna-practica', LUNA_URL . 'assets/practica.css', array(), LUNA_VERSION );
		wp_enqueue_style( 'luna-brand', LUNA_URL . 'assets/brand.css', array( 'luna-practica' ), LUNA_VERSION );
		wp_enqueue_script( 'luna-practica', LUNA_URL . 'assets/practica.js', array(), LUNA_VERSION, array( 'strategy' => 'defer', 'in_footer' => true ) );
	}

	/** Dotted orbits, a rotated square and a small constellation, drawn around the moon. */
	private static function orbit_svg() {
		$dots = '';
		foreach ( array( array( 62, 70 ), array( 96, 44 ), array( 138, 58 ), array( 160, 96 ), array( 204, 88 ) ) as $i => $p ) {
			$dots .= sprintf( '<circle cx="%d" cy="%d" r="%s" class="lb-star%s"/>', $p[0], $p[1], 2 === $i ? '2.6' : '1.6', 2 === $i ? ' lb-star--big' : '' );
		}
		return '<svg class="lb-orbit" viewBox="0 0 500 500" aria-hidden="true" focusable="false">'
			. '<g class="lb-orbit-spin">'
			. '<circle cx="250" cy="250" r="236" class="lb-ring lb-ring--dots"/>'
			. '<circle cx="250" cy="250" r="200" class="lb-ring"/>'
			. '<circle cx="250" cy="250" r="176" class="lb-ring lb-ring--faint"/>'
			. '<rect x="100" y="100" width="300" height="300" class="lb-ring lb-ring--faint" transform="rotate(15 250 250)"/>'
			. '<rect x="100" y="100" width="300" height="300" class="lb-ring lb-ring--faint" transform="rotate(60 250 250)"/>'
			. '<circle cx="250" cy="14" r="5" class="lb-planet"/><circle cx="486" cy="250" r="3.5" class="lb-planet"/>'
			. '</g>'
			. '<g class="lb-constellation" transform="translate(250 330)"><polyline points="62,70 96,44 138,58 160,96 204,88"/>' . $dots . '</g>'
			. '</svg>';
	}

	public static function hero() {
		self::assets();
		$m     = Luna_Moon::now( time() );
		$lit   = (int) round( $m['lit'] * 100 );
		$base  = home_url( '/' );
		$card  = LUNA_URL . 'assets/cards/17-la-estrella.webp';
		ob_start();
		?>
		<section class="lb-hero alignfull" aria-labelledby="lb-hero-title">
			<span class="lp-stars" aria-hidden="true"></span>
			<div class="lb-hero-inner">
				<div class="lb-hero-text">
					<p class="lb-eyebrow">Luminanima · Espiritualidad práctica</p>
					<h1 id="lb-hero-title">Tu luna, tu carta, <em>tu ritual</em></h1>
					<p class="lb-hero-sub">Tarot, rituales y prácticas sencillas para entender tus procesos, volver a tu intuición y bajar el ritmo. Sin dogmas, con mucho cariño.</p>
					<div class="lb-cta">
						<a class="lb-btn lb-btn--gold" href="<?php echo esc_url( $base . 'espiritualidad/carta-del-dia/' ); ?>">Saca tu carta del día</a>
						<a class="lb-btn lb-btn--ghost" href="<?php echo esc_url( $base . 'espiritualidad-practica/rituales/' ); ?>">Ver los rituales</a>
					</div>
					<a class="lb-today" href="<?php echo esc_url( $base . 'espiritualidad-practica/rituales/' . $m['slug'] . '/' ); ?>">
						<?php echo Luna_Moon::svg( $m['frac'], 28, '' ); // phpcs:ignore WordPress.Security.EscapeOutput ?>
						<span>Hoy: <strong><?php echo esc_html( $m['name'] ); ?></strong> · <?php echo (int) $lit; ?>&nbsp;% iluminada</span>
					</a>
				</div>
				<div class="lb-hero-art">
					<?php echo self::orbit_svg(); // phpcs:ignore WordPress.Security.EscapeOutput ?>
					<div class="lb-hero-moon"><?php echo Luna_Moon::svg( $m['frac'], 200, 'La luna de hoy: ' . $m['name'] ); // phpcs:ignore WordPress.Security.EscapeOutput ?></div>
					<a class="lb-hero-card" href="<?php echo esc_url( $base . 'espiritualidad/carta-del-dia/' ); ?>" aria-label="Saca tu carta del día">
						<img src="<?php echo esc_url( $card ); ?>" alt="" width="150" height="260" loading="eager">
					</a>
				</div>
			</div>
		</section>
		<?php
		return ob_get_clean();
	}

	/** Small line icons, 48 px, gold stroke. */
	private static function icon( $name ) {
		$paths = array(
			'tarot'    => '<rect x="13" y="7" width="22" height="34" rx="3"/><rect x="8" y="11" width="22" height="34" rx="3" transform="rotate(-10 19 28)" opacity=".5"/><path d="M24 17l2 5 5 .5-4 3.5 1.2 5-4.2-2.6-4.2 2.6 1.2-5-4-3.5 5-.5z"/>',
			'sol'      => '<circle cx="24" cy="24" r="8"/><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11.3 11.3l3.5 3.5M33.2 33.2l3.5 3.5M11.3 36.7l3.5-3.5M33.2 14.8l3.5-3.5"/>',
			'luna'     => '<path d="M31 9a15 15 0 1 0 8 26 12 12 0 1 1-8-26z"/><path d="M36 12l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z"/>',
			'zodiaco'  => '<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="10"/><path d="M24 7v7M24 34v7M7 24h7M34 24h7M12 12l5 5M31 31l5 5M12 36l5-5M31 17l5-5"/>',
			'estrella' => '<path d="M24 6l3.6 9.6L37 16l-7.4 6.2L32 32l-8-5.4L16 32l2.4-9.8L11 16l9.4-.4z"/><path d="M10 36l2 4M38 36l-2 4M24 38v4"/>',
			'libro'    => '<path d="M24 14c-5-3-11-4-16-3v24c5-1 11 0 16 3 5-3 11-4 16-3V11c-5-1-11 0-16 3z"/><path d="M24 14v24"/>',
			'loto'     => '<path d="M24 38c-6-4-9-9-9-15 4 1 7 4 9 8 2-4 5-7 9-8 0 6-3 11-9 15z"/><path d="M24 31c-2-5-2-11 0-17 2 6 2 12 0 17z"/><path d="M15 26c-4-1-7 0-9 2 3 4 9 7 18 10M33 26c4-1 7 0 9 2-3 4-9 7-18 10"/>',
			'hoja'     => '<path d="M12 36C12 18 22 10 38 10c0 16-8 26-26 26z"/><path d="M12 36L28 20"/>',
		);
		return '<svg class="lb-icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' . $paths[ $name ] . '</svg>';
	}

	public static function caminos() {
		self::assets();
		$b     = home_url( '/' );
		$items = array(
			array( 'tarot', 'Lumia Tarot', 'Lecturas de tres cartas y el significado de los 78 arcanos, al derecho y del revés.', $b . 'espiritualidad/' ),
			array( 'sol', 'Carta del día', 'Una carta cada mañana con una idea sencilla para tu día. Gratis y sin registro.', $b . 'espiritualidad/carta-del-dia/' ),
			array( 'luna', 'Rituales', 'Luna nueva, luna llena, limpiezas, la Rueda del Año y las fechas especiales, paso a paso.', $b . 'espiritualidad-practica/rituales/' ),
			array( 'estrella', 'Horóscopo', 'Tu signo cada semana, con ideas para el amor, el trabajo y el bienestar.', $b . 'espiritualidad-practica/horoscopo/' ),
			array( 'zodiaco', 'Astrología', 'Tu carta natal gratis, explicada con palabras claras: Sol, Luna, ascendente y planetas.', $b . 'espiritualidad-practica/astrologia/' ),
			array( 'hoja', 'Desarrollo personal', 'Prácticas cortas de escritura, respiración y gratitud para bajar el ritmo.', $b . 'espiritualidad-practica/desarrollo-personal/' ),
			array( 'loto', 'Meditación', 'Un temporizador con campana y ocho meditaciones guiadas: para empezar, dormir, calmarte y más.', $b . 'espiritualidad-practica/meditacion/' ),
			array( 'libro', 'Guías imprimibles', 'Cuadernos y guías en PDF para rituales, tarot, sueños y bienestar. Descarga inmediata.', $b . 'categoria-producto/tarot-y-espiritualidad/' ),
		);
		ob_start();
		?>
		<div class="lb-paths alignwide">
			<?php foreach ( $items as $it ) : $tag = $it[3] ? 'a' : 'div'; ?>
			<<?php echo $tag; // phpcs:ignore ?> class="lb-path<?php echo $it[3] ? '' : ' is-soon'; ?>"<?php echo $it[3] ? ' href="' . esc_url( $it[3] ) . '"' : ''; ?>>
				<span class="lb-path-arch"><span class="lp-stars" aria-hidden="true"></span><?php echo self::icon( $it[0] ); // phpcs:ignore ?></span>
				<span class="lb-path-body">
					<span class="lb-path-title"><?php echo esc_html( $it[1] ); ?><?php if ( ! $it[3] ) : ?> <span class="lb-soon">Pronto</span><?php endif; ?></span>
					<span class="lb-path-text"><?php echo esc_html( $it[2] ); ?></span>
					<?php if ( $it[3] ) : ?><span class="lb-path-go">Entrar <span aria-hidden="true">→</span></span><?php endif; ?>
				</span>
			</<?php echo $tag; // phpcs:ignore ?>>
			<?php endforeach; ?>
		</div>
		<?php
		return ob_get_clean();
	}
}
