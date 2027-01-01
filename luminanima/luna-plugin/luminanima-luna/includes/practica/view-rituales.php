<?php
defined( 'ABSPATH' ) || exit;

/* ---------- small helpers shared by the Espiritualidad práctica sections ---------- */

/**
 * A date (and time) in the site's time zone; the browser rewrites it in the visitor's own zone.
 * $mode: 'date' (14 de enero), 'datetime' (miércoles 14 de enero, 21:30), 'short' (14 ene · 21:30).
 */
function luna_pr_time( $ts, $mode = 'datetime' ) {
	$formats = array(
		'date'     => 'j \d\e F',
		'datetime' => 'l j \d\e F, H:i',
		'short'    => 'j M · H:i',
		'weekday'  => 'l j \\d\\e F',
	);
	return '<time datetime="' . esc_attr( gmdate( 'c', $ts ) ) . '" data-ts="' . (int) $ts . '" data-mode="' . esc_attr( $mode ) . '">'
		. esc_html( wp_date( $formats[ $mode ], $ts ) ) . '</time>';
}

function luna_pr_crumbs_html( $crumbs ) {
	$out  = '<nav class="lp-crumbs" aria-label="Migas de pan"><ol>';
	$last = count( $crumbs ) - 1;
	foreach ( $crumbs as $i => $c ) {
		$out .= $i === $last
			? '<li aria-current="page">' . esc_html( $c[0] ) . '</li>'
			: '<li><a href="' . esc_url( $c[1] ) . '">' . esc_html( $c[0] ) . '</a></li>';
	}
	return $out . '</ol></nav>';
}

function luna_pr_faq_html( $faq, $title = 'Preguntas frecuentes' ) {
	$out = '<section class="lp-section lp-faq"><h2>' . esc_html( $title ) . '</h2>';
	foreach ( $faq as $f ) {
		$out .= '<details><summary>' . esc_html( $f[0] ) . '</summary><p>' . esc_html( $f[1] ) . '</p></details>';
	}
	return $out . '</section>';
}

function luna_pr_tarot_cta() {
	$app = home_url( '/' . LUNA_BASE . '/' );
	return '<section class="lp-cta"><span class="lp-stars" aria-hidden="true"></span><div><h2>Acompaña tu ritual con una carta</h2>'
		. '<p>Saca tu carta del día gratis con Lumia Tarot y úsala como punto de partida para tu intención.</p></div>'
		. '<p class="lp-buttons"><a class="lp-btn" href="' . esc_url( $app . 'carta-del-dia/' ) . '">Saca tu carta del día</a>'
		. '<a class="lp-btn lp-btn--ghost" href="' . esc_url( $app . 'preguntar/' ) . '">Pregúntale a Lumia Tarot</a></p></section>';
}

/* ---------- Rituales ---------- */

/** Card icon: the moon of its phase, or the ritual's own glyph. */
function luna_rituales_icon( $r, $size ) {
	if ( null !== $r['phase'] ) {
		return Luna_Moon::svg( $r['phase'] / 4, $size, $r['name'] );
	}
	return '<span class="lp-card-icon" aria-hidden="true">' . esc_html( isset( $r['icon'] ) ? $r['icon'] : '✦' ) . '</span>';
}

function luna_rituales_paths() {
	$y     = (int) wp_date( 'Y' );
	$paths = array( 'rituales', 'rituales/calendario-lunar' );
	foreach ( array_keys( luna_rituales() ) as $slug ) {
		$paths[] = 'rituales/' . $slug;
	}
	$paths[] = 'rituales/calendario-lunar/' . ( $y + 1 );
	return $paths;
}

