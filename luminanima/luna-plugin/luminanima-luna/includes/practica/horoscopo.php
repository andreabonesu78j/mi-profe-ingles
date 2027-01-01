<?php
defined( 'ABSPATH' ) || exit;

/**
 * Weekly horoscope: /espiritualidad-practica/horoscopo/ and one page per sign.
 *
 * Every week (Monday to Sunday, site time zone) the texts are written with the Claude API from the real sky of
 * that week (includes/data/cielo.json: moon phases, sign changes, retrogrades, eclipses). They are written in
 * batches of four signs, one batch per cron run, so no request runs long. Stored in the option
 * luna_horo_<monday Y-m-d> (not autoloaded). The page shows the newest complete week.
 */

const LUNA_HORO_BATCH = 4;

function luna_horo_paths() {
	return array_merge( array( 'horoscopo' ), array_map( function ( $s ) { return 'horoscopo/' . $s; }, array_keys( luna_astro_signs() ) ) );
}

function luna_horo_monday( $offset_weeks = 0 ) {
	$now = new DateTimeImmutable( 'now', wp_timezone() );
	$mon = $now->setTime( 0, 0 )->modify( '-' . ( ( (int) $now->format( 'N' ) ) - 1 ) . ' days' );
	return $offset_weeks ? $mon->modify( ( $offset_weeks > 0 ? '+' : '' ) . ( 7 * $offset_weeks ) . ' days' ) : $mon;
}

function luna_horo_range_label( DateTimeImmutable $mon ) {
	$sun = $mon->modify( '+6 days' );
	$m   = array( '', 'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre' );
	$a   = (int) $mon->format( 'j' ) . ( $mon->format( 'n' ) !== $sun->format( 'n' ) ? ' de ' . $m[ (int) $mon->format( 'n' ) ] . ( $mon->format( 'Y' ) !== $sun->format( 'Y' ) ? ' de ' . $mon->format( 'Y' ) : '' ) : '' );
	return 'del ' . $a . ' al ' . (int) $sun->format( 'j' ) . ' de ' . $m[ (int) $sun->format( 'n' ) ] . ' de ' . $sun->format( 'Y' );
}

