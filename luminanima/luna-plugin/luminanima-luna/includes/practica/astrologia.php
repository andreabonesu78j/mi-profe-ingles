<?php
defined( 'ABSPATH' ) || exit;

require_once LUNA_DIR . 'includes/practica/astro-signos.php';

/** Astrology section: /espiritualidad-practica/astrologia/, the natal chart calculator and the twelve signs. */

function luna_astro_paths() {
	return array_merge( array( 'astrologia', 'astrologia/carta-natal' ), array_map( function ( $s ) { return 'astrologia/' . $s; }, array_keys( luna_astro_signs() ) ) );
}

function luna_astro_faq() {
	return array(
		array( '¿Qué es la carta natal?', 'Es un mapa del cielo en el momento y el lugar exactos en que naciste: dónde estaban el Sol, la Luna y los planetas, y qué signo salía por el horizonte (el ascendente). En astrología se usa como un lenguaje simbólico para reflexionar sobre tu forma de ser.' ),
		array( '¿Por qué necesito la hora de nacimiento?', 'El ascendente cambia de signo cada dos horas aproximadamente, y la Luna avanza unos 13 grados al día. Sin la hora podemos calcular el Sol y los planetas, pero el ascendente no, y la Luna puede estar en el signo anterior o el siguiente si naciste el día en que cambió.' ),
		array( '¿Dónde encuentro mi hora de nacimiento?', 'En España, en el certificado literal de nacimiento del Registro Civil; en México y otros países, en el acta de nacimiento o el certificado del hospital. También puedes preguntar a tu familia.' ),
		array( '¿Guardáis mis datos?', 'No. El cálculo se hace en tu propio navegador y no enviamos tu fecha ni tu hora a ningún sitio. Para encontrar tu ciudad usamos el buscador gratuito de Open-Meteo, que solo recibe el nombre que escribes.' ),
		array( '¿Qué zodiaco usáis?', 'El zodiaco tropical, el habitual en la astrología occidental, con las posiciones geocéntricas del Sol, la Luna y los planetas calculadas con precisión astronómica.' ),
		array( '¿La astrología predice el futuro?', 'Para nosotros, no. La usamos como una herramienta de autoconocimiento y reflexión, igual que el tarot. Las decisiones importantes de salud, dinero o amor merecen información y, si hace falta, ayuda profesional.' ),
	);
}

function luna_astro_route( $path ) {
	$signs = luna_astro_signs();
	$home  = Luna_Practica::url( 'astrologia' );
	$crumb = array( 'Astrología', $home );
	if ( '' === $path ) {
		return array(
			'title'       => 'Astrología: carta natal gratis y los 12 signos del zodiaco',
			'description' => 'Calcula gratis tu carta natal con Sol, Luna, ascendente y planetas, y descubre los 12 signos del zodiaco: fechas, elemento, personalidad, amor y trabajo.',
			'canonical'   => $home,
			'crumbs'      => Luna_Practica::crumbs( array( $crumb ) ),
			'schema'      => array( Luna_Practica::faq_schema( luna_astro_faq() ) ),
			'render'      => 'luna_astro_render_index',
		);
	}
	if ( 'carta-natal' === $path ) {
		$u = Luna_Practica::url( 'astrologia/carta-natal' );
		return array(
			'title'       => 'Carta natal gratis: calcula tu Sol, Luna y ascendente',
			'description' => 'Calcula gratis tu carta astral con fecha, hora y lugar de nacimiento: Sol, Luna, ascendente, Mercurio, Venus, Marte, Júpiter y Saturno, explicados con palabras claras.',
			'canonical'   => $u,
			'crumbs'      => Luna_Practica::crumbs( array( $crumb, array( 'Carta natal', $u ) ) ),
			'schema'      => array(
				array( '@type' => 'WebApplication', 'name' => 'Calculadora de carta natal de Luminanima', 'url' => $u, 'applicationCategory' => 'LifestyleApplication', 'operatingSystem' => 'Web', 'inLanguage' => 'es', 'offers' => array( '@type' => 'Offer', 'price' => '0', 'priceCurrency' => 'EUR' ) ),
				Luna_Practica::faq_schema( luna_astro_faq() ),
			),
			'render'      => 'luna_astro_render_calc',
		);
	}
	if ( ! isset( $signs[ $path ] ) ) {
		return null;
	}
	$s = $signs[ $path ];
	$u = Luna_Practica::url( 'astrologia/' . $path );
	return array(
		'title'       => $s['name'] . ': fechas, personalidad, amor y trabajo del signo',
		'description' => $s['name'] . ' (' . $s['dates'] . '), signo de ' . strtolower( $s['element'] ) . ': personalidad, amor, trabajo, ' . $s['name'] . ' como Luna y como ascendente, y su reto.',
		'canonical'   => $u,
		'crumbs'      => Luna_Practica::crumbs( array( $crumb, array( $s['name'], $u ) ) ),
		'schema'      => array( array( '@type' => 'Article', 'headline' => $s['name'] . ': el signo del zodiaco', 'inLanguage' => 'es', 'url' => $u, 'author' => array( '@type' => 'Organization', 'name' => 'Luminanima' ) ) ),
		'render'      => 'luna_astro_render_sign',
		'slug'        => $path,
	);
}