function luna_rituales_route( $path ) {
	$rituals = luna_rituales();
	$home    = Luna_Practica::url( 'rituales' );
	$crumb   = array( 'Rituales', $home );
	if ( '' === $path ) {
		return array(
			'title'       => 'Rituales de luna nueva, luna llena e intención',
			'description' => 'Rituales sencillos para cada fase de la luna, con materiales que ya tienes en casa. Mira en qué fase está la luna hoy y cuándo es la próxima luna llena y luna nueva.',
			'canonical'   => $home,
			'crumbs'      => Luna_Practica::crumbs( array( $crumb ) ),
			'schema'      => array( Luna_Practica::faq_schema( luna_rituales_faq() ) ),
			'render'      => 'luna_rituales_render_index',
		);
	}
	if ( isset( $rituals[ $path ] ) ) {
		$r = $rituals[ $path ];
		$u = Luna_Practica::url( 'rituales/' . $path );
		return array(
			'title'       => $r['seo'],
			'description' => $r['desc'],
			'canonical'   => $u,
			'crumbs'      => Luna_Practica::crumbs( array( $crumb, array( $r['name'], $u ) ) ),
			'schema'      => array_merge(
				array(
					array(
						'@type'       => 'Article',
						'headline'    => $r['title'],
						'description' => $r['desc'],
						'inLanguage'  => 'es',
						'url'         => $u,
						'publisher'   => array( '@type' => 'Organization', 'name' => 'Luminanima', 'url' => home_url( '/' ) ),
					),
				),
				empty( $r['faq'] ) ? array() : array( Luna_Practica::faq_schema( $r['faq'] ) )
			),
			'render'      => 'luna_rituales_render_ritual',
			'slug'        => $path,
		);
	}
	if ( preg_match( '#^calendario-lunar(?:/(\d{4}))?$#', $path, $m ) ) {
		$now  = (int) wp_date( 'Y' );
		$year = isset( $m[1] ) ? (int) $m[1] : $now;
		if ( $year < $now - 1 || $year > $now + 5 ) {
			return null;
		}
		$u = Luna_Practica::url( 'rituales/calendario-lunar' . ( isset( $m[1] ) ? '/' . $year : '' ) );
		return array(
			'title'       => 'Calendario lunar ' . $year . ': fases de la luna, luna llena y luna nueva',
			'description' => 'Calendario lunar ' . $year . ' con todas las fases de la luna mes a mes: fechas y horas de luna nueva, cuarto creciente, luna llena y cuarto menguante.',
			'canonical'   => $u,
			'crumbs'      => Luna_Practica::crumbs( array( $crumb, array( 'Calendario lunar ' . $year, $u ) ) ),
			'render'      => 'luna_rituales_render_calendar',
			'year'        => $year,
		);
	}
	return null;
}