/** Facts of the week's sky, in Spanish, in time order. Each item: array( ts, text, sign ). */
function luna_horo_sky( DateTimeImmutable $mon ) {
	static $data = null;
	if ( null === $data ) {
		$data = json_decode( (string) file_get_contents( LUNA_DIR . 'includes/data/cielo.json' ), true );
	}
	$a    = $mon->getTimestamp();
	$b    = $mon->modify( '+7 days' )->getTimestamp();
	$days = array( 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo' );
	$when = function ( $ts ) use ( $days ) {
		$d = ( new DateTimeImmutable( '@' . $ts ) )->setTimezone( wp_timezone() );
		return $days[ (int) $d->format( 'N' ) - 1 ] . ' ' . (int) $d->format( 'j' );
	};
	$ev = array();
	foreach ( (array) $data['moons'] as $x ) {
		if ( $x['ts'] >= $a && $x['ts'] < $b ) {
			$ev[] = array( $x['ts'], ucfirst( $when( $x['ts'] ) ) . ': luna ' . $x['kind'] . ' en ' . $x['sign'] . ( $x['eclipse'] ? ' (con eclipse ' . ( 'nueva' === $x['kind'] ? 'solar' : 'lunar' ) . ')' : '' ) . '.', $x['sign'] );
		}
	}
	foreach ( (array) $data['sun'] as $x ) {
		if ( $x['ts'] >= $a && $x['ts'] < $b ) {
			$ev[] = array( $x['ts'], ucfirst( $when( $x['ts'] ) ) . ': el Sol entra en ' . $x['sign'] . ' y empieza su temporada.', $x['sign'] );
		}
	}
	foreach ( (array) $data['retro'] as $x ) {
		if ( $x['from'] >= $a && $x['from'] < $b ) {
			$ev[] = array( $x['from'], ucfirst( $when( $x['from'] ) ) . ': ' . $x['p'] . ' se pone retrógrado en ' . $x['s1'] . '.', $x['s1'] );
		} elseif ( $x['to'] >= $a && $x['to'] < $b ) {
			$ev[] = array( $x['to'], ucfirst( $when( $x['to'] ) ) . ': ' . $x['p'] . ' vuelve a ir directo en ' . $x['s2'] . '.', $x['s2'] );
		} elseif ( $x['from'] < $a && $x['to'] >= $b && in_array( $x['p'], array( 'Mercurio', 'Venus', 'Marte' ), true ) ) {
			$ev[] = array( $a, 'Toda la semana: ' . $x['p'] . ' sigue retrógrado (en ' . $x['s1'] . ').', $x['s1'] );
		}
	}
	usort( $ev, function ( $p, $q ) { return $p[0] <=> $q[0]; } );
	// Sun sign for the week and the Moon's journey.
	$sun = '';
	foreach ( (array) $data['sun'] as $x ) {
		if ( $x['ts'] <= $a ) {
			$sun = $x['sign'];
		}
	}
	$order = array( 'Aries', 'Tauro', 'Géminis', 'Cáncer', 'Leo', 'Virgo', 'Libra', 'Escorpio', 'Sagitario', 'Capricornio', 'Acuario', 'Piscis' );
	if ( '' === $sun && ! empty( $data['sun'] ) ) {
		$sun = $order[ ( array_search( $data['sun'][0]['sign'], $order, true ) + 11 ) % 12 ];
	}
	$moon  = array();
	$moons = array();
	$prev  = '';
	foreach ( (array) $data['moon_sign'] as $x ) {
		if ( $x['ts'] < $a ) {
			$prev = $x['sign'];
		} elseif ( $x['ts'] < $b ) {
			if ( ! $moons && $prev ) {
				$moon[]  = $prev . ' (al empezar la semana)';
				$moons[] = $prev;
			}
			$moon[]  = $x['sign'] . ' (desde el ' . $when( $x['ts'] ) . ')';
			$moons[] = $x['sign'];
		}
	}
	return array( 'events' => $ev, 'sun' => $sun, 'moon' => $moon, 'moon_signs' => $moons );
}

function luna_horo_get( DateTimeImmutable $mon ) {
	$d = get_option( 'luna_horo_' . $mon->format( 'Y-m-d' ) );
	return is_array( $d ) ? $d : null;
}

function luna_horo_complete( $d ) {
	return is_array( $d ) && ! empty( $d['intro'] ) && isset( $d['signs'] ) && count( $d['signs'] ) === 12;
}

/** The newest complete week: this week, or else last week. */
function luna_horo_current() {
	foreach ( array( 0, -1 ) as $o ) {
		$mon = luna_horo_monday( $o );
		$d   = luna_horo_get( $mon );
		if ( luna_horo_complete( $d ) ) {
			return array( $mon, $d );
		}
	}
	return array( null, null );
}

function luna_horo_system() {
	return <<<TXT
Escribes el horóscopo semanal de Luminanima.com, una marca de bienestar y espiritualidad práctica en español. La astrología es, para Luminanima, un lenguaje simbólico para reflexionar, no una forma de predecir el futuro.

Cómo escribes
- Español neutro, tuteo ("tú"), cálido, concreto y esperanzador. Nada de dramatismo ni de miedo.
- Basas cada texto en el cielo real de la semana que te damos (fases de la Luna, cambios de signo, retrógrados, eclipses) y en el área de la vida (casa solar) en la que cae cada evento para ese signo. Nombra al menos un evento real en el texto general de cada signo.
- Habla de las áreas de la vida con palabras normales ("tu hogar", "tus amistades", "tu forma de ganar dinero"). Escribe "casa" con su número como mucho una vez por signo; la mayoría de lectores no sabe qué es.
- Cada signo tiene que sonar distinto. Nunca empieces dos signos igual: no abras el texto general con "El Sol en…" ni con "Esta semana…"; empieza por una imagen, una pregunta, una sensación o lo más importante para ese signo. Cambia los ejemplos y el tono según su elemento. No repitas frases entre signos.
- Habla de tendencias, energías e invitaciones ("es buen momento para…", "puede que notes…"), nunca de hechos seguros. No prometas dinero, pareja, embarazo ni éxito.
- No des consejos médicos, legales ni financieros concretos (nada de invertir, dejar un tratamiento o dejar a la pareja). En bienestar habla de descanso, movimiento suave, agua, naturaleza, respiración, límites.
- Usa género inclusivo de forma natural ("puede que te sientas más tranquila o tranquilo") solo cuando haga falta; mejor frases neutras.
- Sin emojis, sin markdown, sin títulos.

Extensión por signo: "general" 70 a 100 palabras; "amor" 40 a 60; "trabajo" 40 a 60; "bienestar" 30 a 50; "consejo" una frase de 10 a 20 palabras; "dia" el nombre de un día de la semana con una razón corta (8 a 16 palabras), por ejemplo "Jueves: la Luna en tu signo te da energía para empezar.".
TXT;
}

function luna_horo_schema( $slugs ) {
	$sign = array(
		'type'                 => 'object',
		'properties'           => array(
			'sign'      => array( 'type' => 'string', 'enum' => array_values( $slugs ) ),
			'general'   => array( 'type' => 'string' ),
			'amor'      => array( 'type' => 'string' ),
			'trabajo'   => array( 'type' => 'string' ),
			'bienestar' => array( 'type' => 'string' ),
			'consejo'   => array( 'type' => 'string' ),
			'dia'       => array( 'type' => 'string' ),
		),
		'required'             => array( 'sign', 'general', 'amor', 'trabajo', 'bienestar', 'consejo', 'dia' ),
		'additionalProperties' => false,
	);
	return array(
		'type'                 => 'object',
		'properties'           => array(
			'intro' => array( 'type' => 'string' ),
			'signs' => array( 'type' => 'array', 'items' => $sign ),
		),
		'required'             => array( 'intro', 'signs' ),
		'additionalProperties' => false,
	);
}

/** Writes the next batch of signs for a week. Returns 'done', 'partial' or an error code. */
function luna_horo_write_batch( DateTimeImmutable $mon ) {
	$key  = 'luna_horo_' . $mon->format( 'Y-m-d' );
	$have = luna_horo_get( $mon );
	if ( luna_horo_complete( $have ) ) {
		return 'done';
	}
	if ( get_transient( 'luna_horo_lock' ) ) {
		return 'locked';
	}
	set_transient( 'luna_horo_lock', 1, 5 * MINUTE_IN_SECONDS );
	if ( function_exists( 'set_time_limit' ) ) {
		@set_time_limit( 240 ); // phpcs:ignore WordPress.PHP.NoSilencedErrors
	}
	$have  = $have ? $have : array( 'week' => $mon->format( 'Y-m-d' ), 'intro' => '', 'signs' => array(), 'cost' => 0 );
	$signs = luna_astro_signs();
	$todo  = array_slice( array_values( array_diff( array_keys( $signs ), array_keys( $have['signs'] ) ) ), 0, LUNA_HORO_BATCH );
	$sky   = luna_horo_sky( $mon );
	$names = array_keys( $signs );
	$idx   = array();
	foreach ( $signs as $k => $s ) {
		$idx[ $s['name'] ] = array_search( $k, $names, true );
	}
	$houses = array( 1 => 'identidad y cuerpo', 'dinero y recursos', 'comunicación y entorno', 'hogar y familia', 'creatividad, juego y romance', 'rutinas y salud', 'pareja y relaciones', 'intimidad y cambios profundos', 'viajes, estudios y creencias', 'vocación y metas', 'amistades y proyectos de grupo', 'descanso y mundo interior' );

	$facts = array();
	foreach ( $sky['events'] as $e ) {
		$facts[] = '- ' . $e[1];
	}
	$msg  = 'Semana ' . luna_horo_range_label( $mon ) . ".\n";
	$msg .= 'El Sol está en ' . ( $sky['sun'] ? $sky['sun'] : '(sin dato)' ) . '. La Luna recorre: ' . ( $sky['moon'] ? implode( ', ', $sky['moon'] ) : '(sin dato)' ) . ".\n";
	$msg .= "Eventos de la semana:\n" . ( $facts ? implode( "\n", $facts ) : '- Semana tranquila, sin lunas nuevas ni llenas.' ) . "\n\n";
	$msg .= "Escribe solo estos signos, en este orden:\n";
	foreach ( $todo as $slug ) {
		$s     = $signs[ $slug ];
		$i     = array_search( $slug, $names, true );
		$where = array();
		$touch = array_merge( array_map( function ( $e ) { return $e[2]; }, $sky['events'] ), array( $sky['sun'] ), $sky['moon_signs'] );
		foreach ( array_unique( $touch ) as $sg ) {
			if ( isset( $idx[ $sg ] ) ) {
				$h       = ( ( $idx[ $sg ] - $i + 12 ) % 12 ) + 1;
				$where[] = $sg . ' es su casa ' . $h . ' (' . $houses[ $h ] . ')';
			}
		}
		$msg .= '- ' . $slug . ' (' . $s['name'] . ', ' . $s['element'] . ', regente ' . $s['ruler'] . ')' . ( $where ? ': ' . implode( '; ', array_unique( $where ) ) : '' ) . "\n";
	}
	if ( $have['signs'] ) {
		$used = array();
		foreach ( $have['signs'] as $x ) {
			$used[] = '"' . implode( ' ', array_slice( preg_split( '/\s+/', $x['general'] ), 0, 8 ) ) . '…"';
		}
		$msg .= "\nOtros signos ya escritos empiezan así; no repitas esas aperturas ni sus ideas:\n" . implode( "\n", $used ) . "\n";
	}
	$msg .= "\n" . ( '' === $have['intro']
		? 'En "intro" escribe 60 a 90 palabras sobre el clima general de la semana para todo el mundo.'
		: 'En "intro" deja una cadena vacía.' );

	$r = Luna_AI::json( luna_horo_system(), $msg, luna_horo_schema( $todo ), Luna_AI::MODEL_PAID, 'low', 8000 );
	delete_transient( 'luna_horo_lock' );
	if ( 'done' !== $r['status'] ) {
		$have['cost'] += $r['cost'] ?? 0;
		update_option( $key, $have, false );
		return $r['error'] ?? 'failed';
	}
	if ( '' === $have['intro'] && ! empty( $r['data']['intro'] ) ) {
		$have['intro'] = sanitize_textarea_field( $r['data']['intro'] );
	}
	foreach ( (array) $r['data']['signs'] as $x ) {
		if ( isset( $x['sign'] ) && in_array( $x['sign'], $todo, true ) ) {
			$have['signs'][ $x['sign'] ] = array_map( 'sanitize_textarea_field', array_intersect_key( $x, array_flip( array( 'general', 'amor', 'trabajo', 'bienestar', 'consejo', 'dia' ) ) ) );
		}
	}
	$have['cost']   += $r['cost'];
	$have['updated'] = time();
	update_option( $key, $have, false );
	return luna_horo_complete( $have ) ? 'done' : 'partial';
}

/** Cron: keep this week ready, and write next week from Sunday noon. Old weeks are removed after 8 weeks. */
function luna_horo_tick() {
	$targets = array( luna_horo_monday( 0 ) );
	$now     = new DateTimeImmutable( 'now', wp_timezone() );
	if ( 7 === (int) $now->format( 'N' ) && (int) $now->format( 'G' ) >= 12 ) {
		$targets[] = luna_horo_monday( 1 );
	}
	foreach ( $targets as $mon ) {
		if ( luna_horo_complete( luna_horo_get( $mon ) ) ) {
			continue;
		}
		$fails = (int) get_transient( 'luna_horo_fails_' . $mon->format( 'Ymd' ) );
		if ( $fails >= 6 ) {
			return; // try again after the counter expires (6 hours)
		}
		$r = luna_horo_write_batch( $mon );
		if ( 'partial' === $r ) {
			wp_schedule_single_event( time() + 60, 'luna_horo_tick' );
		} elseif ( 'done' !== $r && 'locked' !== $r ) {
			set_transient( 'luna_horo_fails_' . $mon->format( 'Ymd' ), $fails + 1, 6 * HOUR_IN_SECONDS );
		} elseif ( 'done' === $r ) {
			if ( function_exists( 'do_action' ) ) {
				do_action( 'litespeed_purge_all' );
			}
		}
		return; // one batch per run
	}
	$old = luna_horo_monday( -8 )->format( 'Y-m-d' );
	delete_option( 'luna_horo_' . $old );
}
add_action( 'luna_horo_tick', 'luna_horo_tick' );
add_action( 'init', function () {
	if ( ! wp_next_scheduled( 'luna_horo_tick' ) ) {
		wp_schedule_event( time() + 120, 'hourly', 'luna_horo_tick' );
	}
} );

/** Admin trigger: POST /wp-json/luna/v1/admin/horoscopo { week: 0|1 } writes one batch. GET shows the status. */
add_action( 'rest_api_init', function () {
	register_rest_route(
		'luna/v1',
		'/admin/horoscopo',
		array(
			'methods'             => array( 'GET', 'POST' ),
			'permission_callback' => function () { return current_user_can( 'manage_options' ); },
			'callback'            => function ( WP_REST_Request $req ) {
				$mon = luna_horo_monday( (int) $req->get_param( 'week' ) );
				if ( $req->get_param( 'reset' ) ) {
					delete_option( 'luna_horo_' . $mon->format( 'Y-m-d' ) );
					delete_transient( 'luna_horo_lock' );
				}
				$res = 'POST' === $req->get_method() ? luna_horo_write_batch( $mon ) : 'status';
				if ( 'done' === $res ) {
					do_action( 'litespeed_purge_all' );
				}
				$d = luna_horo_get( $mon );
				return array(
					'week'   => $mon->format( 'Y-m-d' ),
					'result' => $res,
					'signs'  => $d ? array_keys( $d['signs'] ) : array(),
					'intro'  => $d ? $d['intro'] : '',
					'cost'   => $d ? round( $d['cost'], 4 ) : 0,
					'key'    => Luna_AI::has_key(),
					'sky'    => array_map( function ( $e ) { return $e[1]; }, luna_horo_sky( $mon )['events'] ),
				);
			},
		)
	);
} );

/* ---------- pages ---------- */

function luna_horo_route( $path ) {
	if ( 'diario' === $path || 0 === strpos( $path, 'diario/' ) ) {
		return luna_horod_route( trim( substr( $path, 6 ), '/' ) );
	}
	$signs = luna_astro_signs();
	$home  = Luna_Practica::url( 'horoscopo' );
	$crumb = array( 'Horóscopo semanal', $home );
	list( $mon, $d ) = luna_horo_current();
	$label = $mon ? luna_horo_range_label( $mon ) : '';
	$date  = $d && ! empty( $d['updated'] ) ? gmdate( 'c', $d['updated'] ) : gmdate( 'c' );
	if ( '' === $path ) {
		return array(
			'title'       => 'Horóscopo semanal' . ( $label ? ' ' . $label : '' ) . ': los 12 signos',
			'description' => 'Horóscopo semanal gratis para los 12 signos: amor, trabajo y bienestar' . ( $label ? ' ' . $label : '' ) . ', con las lunas y los planetas de la semana.',
			'canonical'   => $home,
			'crumbs'      => Luna_Practica::crumbs( array( $crumb ) ),
			'schema'      => array( array( '@type' => 'Article', 'headline' => 'Horóscopo semanal' . ( $label ? ' ' . $label : '' ), 'inLanguage' => 'es', 'datePublished' => $date, 'dateModified' => $date, 'author' => array( '@type' => 'Organization', 'name' => 'Luminanima' ) ) ),
			'render'      => 'luna_horo_render_index',
			'week'        => array( $mon, $d ),
		);
	}
	if ( ! isset( $signs[ $path ] ) ) {
		return null;
	}
	$s = $signs[ $path ];
	$u = Luna_Practica::url( 'horoscopo/' . $path );
	return array(
		'title'       => 'Horóscopo semanal de ' . $s['name'] . ( $label ? ' ' . $label : '' ),
		'description' => 'Horóscopo de ' . $s['name'] . ' para esta semana' . ( $label ? ' (' . $label . ')' : '' ) . ': amor, trabajo, bienestar, tu día destacado y un consejo.',
		'canonical'   => $u,
		'crumbs'      => Luna_Practica::crumbs( array( $crumb, array( $s['name'], $u ) ) ),
		'schema'      => array( array( '@type' => 'Article', 'headline' => 'Horóscopo semanal de ' . $s['name'] . ( $label ? ' ' . $label : '' ), 'inLanguage' => 'es', 'datePublished' => $date, 'dateModified' => $date, 'author' => array( '@type' => 'Organization', 'name' => 'Luminanima' ) ) ),
		'render'      => 'luna_horo_render_sign',
		'slug'        => $path,
		'week'        => array( $mon, $d ),
	);
}

function luna_horo_note() {
	return '<p class="lp-note">El horóscopo es, para nosotros, una invitación a reflexionar, no una predicción. Se escribe cada semana con ayuda de inteligencia artificial a partir de las posiciones reales de la Luna y los planetas. Para una lectura personal, mira tu carta natal: tu Luna y tu ascendente también cuentan.</p>';
}

function luna_horo_sky_html( $mon ) {
	$sky = luna_horo_sky( $mon );
	$out = '<ul class="lp-prompts">';
	if ( $sky['sun'] ) {
		$out .= '<li>El Sol recorre ' . esc_html( $sky['sun'] ) . '.</li>';
	}
	if ( $sky['moon_signs'] ) {
		$m    = $sky['moon_signs'];
		$last = array_pop( $m );
		$out .= '<li>La Luna pasa por ' . esc_html( $m ? implode( ', ', $m ) . ' y ' . $last : $last ) . '.</li>';
	}
	foreach ( $sky['events'] as $e ) {
		$out .= '<li>' . esc_html( $e[1] ) . '</li>';
	}
	if ( ! $sky['events'] ) {
		$out .= '<li>Sin lunas nuevas ni llenas esta semana: buen momento para avanzar con calma.</li>';
	}
	return $out . '</ul>';
}

function luna_horo_words( $text, $n ) {
	$w = preg_split( '/\s+/', trim( $text ) );
	return count( $w ) > $n ? implode( ' ', array_slice( $w, 0, $n ) ) . '…' : $text;
}

function luna_horo_render_index( $page ) {
	list( $mon, $d ) = $page['week'];
	$signs           = luna_astro_signs();
	ob_start();
	?>
	<header class="lp-hero lp-hero--ritual">
		<div>
			<p class="lp-kicker">Espiritualidad práctica · Horóscopo</p>
			<h1>Horóscopo semanal</h1>
			<p class="lp-lead"><?php echo $mon ? esc_html( ucfirst( luna_horo_range_label( $mon ) ) ) . '. ' : ''; ?>Tu signo esta semana: amor, trabajo, bienestar y un consejo, escritos a partir de las lunas y los planetas reales de estos días.</p>
		</div>
		<div class="lp-moon-today lp-datebox la-hero-wheel">
			<span class="lp-stars" aria-hidden="true"></span>
			<?php echo luna_astro_mini_wheel(); // phpcs:ignore WordPress.Security.EscapeOutput ?>
		</div>
	</header>
	<?php if ( ! $d ) : ?>
		<section class="lp-section lp-box"><span class="lp-stars" aria-hidden="true"></span><h2>Estamos preparando el horóscopo de esta semana</h2><p>Vuelve en un rato. Mientras tanto, descubre tu signo o calcula tu carta natal.</p><p><a class="lp-btn" href="<?php echo esc_url( Luna_Practica::url( 'astrologia' ) ); ?>">Ir a Astrología</a></p></section>
		<section class="lp-section"><h2>Los 12 signos</h2><?php echo luna_astro_signs_grid(); // phpcs:ignore WordPress.Security.EscapeOutput ?></section>
	<?php else : ?>
		<div class="lp-two">
			<section class="lp-section"><h2>El clima de la semana</h2><p><?php echo esc_html( $d['intro'] ); ?></p></section>
			<section class="lp-section"><h2>El cielo de estos días</h2><?php echo luna_horo_sky_html( $mon ); // phpcs:ignore WordPress.Security.EscapeOutput ?></section>
		</div>
		<section class="lp-section">
			<h2>Elige tu signo</h2>
			<div class="lh-grid">
				<?php foreach ( $signs as $slug => $s ) : ?>
					<a class="lh-card la-el-<?php echo esc_attr( sanitize_title( $s['element'] ) ); ?>" href="<?php echo esc_url( Luna_Practica::url( 'horoscopo/' . $slug ) ); ?>">
						<span class="lh-head"><?php echo luna_astro_glyph( $s['glyph'] ); // phpcs:ignore WordPress.Security.EscapeOutput ?><strong><?php echo esc_html( $s['name'] ); ?></strong><small><?php echo esc_html( $s['dates'] ); ?></small></span>
						<span class="lh-teaser"><?php echo esc_html( luna_horo_words( $d['signs'][ $slug ]['general'] ?? '', 24 ) ); ?></span>
						<span class="lp-link">Leer mi horóscopo →</span>
					</a>
				<?php endforeach; ?>
			</div>
		</section>
	<?php endif; ?>
	<section class="lp-section la-cta">
		<h2>Tu carta es más que tu signo</h2>
		<p>Lee también el horóscopo de tu ascendente y de tu Luna. ¿No los conoces? Calcúlalos gratis.</p>
		<p><a class="lp-btn" href="<?php echo esc_url( Luna_Practica::url( 'astrologia/carta-natal' ) ); ?>">Calcular mi carta natal</a></p>
	</section>
	<?php
	echo luna_horod_promo(); // phpcs:ignore WordPress.Security.EscapeOutput
	echo luna_horo_note(); // phpcs:ignore WordPress.Security.EscapeOutput
	echo Luna_Shop::promo( 'horo2027' ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo Luna_Shop::promo( 'mercurio' ); // phpcs:ignore WordPress.Security.EscapeOutput
	return ob_get_clean();
}

function luna_horo_render_sign( $page ) {
	list( $mon, $d ) = $page['week'];
	$signs           = luna_astro_signs();
	$s               = $signs[ $page['slug'] ];
	$h               = $d['signs'][ $page['slug'] ] ?? null;
	ob_start();
	?>
	<header class="lp-hero lp-hero--ritual">
		<div>
			<p class="lp-kicker">Horóscopo semanal<?php echo $mon ? ' · ' . esc_html( luna_horo_range_label( $mon ) ) : ''; ?></p>
			<h1>Horóscopo de <?php echo esc_html( $s['name'] ); ?></h1>
			<p class="lp-lead"><?php echo $h ? esc_html( $h['general'] ) : 'Estamos preparando el horóscopo de esta semana. Vuelve en un rato.'; ?></p>
		</div>
		<div class="lp-moon-today lp-datebox la-sign-box la-el-<?php echo esc_attr( sanitize_title( $s['element'] ) ); ?>">
			<span class="lp-stars" aria-hidden="true"></span>
			<?php echo luna_astro_glyph( $s['glyph'] ); // phpcs:ignore WordPress.Security.EscapeOutput ?>
			<div><p class="lp-kicker"><?php echo esc_html( $s['element'] ); ?></p><p class="lp-moon-name"><?php echo esc_html( $s['dates'] ); ?></p></div>
		</div>
	</header>
	<?php if ( $h ) : ?>
		<div class="lp-two">
			<section class="lp-section"><h2>Amor</h2><p><?php echo esc_html( $h['amor'] ); ?></p></section>
			<section class="lp-section"><h2>Trabajo</h2><p><?php echo esc_html( $h['trabajo'] ); ?></p></section>
		</div>
		<div class="lp-two">
			<section class="lp-section"><h2>Bienestar</h2><p><?php echo esc_html( $h['bienestar'] ); ?></p></section>
			<section class="lp-section"><h2>Tu día destacado</h2><p><?php echo esc_html( $h['dia'] ); ?></p></section>
		</div>
		<section class="lp-section lp-box">
			<span class="lp-stars" aria-hidden="true"></span>
			<p class="lp-kicker">Consejo de la semana</p>
			<p class="lh-advice"><?php echo esc_html( $h['consejo'] ); ?></p>
		</section>
		<section class="lp-section"><h2>El cielo de esta semana</h2><?php echo luna_horo_sky_html( $mon ); // phpcs:ignore WordPress.Security.EscapeOutput ?></section>
	<?php endif; ?>
	<section class="lp-section la-cta">
		<h2>Conoce mejor a <?php echo esc_html( $s['name'] ); ?></h2>
		<p>Personalidad, amor, trabajo y el reto de tu signo, y cómo es <?php echo esc_html( $s['name'] ); ?> como Luna o ascendente.</p>
		<p><a class="lp-btn" href="<?php echo esc_url( Luna_Practica::url( 'astrologia/' . $page['slug'] ) ); ?>">Todo sobre <?php echo esc_html( $s['name'] ); ?></a> <a class="lp-link" href="<?php echo esc_url( Luna_Practica::url( 'astrologia/carta-natal' ) ); ?>">Calcular mi carta natal →</a></p>
	</section>
	<section class="lp-section"><h2>Horóscopo de los otros signos</h2><?php echo luna_astro_signs_grid( $page['slug'], 'horoscopo' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></section>
	<?php
	echo luna_horod_promo( $page['slug'] ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo luna_horo_note(); // phpcs:ignore WordPress.Security.EscapeOutput
	echo Luna_Shop::promo( 'horo2027' ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo Luna_Shop::promo( 'compat' ); // phpcs:ignore WordPress.Security.EscapeOutput
	return ob_get_clean();
}