function luna_astro_glyph( $g ) {
	return '<span class="la-glyph" aria-hidden="true">' . esc_html( $g ) . "\u{FE0E}</span>";
}

function luna_astro_signs_grid( $current = '', $section = 'astrologia' ) {
	$base = Luna_Practica::url( $section );
	$out  = '<div class="la-signs">';
	foreach ( luna_astro_signs() as $slug => $s ) {
		if ( $slug === $current ) {
			continue;
		}
		$out .= '<a class="la-sign la-el-' . esc_attr( sanitize_title( $s['element'] ) ) . '" href="' . esc_url( $base . $slug . '/' ) . '">' . luna_astro_glyph( $s['glyph'] )
			. '<strong>' . esc_html( $s['name'] ) . '</strong><span>' . esc_html( $s['dates'] ) . '</span></a>';
	}
	return $out . '</div>';
}

function luna_astro_render_index( $page ) {
	$calc = Luna_Practica::url( 'astrologia/carta-natal' );
	ob_start();
	?>
	<header class="lp-hero lp-hero--ritual">
		<div>
			<p class="lp-kicker">Espiritualidad práctica · Astrología</p>
			<h1>Astrología con palabras claras</h1>
			<p class="lp-lead">Calcula tu carta natal gratis y descubre qué dicen de ti el Sol, la Luna y el ascendente. O empieza por tu signo: fechas, elemento, personalidad, amor y trabajo.</p>
			<p><a class="lp-btn" href="<?php echo esc_url( $calc ); ?>">Calcular mi carta natal</a></p>
		</div>
		<div class="lp-moon-today lp-datebox la-hero-wheel">
			<span class="lp-stars" aria-hidden="true"></span>
			<?php echo luna_astro_mini_wheel(); // phpcs:ignore WordPress.Security.EscapeOutput ?>
		</div>
	</header>
	<section class="lp-section">
		<h2>Los 12 signos del zodiaco</h2>
		<p class="lp-muted">Elige tu signo solar (el de tu fecha de nacimiento) o el de tu Luna y tu ascendente.</p>
		<?php echo luna_astro_signs_grid(); // phpcs:ignore WordPress.Security.EscapeOutput ?>
	</section>
	<section class="lp-section lp-band">
		<h2>Los tres pilares de tu carta</h2>
		<div class="lp-steps3">
			<div><span>☉&#xFE0E;</span><h3>El Sol</h3><p>Tu esencia y tu forma de brillar. Es el signo que todo el mundo conoce: depende del día en que naciste.</p></div>
			<div><span>☽&#xFE0E;</span><h3>La Luna</h3><p>Tu mundo emocional y lo que necesitas para sentirte en calma. Cambia de signo cada dos días y medio.</p></div>
			<div><span>↑</span><h3>El ascendente</h3><p>Cómo te ven al conocerte y cómo empiezas las cosas. Cambia cada dos horas: necesitas tu hora de nacimiento.</p></div>
		</div>
	</section>
	<section class="lp-section">
		<h2>Los cuatro elementos</h2>
		<div class="la-elements">
			<div class="la-el-fuego"><h3>Fuego</h3><p>Aries, Leo, Sagitario. Entusiasmo, valor, acción.</p></div>
			<div class="la-el-tierra"><h3>Tierra</h3><p>Tauro, Virgo, Capricornio. Constancia, sentido práctico, calma.</p></div>
			<div class="la-el-aire"><h3>Aire</h3><p>Géminis, Libra, Acuario. Ideas, comunicación, relaciones.</p></div>
			<div class="la-el-agua"><h3>Agua</h3><p>Cáncer, Escorpio, Piscis. Emoción, intuición, sensibilidad.</p></div>
		</div>
	</section>
	<?php
	echo luna_pr_faq_html( luna_astro_faq() ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo Luna_Shop::promo( 'astropack' ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo Luna_Shop::promo( 'numero' ); // phpcs:ignore WordPress.Security.EscapeOutput
	return ob_get_clean();
}

/** A small static zodiac wheel for the hero. */
function luna_astro_mini_wheel() {
	$s   = array_values( luna_astro_signs() );
	$svg = '<svg class="la-mini" viewBox="-110 -110 220 220" aria-hidden="true"><circle r="104" class="la-w-out"/><circle r="74" class="la-w-in"/><circle r="40" class="la-w-core"/>';
	foreach ( $s as $i => $x ) {
		$a    = deg2rad( 180 - ( $i * 30 ) - 15 );
		$b    = deg2rad( 180 - ( $i * 30 ) );
		$svg .= '<line x1="' . round( 74 * cos( $b ), 2 ) . '" y1="' . round( -74 * sin( $b ), 2 ) . '" x2="' . round( 104 * cos( $b ), 2 ) . '" y2="' . round( -104 * sin( $b ), 2 ) . '"/>';
		$svg .= '<text x="' . round( 89 * cos( $a ), 2 ) . '" y="' . round( -89 * sin( $a ), 2 ) . '">' . $x['glyph'] . "\u{FE0E}</text>";
	}
	return $svg . '<text class="la-w-sun" y="2">☉' . "\u{FE0E}</text></svg>";
}

function luna_astro_render_calc( $page ) {
	$data = array(
		'signs'  => array_values( array_map( function ( $k, $s ) { return array( 'slug' => $k ) + $s; }, array_keys( luna_astro_signs() ), luna_astro_signs() ) ),
		'bodies' => luna_astro_bodies(),
		'base'   => Luna_Practica::url( 'astrologia' ),
	);
	ob_start();
	?>
	<header class="lp-hero lp-hero--ritual">
		<div>
			<p class="lp-kicker">Astrología · Calculadora gratuita</p>
			<h1>Tu carta natal, explicada</h1>
			<p class="lp-lead">Escribe tu fecha, hora y lugar de nacimiento. Calcularemos dónde estaban el Sol, la Luna y los planetas, y tu ascendente, y te lo contaremos con palabras claras.</p>
			<p class="lp-muted">Gratis y sin registro. El cálculo se hace en tu navegador: no guardamos tus datos.</p>
		</div>
		<div class="lp-moon-today lp-datebox la-hero-wheel">
			<span class="lp-stars" aria-hidden="true"></span>
			<?php echo luna_astro_mini_wheel(); // phpcs:ignore WordPress.Security.EscapeOutput ?>
		</div>
	</header>

	<section class="lp-section la-form-wrap" data-astro>
		<span class="lp-stars" aria-hidden="true"></span>
		<form class="la-form" data-astro-form novalidate>
			<div class="la-row">
				<label>Nombre (opcional)<input type="text" name="name" maxlength="40" autocomplete="off" placeholder="Para el título de tu carta"></label>
			</div>
			<div class="la-row la-row--3">
				<label>Día<input type="number" name="d" min="1" max="31" inputmode="numeric" required placeholder="15"></label>
				<label>Mes<select name="m" required>
					<?php foreach ( array( 'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre' ) as $i => $mn ) : ?>
					<option value="<?php echo (int) ( $i + 1 ); ?>"><?php echo esc_html( $mn ); ?></option>
					<?php endforeach; ?>
				</select></label>
				<label>Año<input type="number" name="y" min="1900" max="2100" inputmode="numeric" required placeholder="1990"></label>
			</div>
			<div class="la-row la-row--2">
				<label>Hora de nacimiento<input type="time" name="t" value="12:00"></label>
				<label class="la-check"><input type="checkbox" name="notime"> No sé la hora</label>
			</div>
			<div class="la-row la-city">
				<label>Ciudad de nacimiento<input type="text" name="city" autocomplete="off" placeholder="Escribe y elige, p. ej. Sevilla" aria-autocomplete="list" aria-controls="la-cities" required></label>
				<ul class="la-cities" id="la-cities" role="listbox" hidden></ul>
				<p class="la-place lp-muted" data-astro-place></p>
			</div>
			<details class="la-manual">
				<summary>¿No encuentras tu ciudad? Introduce los datos a mano</summary>
				<div class="la-row la-row--3">
					<label>Latitud<input type="number" name="lat" step="0.01" min="-90" max="90" placeholder="40.42"></label>
					<label>Longitud<input type="number" name="lon" step="0.01" min="-180" max="180" placeholder="-3.70"></label>
					<label>Diferencia con UTC (horas)<input type="number" name="utc" step="0.25" min="-14" max="14" placeholder="1"></label>
				</div>
				<p class="lp-muted">Latitud norte y longitud este en positivo; sur y oeste en negativo. Incluye el horario de verano si se aplicaba ese día.</p>
			</details>
			<p class="la-error" data-astro-error role="alert" hidden></p>
			<button type="submit" class="lp-btn">Calcular mi carta</button>
		</form>
	</section>

	<div class="la-result" data-astro-result hidden tabindex="-1"></div>

	<script type="application/json" id="luna-astro-data"><?php echo wp_json_encode( $data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG ); ?></script>

	<section class="lp-section lp-band">
		<h2>Cómo leer tu carta</h2>
		<div class="lp-steps3">
			<div><span>1</span><h3>Empieza por los tres pilares</h3><p>Sol, Luna y ascendente dicen mucho de ti. Lee los tres y fíjate en qué se parecen y en qué se contradicen.</p></div>
			<div><span>2</span><h3>Mira los elementos</h3><p>Si tienes mucho fuego, mucha agua o casi nada de tierra, eso también habla de tu forma de ser.</p></div>
			<div><span>3</span><h3>Quédate con lo que resuena</h3><p>La carta es un espejo para reflexionar, no una sentencia. Toma lo que te sirva.</p></div>
		</div>
	</section>
	<?php
	echo luna_pr_faq_html( luna_astro_faq() ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo '<section class="lp-section"><h2>Los 12 signos</h2>' . luna_astro_signs_grid() . '</section>'; // phpcs:ignore WordPress.Security.EscapeOutput
	echo Luna_Shop::promo( 'cartanatal' ); // phpcs:ignore WordPress.Security.EscapeOutput
	return ob_get_clean();
}

function luna_astro_render_sign( $page ) {
	$signs = luna_astro_signs();
	$s     = $signs[ $page['slug'] ];
	$calc  = Luna_Practica::url( 'astrologia/carta-natal' );
	$same  = array();
	foreach ( $signs as $k => $o ) {
		if ( $o['element'] === $s['element'] && $k !== $page['slug'] ) {
			$same[] = $o['name'];
		}
	}
	ob_start();
	?>
	<header class="lp-hero lp-hero--ritual">
		<div>
			<p class="lp-kicker">Astrología · Signo de <?php echo esc_html( strtolower( $s['element'] ) ); ?></p>
			<h1><?php echo esc_html( $s['name'] ); ?></h1>
			<p class="lp-lead"><?php echo esc_html( $s['sol'] ); ?></p>
			<p class="la-keys"><?php foreach ( $s['keys'] as $k ) : ?><span class="lp-tag"><?php echo esc_html( $k ); ?></span><?php endforeach; ?></p>
		</div>
		<div class="lp-moon-today lp-datebox la-sign-box la-el-<?php echo esc_attr( sanitize_title( $s['element'] ) ); ?>">
			<span class="lp-stars" aria-hidden="true"></span>
			<?php echo luna_astro_glyph( $s['glyph'] ); // phpcs:ignore WordPress.Security.EscapeOutput ?>
			<div>
				<p class="lp-kicker">Fechas</p>
				<p class="lp-moon-name"><?php echo esc_html( $s['dates'] ); ?></p>
			</div>
		</div>
	</header>
	<dl class="lp-facts">
		<div><dt>Elemento</dt><dd><?php echo esc_html( $s['element'] ); ?></dd></div>
		<div><dt>Modalidad</dt><dd><?php echo esc_html( $s['mode'] ); ?></dd></div>
		<div><dt>Regente</dt><dd><?php echo esc_html( $s['ruler'] ); ?></dd></div>
		<div><dt>Mismo elemento</dt><dd><?php echo esc_html( implode( ' y ', $same ) ); ?></dd></div>
	</dl>
	<div class="lp-two">
		<section class="lp-section"><h2><?php echo esc_html( $s['name'] ); ?> en el amor</h2><p><?php echo esc_html( $s['amor'] ); ?></p></section>
		<section class="lp-section"><h2><?php echo esc_html( $s['name'] ); ?> en el trabajo</h2><p><?php echo esc_html( $s['trabajo'] ); ?></p></section>
	</div>
	<div class="lp-two">
		<section class="lp-section"><h2>Luna en <?php echo esc_html( $s['name'] ); ?></h2><p><?php echo esc_html( $s['luna'] ); ?></p></section>
		<section class="lp-section"><h2>Ascendente <?php echo esc_html( $s['name'] ); ?></h2><p><?php echo esc_html( $s['asc'] ); ?></p></section>
	</div>
	<section class="lp-section lp-box">
		<span class="lp-stars" aria-hidden="true"></span>
		<h2>El reto de <?php echo esc_html( $s['name'] ); ?></h2>
		<p><?php echo esc_html( $s['reto'] ); ?></p>
		<h3>Los planetas en <?php echo esc_html( $s['name'] ); ?></h3>
		<ul class="lp-prompts">
			<li><strong>Mercurio:</strong> <?php echo esc_html( $s['mercurio'] ); ?></li>
			<li><strong>Venus:</strong> <?php echo esc_html( $s['venus'] ); ?></li>
			<li><strong>Marte:</strong> <?php echo esc_html( $s['marte'] ); ?></li>
		</ul>
	</section>
	<section class="lp-section la-cta">
		<h2>Tu carta es más que tu signo</h2>
		<p>Tu Luna y tu ascendente pueden estar en signos muy distintos. Calcúlalos gratis con tu hora y lugar de nacimiento.</p>
		<p><a class="lp-btn" href="<?php echo esc_url( $calc ); ?>">Calcular mi carta natal</a></p>
	</section>
	<section class="lp-section"><h2>Los otros signos</h2><?php echo luna_astro_signs_grid( $page['slug'] ); // phpcs:ignore WordPress.Security.EscapeOutput ?></section>
	<p class="lp-note">La astrología es, para nosotros, un lenguaje simbólico para conocerte y reflexionar, no una forma de predecir el futuro.</p>
	<?php
	echo Luna_Shop::promo( 'signos' ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo Luna_Shop::promo( 'compat' ); // phpcs:ignore WordPress.Security.EscapeOutput
	return ob_get_clean();
}