function luna_rituales_render_index( $page ) {
	$now      = time();
	$moon     = Luna_Moon::now( $now );
	$rituals  = luna_rituales();
	$upcoming = Luna_Moon::upcoming( $now, 4 );
	$base     = Luna_Practica::url( 'rituales' );
	ob_start();
	?>
	<header class="lp-hero">
		<div>
			<p class="lp-kicker">Espiritualidad práctica · Rituales</p>
			<h1>Rituales de luna</h1>
			<p class="lp-lead">Rituales sencillos para cada fase de la luna y para las fechas especiales del año, con cosas que ya tienes en casa: papel, una vela, un vaso de agua. Son momentos para parar, mirar tu vida con calma y elegir hacia dónde quieres ir.</p>
		</div>
		<div class="lp-moon-today" aria-live="polite">
			<span class="lp-stars" aria-hidden="true"></span>
			<?php echo Luna_Moon::svg( $moon['frac'], 132, $moon['name'] ); // phpcs:ignore WordPress.Security.EscapeOutput ?>
			<div>
				<p class="lp-kicker">La luna hoy</p>
				<p class="lp-moon-name"><?php echo esc_html( $moon['name'] ); ?></p>
				<p class="lp-muted">Iluminada al <?php echo (int) round( $moon['lit'] * 100 ); ?> % · <?php echo esc_html( $moon['waxing'] ? 'creciendo' : 'menguando' ); ?></p>
				<p><a href="<?php echo esc_url( $base . $moon['slug'] . '/' ); ?>">Ritual para esta fase →</a></p>
			</div>
		</div>
	</header>

	<section class="lp-section lp-cycle" data-cycle data-age="<?php echo esc_attr( round( $moon['age'], 2 ) ); ?>" data-base="<?php echo esc_url( $base ); ?>">
		<div class="lp-cycle-sky" aria-hidden="true">
			<span class="lp-stars"></span>
			<div class="lp-cycle-moon"><?php echo Luna_Moon::svg( $moon['frac'], 180, $moon['name'] ); // phpcs:ignore WordPress.Security.EscapeOutput ?></div>
		</div>
		<div class="lp-cycle-text">
			<h2>El ciclo de la luna</h2>
			<p>La luna tarda unos 29 días y medio en pasar de luna nueva a luna llena y volver a empezar. Cada fase invita a algo distinto: sembrar, actuar, agradecer, ordenar.</p>
			<div class="lp-cycle-controls" hidden>
				<label for="lp-cycle-range">Desliza para recorrer el ciclo</label>
				<input id="lp-cycle-range" type="range" min="0" max="29.5" step="0.1" value="<?php echo esc_attr( round( $moon['age'], 1 ) ); ?>">
			</div>
			<p class="lp-cycle-name"><strong data-cycle-name><?php echo esc_html( $moon['name'] ); ?></strong> · <span data-cycle-day>día <?php echo (int) floor( $moon['age'] ) + 1; ?> del ciclo</span></p>
			<p data-cycle-hint class="lp-muted"></p>
			<p class="lp-cycle-actions"><a class="lp-link" data-cycle-link href="<?php echo esc_url( $base . $moon['slug'] . '/' ); ?>">Ver el ritual de esta fase →</a>
			<button type="button" class="lp-chip" data-cycle-today hidden>Volver a hoy</button></p>
		</div>
	</section>

	<section class="lp-section">
		<h2>Próximas fases de la luna</h2>
		<ul class="lp-phases">
			<?php foreach ( $upcoming as $p ) : $slug = Luna_Moon::SLUGS[ $p['phase'] ]; ?>
			<li>
				<a href="<?php echo esc_url( $base . $slug . '/' ); ?>">
					<?php echo Luna_Moon::svg( $p['phase'] / 4, 48, Luna_Moon::NAMES[ $p['phase'] ] ); // phpcs:ignore WordPress.Security.EscapeOutput ?>
					<span><strong><?php echo esc_html( Luna_Moon::NAMES[ $p['phase'] ] ); ?></strong><?php echo luna_pr_time( $p['ts'], 'datetime' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></span>
				</a>
			</li>
			<?php endforeach; ?>
		</ul>
		<p class="lp-muted lp-tz" data-tz-note>Horas de España peninsular.</p>
		<p><a class="lp-link" href="<?php echo esc_url( $base . 'calendario-lunar/' ); ?>">Ver el calendario lunar completo de <?php echo esc_html( wp_date( 'Y' ) ); ?> →</a></p>
	</section>

	<?php
	$groups = array(
		'ano'  => array( 'Rituales del año', 'Para las fechas especiales: el solsticio, el cambio de año y el inicio de cada mes.' ),
		'limpieza' => array( 'Limpiezas: tu casa y tú', 'Rituales sencillos y seguros para soltar lo que pesa, en tu hogar y en tu cuerpo.' ),
		'naturaleza' => array( 'La Rueda del Año y el folclore', 'Las fiestas de las estaciones, la noche de San Juan y el mundo de las hadas, contados como folclore y vividos con los pies en la tierra.' ),
		'luna' => array( 'Rituales de la luna', 'Uno para cada fase del ciclo, y uno de intención para cualquier día.' ),
	);
	foreach ( $groups as $gkey => $g ) :
		$list = array_filter(
			$rituals,
			function ( $r ) use ( $gkey ) {
				return ( isset( $r['group'] ) ? $r['group'] : 'luna' ) === $gkey;
			}
		);
		if ( ! $list ) {
			continue;
		}
		?>
	<section class="lp-section" id="<?php echo esc_attr( 'rituales-' . $gkey ); ?>">
		<h2><?php echo esc_html( $g[0] ); ?></h2>
		<p class="lp-muted"><?php echo esc_html( $g[1] ); ?></p>
		<div class="lp-grid">
			<?php foreach ( $list as $slug => $r ) : ?>
			<a class="lp-card" href="<?php echo esc_url( $base . $slug . '/' ); ?>">
				<?php echo luna_rituales_icon( $r, 56 ); // phpcs:ignore WordPress.Security.EscapeOutput ?>
				<span class="lp-tag"><?php echo esc_html( $r['theme'] ); ?> · <?php echo esc_html( $r['duration'] ); ?></span>
				<h3><?php echo esc_html( $r['title'] ); ?></h3>
				<p><?php echo esc_html( $r['short'] ); ?></p>
			</a>
			<?php endforeach; ?>
		</div>
	</section>
	<?php endforeach; ?>

	<section class="lp-section lp-band">
		<h2>Cómo usar estos rituales</h2>
		<div class="lp-steps3">
			<div><span>1</span><h3>Mira la fase</h3><p>Arriba ves en qué fase está la luna hoy y cuándo llega la siguiente.</p></div>
			<div><span>2</span><h3>Elige un ritual</h3><p>Cada fase tiene uno. El ritual de intención sirve para cualquier día.</p></div>
			<div><span>3</span><h3>Hazlo a tu manera</h3><p>Los pasos son una guía. Cambia lo que quieras: el ritual es tuyo.</p></div>
		</div>
	</section>
	<?php
	echo luna_pr_faq_html( luna_rituales_faq() ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo Luna_Shop::promo( 'guia' ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo Luna_Shop::promo( 'biblioteca' ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo Luna_Shop::promo( 'runas' ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo luna_pr_tarot_cta(); // phpcs:ignore WordPress.Security.EscapeOutput
	return ob_get_clean();
}

function luna_rituales_render_ritual( $page ) {
	$rituals = luna_rituales();
	$r       = $rituals[ $page['slug'] ];
	$base    = Luna_Practica::url( 'rituales' );
	$next    = null;
	if ( null !== $r['phase'] ) {
		foreach ( Luna_Moon::upcoming( time() - 2 * DAY_IN_SECONDS, 6 ) as $p ) {
			if ( $p['phase'] === $r['phase'] ) {
				$next = $p['ts'];
				break;
			}
		}
	}
	ob_start();
	?>
	<header class="lp-hero lp-hero--ritual">
		<div>
			<p class="lp-kicker">Rituales · <?php echo esc_html( $r['theme'] ); ?></p>
			<h1><?php echo esc_html( $r['title'] ); ?></h1>
			<?php foreach ( $r['intro'] as $para ) : ?>
			<p class="lp-lead"><?php echo esc_html( $para ); ?></p>
			<?php endforeach; ?>
		</div>
		<?php if ( null !== $r['phase'] ) : ?>
		<div class="lp-moon-today">
			<span class="lp-stars" aria-hidden="true"></span>
			<?php echo Luna_Moon::svg( $r['phase'] / 4, 120, $r['name'] ); // phpcs:ignore WordPress.Security.EscapeOutput ?>
			<?php if ( $next ) : ?>
			<div>
				<p class="lp-kicker"><?php echo esc_html( $next < time() ? 'La última ' . strtolower( $r['name'] ) . ' fue' : 'Próxima ' . strtolower( $r['name'] ) ); ?></p>
				<p class="lp-moon-name"><?php echo luna_pr_time( $next, 'datetime' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></p>
				<p class="lp-muted" data-tz-note>Hora de España peninsular.</p>
			</div>
			<?php endif; ?>
		</div>
		<?php elseif ( ! empty( $r['datebox'] ) && function_exists( $r['datebox'] ) ) : $box = call_user_func( $r['datebox'] ); ?>
		<div class="lp-moon-today lp-datebox">
			<span class="lp-stars" aria-hidden="true"></span>
			<span class="lp-glyph" aria-hidden="true"><?php echo esc_html( $r['icon'] ); ?></span>
			<div>
				<p class="lp-kicker"><?php echo esc_html( $box['kicker'] ); ?></p>
				<p class="lp-moon-name"><?php echo luna_pr_time( $box['main'][0], $box['main'][1] ); // phpcs:ignore WordPress.Security.EscapeOutput ?></p>
				<?php if ( ! empty( $box['rows'] ) ) : ?>
				<ul class="lp-datebox-rows">
					<?php foreach ( $box['rows'] as $row ) : ?>
					<li><?php if ( $row[0] ) : ?><span><?php echo esc_html( $row[0] ); ?></span> <?php endif; ?><?php echo luna_pr_time( $row[1], $row[2] ); // phpcs:ignore WordPress.Security.EscapeOutput ?></li>
					<?php endforeach; ?>
				</ul>
				<?php endif; ?>
				<?php if ( 'datetime' === $box['main'][1] ) : ?><p class="lp-muted" data-tz-note>Hora de España peninsular.</p><?php endif; ?>
			</div>
		</div>
		<?php endif; ?>
	</header>

	<dl class="lp-facts">
		<div><dt>Duración</dt><dd><?php echo esc_html( $r['duration'] ); ?></dd></div>
		<div><dt>Cuándo</dt><dd><?php echo esc_html( $r['when'] ); ?></dd></div>
	</dl>

	<div class="lp-two">
		<section class="lp-section">
			<h2>Qué necesitas</h2>
			<ul class="lp-checks">
				<?php foreach ( $r['materials'] as $m ) : ?><li><?php echo esc_html( $m ); ?></li><?php endforeach; ?>
			</ul>
		</section>
		<section class="lp-section lp-box">
			<span class="lp-stars" aria-hidden="true"></span>
			<h2>Preguntas para tu cuaderno</h2>
			<ul class="lp-prompts">
				<?php foreach ( $r['prompts'] as $q ) : ?><li><?php echo esc_html( $q ); ?></li><?php endforeach; ?>
			</ul>
		</section>
	</div>

	<section class="lp-section" data-ritual-title="<?php echo esc_attr( $r['title'] ); ?>" data-candle="<?php echo esc_attr( preg_grep( '/vela/i', $r['materials'] ) ? '1' : '0' ); ?>">
		<div class="lp-steps-head">
			<h2>Paso a paso</h2>
			<button type="button" class="lp-btn lp-guided-open" hidden><span aria-hidden="true">🕯</span> Hacer el ritual conmigo</button>
		</div>
		<ol class="lp-steps">
			<?php foreach ( $r['steps'] as $s ) : ?>
			<li><h3><?php echo esc_html( $s[0] ); ?></h3><p><?php echo esc_html( $s[1] ); ?></p></li>
			<?php endforeach; ?>
		</ol>
		<?php if ( ! empty( $r['safety'] ) ) : ?>
		<p class="lp-note"><strong>Con cuidado:</strong> <?php echo esc_html( $r['safety'] ); ?></p>
		<?php elseif ( in_array( 'Una vela o una luz suave', $r['materials'], true ) ) : ?>
		<p class="lp-note"><strong>Con cuidado:</strong> nunca dejes una vela encendida sin vigilancia.</p>
		<?php endif; ?>
	</section>

	<?php if ( ! empty( $r['sections'] ) ) : foreach ( $r['sections'] as $sec ) : ?>
	<section class="lp-section lp-band">
		<h2><?php echo esc_html( $sec[0] ); ?></h2>
		<div class="lp-trads">
			<?php foreach ( $sec[1] as $it ) : ?>
			<div class="lp-trad"><h3><?php echo esc_html( $it[0] ); ?></h3><p><?php echo esc_html( $it[1] ); ?></p></div>
			<?php endforeach; ?>
		</div>
	</section>
	<?php endforeach; endif; ?>

	<?php if ( ! empty( $r['tips'] ) ) : ?>
	<section class="lp-section">
		<h2>Consejos</h2>
		<ul class="lp-tips">
			<?php foreach ( $r['tips'] as $t ) : ?><li><?php echo esc_html( $t ); ?></li><?php endforeach; ?>
		</ul>
	</section>
	<?php endif; ?>

	<?php if ( ! empty( $r['faq'] ) ) { echo luna_pr_faq_html( $r['faq'] ); } // phpcs:ignore WordPress.Security.EscapeOutput ?>
	<?php echo Luna_Shop::promo( isset( $r['promo_key'] ) ? $r['promo_key'] : ( isset( $r['promo'] ) ? $r['promo'] : 'guia' ) ); // phpcs:ignore WordPress.Security.EscapeOutput ?>
	<?php echo luna_pr_tarot_cta(); // phpcs:ignore WordPress.Security.EscapeOutput ?>

	<section class="lp-section">
		<h2>Otros rituales</h2>
		<div class="lp-grid lp-grid--small">
			<?php foreach ( $rituals as $slug => $o ) : if ( $slug === $page['slug'] ) { continue; } ?>
			<a class="lp-card" href="<?php echo esc_url( $base . $slug . '/' ); ?>">
				<span class="lp-tag"><?php echo esc_html( $o['theme'] ); ?></span>
				<h3><?php echo esc_html( $o['title'] ); ?></h3>
			</a>
			<?php endforeach; ?>
		</div>
		<p><a class="lp-link" href="<?php echo esc_url( $base . 'calendario-lunar/' ); ?>">Calendario lunar →</a></p>
	</section>
	<?php
	return ob_get_clean();
}

function luna_rituales_render_calendar( $page ) {
	$year   = $page['year'];
	$tz     = wp_timezone();
	$from   = ( new DateTimeImmutable( $year . '-01-01 00:00:00', $tz ) )->getTimestamp();
	$to     = ( new DateTimeImmutable( ( $year + 1 ) . '-01-01 00:00:00', $tz ) )->getTimestamp() - 1;
	$months = array();
	foreach ( Luna_Moon::phases_between( $from, $to ) as $p ) {
		$months[ (int) wp_date( 'n', $p['ts'] ) ][] = $p;
	}
	$names    = luna_full_moon_names();
	$base     = Luna_Practica::url( 'rituales' );
	$now_year = (int) wp_date( 'Y' );
	$month_es = array( 1 => 'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre' );
	$counts   = array( 0, 0, 0, 0 );
	foreach ( $months as $list ) {
		foreach ( $list as $p ) {
			$counts[ $p['phase'] ]++;
		}
	}
	ob_start();
	?>
	<header class="lp-hero lp-hero--plain">
		<div>
			<p class="lp-kicker">Rituales · Calendario</p>
			<h1>Calendario lunar <?php echo (int) $year; ?></h1>
			<p class="lp-lead">Todas las fases de la luna de <?php echo (int) $year; ?>, mes a mes: <?php echo (int) $counts[0]; ?> lunas nuevas y <?php echo (int) $counts[2]; ?> lunas llenas. Toca una fase para ver su ritual.</p>
			<p class="lp-muted" data-tz-note>Horas de España peninsular (hora oficial, con cambio de hora en verano).</p>
		</div>
	</header>
	<nav class="lp-years" aria-label="Otros años">
		<?php for ( $y = $now_year - 1; $y <= $now_year + 2; $y++ ) : ?>
			<?php if ( $y === $year ) : ?><span aria-current="page"><?php echo (int) $y; ?></span>
			<?php else : ?><a href="<?php echo esc_url( $base . 'calendario-lunar/' . ( $y === $now_year ? '' : $y . '/' ) ); ?>"><?php echo (int) $y; ?></a><?php endif; ?>
		<?php endfor; ?>
	</nav>
	<div class="lp-calendar">
		<?php foreach ( $month_es as $n => $mname ) : ?>
		<section class="lp-month">
			<h2><?php echo esc_html( $mname . ' ' . $year ); ?></h2>
			<ul>
				<?php $full_seen = 0; foreach ( $months[ $n ] ?? array() as $p ) : $full_seen += 2 === $p['phase'] ? 1 : 0; ?>
				<li>
					<a href="<?php echo esc_url( $base . Luna_Moon::SLUGS[ $p['phase'] ] . '/' ); ?>">
						<?php echo Luna_Moon::svg( $p['phase'] / 4, 28, Luna_Moon::NAMES[ $p['phase'] ] ); // phpcs:ignore WordPress.Security.EscapeOutput ?>
						<span class="lp-cal-name"><?php echo esc_html( Luna_Moon::NAMES[ $p['phase'] ] ); ?>
						<?php if ( 2 === $p['phase'] ) : ?><small><?php echo esc_html( $full_seen > 1 ? 'Luna azul (segunda luna llena del mes)' : $names[ $n ] ); ?></small><?php endif; ?></span>
						<?php echo luna_pr_time( $p['ts'], 'short' ); // phpcs:ignore WordPress.Security.EscapeOutput ?>
					</a>
				</li>
				<?php endforeach; ?>
			</ul>
		</section>
		<?php endforeach; ?>
	</div>
	<p class="lp-muted lp-small">Los nombres de las lunas llenas (Luna del Lobo, Luna de Fresa…) son nombres tradicionales de origen norteamericano que hoy se usan en todo el mundo. Las fases están calculadas con fórmulas astronómicas (precisión de un par de minutos).</p>
	<?php
	echo Luna_Shop::promo( 'pack' ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo Luna_Shop::promo( 'habitos' ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo Luna_Shop::promo( 'agenda' ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo luna_pr_tarot_cta(); // phpcs:ignore WordPress.Security.EscapeOutput
	return ob_get_clean();
}
