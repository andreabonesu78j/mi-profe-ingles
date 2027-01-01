<?php
defined( 'ABSPATH' ) || exit;

/**
 * Daily horoscope for pass holders: /espiritualidad-practica/horoscopo/diario/ and /diario/<sign>/.
 *
 * Access is sold as prepaid passes (WooCommerce products with the meta _luna_pass_days). A paid order adds
 * those days to the user meta luna_horod_until (an account is created from the billing email if needed).
 * The texts for each day are written with the Claude API in batches of four signs, only while at least one
 * pass is active, and stored in the option luna_horod_<Y-m-d> (not autoloaded) for ten days.
 */

const LUNA_HOROD_BATCH = 4;
const LUNA_HOROD_META  = 'luna_horod_until';
const LUNA_HOROD_SKUS  = array( 'LUM-HORO-DIARIO-1M', 'LUM-HORO-DIARIO-3M', 'LUM-HORO-DIARIO-12M' );

function luna_horod_paths() {
	return array_merge( array( 'horoscopo/diario' ), array_map( function ( $s ) { return 'horoscopo/diario/' . $s; }, array_keys( luna_astro_signs() ) ) );
}

function luna_horod_day( $offset = 0 ) {
	$d = ( new DateTimeImmutable( 'now', wp_timezone() ) )->setTime( 0, 0 );
	return $offset ? $d->modify( ( $offset > 0 ? '+' : '' ) . $offset . ' days' ) : $d;
}

function luna_horod_label( DateTimeImmutable $d ) {
	$m    = array( '', 'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre' );
	$days = array( 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo' );
	return $days[ (int) $d->format( 'N' ) - 1 ] . ' ' . (int) $d->format( 'j' ) . ' de ' . $m[ (int) $d->format( 'n' ) ] . ' de ' . $d->format( 'Y' );
}

/* ---------- access ---------- */

function luna_horod_until( $uid = 0 ) {
	$uid = $uid ? $uid : get_current_user_id();
	return $uid ? (int) get_user_meta( $uid, LUNA_HOROD_META, true ) : 0;
}

function luna_horod_access( $uid = 0 ) {
	$uid = $uid ? $uid : get_current_user_id();
	if ( ! $uid ) {
		return false;
	}
	return user_can( $uid, 'manage_options' ) || luna_horod_until( $uid ) > time();
}

/** Number of active passes (cached for an hour). */
function luna_horod_active_count() {
	$n = get_transient( 'luna_horod_active' );
	if ( false !== $n ) {
		return (int) $n;
	}
	$q = new WP_User_Query(
		array(
			'meta_query'  => array( array( 'key' => LUNA_HOROD_META, 'value' => time(), 'compare' => '>', 'type' => 'NUMERIC' ) ), // phpcs:ignore WordPress.DB.SlowDBQuery
			'fields'      => 'ID',
			'number'      => 1,
			'count_total' => true,
		)
	);
	$n = (int) $q->get_total();
	set_transient( 'luna_horod_active', $n, HOUR_IN_SECONDS );
	return $n;
}

function luna_horod_pass_days( $product ) {
	if ( ! $product ) {
		return 0;
	}
	$days = (int) $product->get_meta( '_luna_pass_days' );
	if ( ! $days && $product->get_parent_id() ) {
		$parent = wc_get_product( $product->get_parent_id() );
		$days   = $parent ? (int) $parent->get_meta( '_luna_pass_days' ) : 0;
	}
	return $days;
}

/** The pass products on sale, cheapest first. */
function luna_horod_passes() {
	if ( ! function_exists( 'wc_get_product_id_by_sku' ) ) {
		return array();
	}
	$out = array();
	foreach ( LUNA_HOROD_SKUS as $sku ) {
		$id = wc_get_product_id_by_sku( $sku );
		$p  = $id ? wc_get_product( $id ) : null;
		if ( $p && 'publish' === $p->get_status() && $p->is_purchasable() ) {
			$out[] = $p;
		}
	}
	return $out;
}

/** A paid order with passes: add the days to the buyer's account (creating it if needed). Runs once per order. */
function luna_horod_grant( $order_id ) {
	$order = wc_get_order( $order_id );
	if ( ! $order || $order->get_meta( '_luna_pass_granted' ) ) {
		return;
	}
	$days = 0;
	foreach ( $order->get_items() as $item ) {
		$days += luna_horod_pass_days( $item->get_product() ) * max( 1, (int) $item->get_quantity() );
	}
	if ( ! $days ) {
		return;
	}
	$uid = (int) $order->get_customer_id();
	if ( ! $uid ) {
		$email = $order->get_billing_email();
		$user  = $email ? get_user_by( 'email', $email ) : false;
		if ( $user ) {
			$uid = (int) $user->ID;
		} elseif ( $email && function_exists( 'wc_create_new_customer' ) ) {
			$new = wc_create_new_customer( $email, '', '', array( 'first_name' => $order->get_billing_first_name(), 'last_name' => $order->get_billing_last_name() ) );
			if ( ! is_wp_error( $new ) ) {
				$uid = (int) $new;
			}
		}
		if ( $uid ) {
			$order->set_customer_id( $uid );
		}
	}
	if ( ! $uid ) {
		$order->add_order_note( 'Horóscopo diario: no se pudo crear la cuenta del cliente; activa el pase a mano.' );
		$order->save();
		return;
	}
	$from  = max( time(), luna_horod_until( $uid ) );
	$until = $from + $days * DAY_IN_SECONDS;
	update_user_meta( $uid, LUNA_HOROD_META, $until );
	delete_user_meta( $uid, 'luna_horod_reminded' );
	delete_transient( 'luna_horod_active' );
	$order->update_meta_data( '_luna_pass_granted', $until );
	$order->add_order_note( sprintf( 'Horóscopo diario activado hasta el %s.', wp_date( 'j/m/Y', $until ) ) );
	$order->save();
	if ( ! luna_horod_complete( luna_horod_get( luna_horod_day() ) ) ) {
		wp_schedule_single_event( time() + 5, 'luna_horod_tick' );
	}
}
add_action( 'woocommerce_order_status_processing', 'luna_horod_grant', 20 );
add_action( 'woocommerce_order_status_completed', 'luna_horod_grant', 20 );

/** Orders with only virtual items (passes, guides) do not wait for shipping: mark them completed. */
add_filter( 'woocommerce_payment_complete_order_status', function ( $status, $order_id, $order = null ) {
	$order = $order ? $order : wc_get_order( $order_id );
	if ( ! $order || 'processing' !== $status ) {
		return $status;
	}
	foreach ( $order->get_items() as $item ) {
		$p = $item->get_product();
		if ( ! $p || ! $p->is_virtual() ) {
			return $status;
		}
	}
	return 'completed';
}, 20, 3 );

/** "Mi cuenta": pass status and a button to read. */
add_action( 'woocommerce_account_dashboard', function () {
	$until = luna_horod_until();
	if ( ! $until ) {
		return;
	}
	$url = Luna_Practica::url( 'horoscopo/diario' );
	if ( $until > time() ) {
		echo '<div class="woocommerce-info" style="margin-top:1.5em">Tu <strong>horóscopo diario</strong> está activo hasta el ' . esc_html( wp_date( 'j \d\e F \d\e Y', $until ) ) . '. <a class="button" href="' . esc_url( $url ) . '">Leer mi horóscopo de hoy</a></div>';
	} else {
		echo '<div class="woocommerce-info" style="margin-top:1.5em">Tu pase del horóscopo diario terminó el ' . esc_html( wp_date( 'j \d\e F \d\e Y', $until ) ) . '. <a class="button" href="' . esc_url( $url . '#pases' ) . '">Renovar</a></div>';
	}
} );

/** After logging in from a "Ya tengo pase" link, go back to the horoscope. */
add_filter( 'woocommerce_login_redirect', function ( $redirect ) {
	$next = isset( $_GET['luna_next'] ) ? sanitize_key( wp_unslash( $_GET['luna_next'] ) ) : ''; // phpcs:ignore WordPress.Security.NonceVerification
	if ( '' === $next ) {
		return $redirect;
	}
	$sign = isset( $_GET['luna_sign'] ) ? sanitize_key( wp_unslash( $_GET['luna_sign'] ) ) : ''; // phpcs:ignore WordPress.Security.NonceVerification
	return Luna_Practica::url( 'horoscopo/diario' . ( $sign && isset( luna_astro_signs()[ $sign ] ) ? '/' . $sign : '' ) );
} );

function luna_horod_login_url( $sign = '' ) {
	$url = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'myaccount' ) : wp_login_url();
	return add_query_arg( array_filter( array( 'luna_next' => 'diario', 'luna_sign' => $sign ) ), $url );
}

/** Reminder email three days before a pass ends (once per pass). */
function luna_horod_reminders() {
	$q = new WP_User_Query(
		array(
			'meta_query' => array( // phpcs:ignore WordPress.DB.SlowDBQuery
				array( 'key' => LUNA_HOROD_META, 'value' => array( time(), time() + 3 * DAY_IN_SECONDS ), 'compare' => 'BETWEEN', 'type' => 'NUMERIC' ),
			),
			'number'     => 200,
		)
	);
	foreach ( $q->get_results() as $u ) {
		$until = luna_horod_until( $u->ID );
		if ( (int) get_user_meta( $u->ID, 'luna_horod_reminded', true ) === $until ) {
			continue;
		}
		$name = $u->first_name ? $u->first_name : '';
		$body = ( $name ? 'Hola, ' . $name . ":\n\n" : "Hola:\n\n" )
			. 'Tu pase del horóscopo diario de Luminanima termina el ' . wp_date( 'j \d\e F', $until ) . ".\n\n"
			. 'Si quieres seguir leyéndolo cada mañana, puedes renovarlo aquí (los días se suman a los que te quedan):' . "\n"
			. Luna_Practica::url( 'horoscopo/diario' ) . "#pases\n\n"
			. "El pase no se renueva solo: si no haces nada, simplemente termina.\n\nCon cariño,\nLuminanima";
		wp_mail( $u->user_email, 'Tu horóscopo diario termina pronto', $body );
		update_user_meta( $u->ID, 'luna_horod_reminded', $until );
	}
}

/* ---------- the sky of one day ---------- */

function luna_cielo_data() {
	static $data = null;
	if ( null === $data ) {
		$data = json_decode( (string) file_get_contents( LUNA_DIR . 'includes/data/cielo.json' ), true );
	}
	return $data;
}

function luna_horod_sky( DateTimeImmutable $day ) {
	$data  = luna_cielo_data();
	$a     = $day->getTimestamp();
	$b     = $day->modify( '+1 day' )->getTimestamp();
	$hour  = function ( $ts ) {
		return ( new DateTimeImmutable( '@' . $ts ) )->setTimezone( wp_timezone() )->format( 'G:i' );
	};
	$order = array( 'Aries', 'Tauro', 'Géminis', 'Cáncer', 'Leo', 'Virgo', 'Libra', 'Escorpio', 'Sagitario', 'Capricornio', 'Acuario', 'Piscis' );
	// Moon sign(s).
	$moon  = '';
	$moon2 = '';
	$at    = 0;
	foreach ( (array) $data['moon_sign'] as $x ) {
		if ( $x['ts'] <= $a ) {
			$moon = $x['sign'];
		} elseif ( $x['ts'] < $b && ! $moon2 ) {
			$moon2 = $x['sign'];
			$at    = $x['ts'];
		}
	}
	// Sun sign.
	$sun = '';
	foreach ( (array) $data['sun'] as $x ) {
		if ( $x['ts'] <= $a + 43200 ) {
			$sun = $x['sign'];
		}
	}
	if ( '' === $sun && ! empty( $data['sun'] ) ) {
		$sun = $order[ ( array_search( $data['sun'][0]['sign'], $order, true ) + 11 ) % 12 ];
	}
	// Moon phase from the last new moon.
	$noon = $a + 43200;
	$new  = 0;
	foreach ( (array) $data['moons'] as $x ) {
		if ( 'nueva' === $x['kind'] && $x['ts'] <= $noon ) {
			$new = $x['ts'];
		}
	}
	$age   = $new ? ( $noon - $new ) / 86400 : -1;
	$phase = '';
	if ( $age >= 0 ) {
		$names = array( array( 1.5, 'luna nueva' ), array( 6.4, 'luna creciente' ), array( 8.4, 'cuarto creciente' ), array( 13.8, 'luna gibosa creciente' ), array( 15.8, 'luna llena' ), array( 21.1, 'luna gibosa menguante' ), array( 23.1, 'cuarto menguante' ), array( 28.1, 'luna menguante' ), array( 31, 'luna nueva' ) );
		foreach ( $names as $n ) {
			if ( $age < $n[0] ) {
				$phase = $n[1];
				break;
			}
		}
	}
	$ev = array();
	foreach ( (array) $data['moons'] as $x ) {
		if ( $x['ts'] >= $a && $x['ts'] < $b ) {
			$ev[]  = 'Luna ' . $x['kind'] . ' en ' . $x['sign'] . ' a las ' . $hour( $x['ts'] ) . ( $x['eclipse'] ? ' (con eclipse ' . ( 'nueva' === $x['kind'] ? 'solar' : 'lunar' ) . ')' : '' ) . '.';
			$phase = 'luna ' . $x['kind'];
		}
	}
	foreach ( (array) $data['sun'] as $x ) {
		if ( $x['ts'] >= $a && $x['ts'] < $b ) {
			$ev[] = 'El Sol entra en ' . $x['sign'] . ' a las ' . $hour( $x['ts'] ) . '.';
		}
	}
	$retro = array();
	foreach ( (array) $data['retro'] as $x ) {
		if ( $x['from'] >= $a && $x['from'] < $b ) {
			$ev[] = $x['p'] . ' se pone retrógrado en ' . $x['s1'] . '.';
		} elseif ( $x['to'] >= $a && $x['to'] < $b ) {
			$ev[] = $x['p'] . ' vuelve a ir directo en ' . $x['s2'] . '.';
		} elseif ( $x['from'] < $a && $x['to'] >= $b ) {
			$retro[] = $x['p'];
		}
	}
	return array(
		'sun'     => $sun,
		'moon'    => $moon,
		'moon2'   => $moon2,
		'moon2at' => $at ? $hour( $at ) : '',
		'phase'   => $phase,
		'events'  => $ev,
		'retro'   => $retro,
	);
}

function luna_horod_sky_lines( $sky ) {
	$l = array();
	if ( $sky['phase'] ) {
		$l[] = 'Fase: ' . $sky['phase'] . '.';
	}
	if ( $sky['moon'] ) {
		$l[] = 'La Luna está en ' . $sky['moon'] . ( $sky['moon2'] ? ' y pasa a ' . $sky['moon2'] . ' a las ' . $sky['moon2at'] : '' ) . '.';
	}
	if ( $sky['sun'] ) {
		$l[] = 'El Sol recorre ' . $sky['sun'] . '.';
	}
	foreach ( $sky['events'] as $e ) {
		$l[] = $e;
	}
	if ( $sky['retro'] ) {
		$l[] = 'Retrógrados: ' . implode( ', ', $sky['retro'] ) . '.';
	}
	return $l;
}

/* ---------- writing ---------- */

function luna_horod_get( DateTimeImmutable $day ) {
	$d = get_option( 'luna_horod_' . $day->format( 'Y-m-d' ) );
	return is_array( $d ) ? $d : null;
}

function luna_horod_complete( $d ) {
	return is_array( $d ) && ! empty( $d['intro'] ) && isset( $d['signs'] ) && count( $d['signs'] ) === 12;
}

function luna_horod_fields() {
	return array( 'general', 'amor', 'trabajo', 'dinero', 'bienestar', 'momento', 'cristal', 'afirmacion' );
}

function luna_horod_system() {
	return <<<TXT
Escribes el horóscopo diario de Luminanima.com, una marca de bienestar y espiritualidad práctica en español. Es un contenido de pago: tiene que sentirse cuidado, concreto y útil para ese día. La astrología es, para Luminanima, un lenguaje simbólico para reflexionar, no una forma de predecir el futuro.

Cómo escribes
- Español neutro, tuteo ("tú"), cálido, concreto y esperanzador. Nada de dramatismo ni de miedo.
- Basas cada signo en el cielo real del día que te damos: sobre todo la Luna (su signo y su fase) y el área de la vida que toca para ese signo; nombra la Luna o el evento del día en el texto general.
- Habla de las áreas de la vida con palabras normales ("tu hogar", "tus amistades", "tu forma de ganar dinero"). No escribas "casa" con número.
- Cada signo tiene que sonar distinto. Nunca empieces dos signos igual; no abras con "Hoy…" ni con "La Luna…": empieza por una imagen, una pregunta, una sensación o lo más importante para ese signo. No repitas frases entre signos.
- Propón cosas pequeñas y realizables hoy (una conversación, una pausa, ordenar algo, una llamada, escribir tres líneas).
- Habla de tendencias e invitaciones ("es buen momento para…", "puede que notes…"), nunca de hechos seguros. No prometas dinero, pareja, embarazo ni éxito. En "dinero" habla de orden, gastos conscientes, valorar tu trabajo o pedir lo justo; nunca de invertir, apostar ni comprar o vender nada concreto.
- No des consejos médicos ni legales. En bienestar habla de descanso, movimiento suave, agua, naturaleza, respiración, límites.
- Frases neutras en cuanto al género siempre que puedas.
- Sin emojis, sin markdown, sin títulos.

Extensión por signo: "general" 60 a 90 palabras; "amor" 35 a 55; "trabajo" 35 a 55; "dinero" 20 a 35; "bienestar" 20 a 35; "momento" el mejor momento del día (mañana, mediodía, tarde o noche) con una razón corta, 8 a 16 palabras, por ejemplo "Por la tarde: tu mente se aclara y te cuesta menos decidir."; "cristal" un cristal o piedra y para qué acompaña hoy, 8 a 16 palabras; "afirmacion" una afirmación en primera persona de 6 a 14 palabras. "energia" puntúa de 1 a 5 cómo se presenta el día para amor, trabajo, dinero y bienestar; varía las puntuaciones entre signos y no pongas nunca todo a 5 ni todo a 1.
TXT;
}

function luna_horod_schema( $slugs ) {
	$props = array( 'sign' => array( 'type' => 'string', 'enum' => array_values( $slugs ) ) );
	foreach ( luna_horod_fields() as $f ) {
		$props[ $f ] = array( 'type' => 'string' );
	}
	$score           = array( 'type' => 'integer', 'enum' => array( 1, 2, 3, 4, 5 ) );
	$props['energia'] = array(
		'type'                 => 'object',
		'properties'           => array( 'amor' => $score, 'trabajo' => $score, 'dinero' => $score, 'bienestar' => $score ),
		'required'             => array( 'amor', 'trabajo', 'dinero', 'bienestar' ),
		'additionalProperties' => false,
	);
	return array(
		'type'                 => 'object',
		'properties'           => array(
			'intro' => array( 'type' => 'string' ),
			'signs' => array(
				'type'  => 'array',
				'items' => array(
					'type'                 => 'object',
					'properties'           => $props,
					'required'             => array_keys( $props ),
					'additionalProperties' => false,
				),
			),
		),
		'required'             => array( 'intro', 'signs' ),
		'additionalProperties' => false,
	);
}

/** Writes the next batch of signs for a day. Returns 'done', 'partial' or an error code. */
function luna_horod_write_batch( DateTimeImmutable $day ) {
	$key  = 'luna_horod_' . $day->format( 'Y-m-d' );
	$have = luna_horod_get( $day );
	if ( luna_horod_complete( $have ) ) {
		return 'done';
	}
	if ( get_transient( 'luna_horod_lock' ) ) {
		return 'locked';
	}
	set_transient( 'luna_horod_lock', 1, 5 * MINUTE_IN_SECONDS );
	if ( function_exists( 'set_time_limit' ) ) {
		@set_time_limit( 240 ); // phpcs:ignore WordPress.PHP.NoSilencedErrors
	}
	$have   = $have ? $have : array( 'day' => $day->format( 'Y-m-d' ), 'intro' => '', 'signs' => array(), 'cost' => 0 );
	$signs  = luna_astro_signs();
	$names  = array_keys( $signs );
	$todo   = array_slice( array_values( array_diff( $names, array_keys( $have['signs'] ) ) ), 0, LUNA_HOROD_BATCH );
	$sky    = luna_horod_sky( $day );
	$houses = array( 1 => 'identidad y cuerpo', 'dinero y recursos', 'comunicación y entorno', 'hogar y familia', 'creatividad, juego y romance', 'rutinas y salud', 'pareja y relaciones', 'intimidad y cambios profundos', 'viajes, estudios y creencias', 'vocación y metas', 'amistades y proyectos de grupo', 'descanso y mundo interior' );
	$idx    = array();
	foreach ( $signs as $k => $s ) {
		$idx[ $s['name'] ] = array_search( $k, $names, true );
	}

	$msg  = 'Día: ' . luna_horod_label( $day ) . ".\n";
	$msg .= "El cielo de hoy:\n- " . implode( "\n- ", luna_horod_sky_lines( $sky ) ) . "\n\n";
	$msg .= "Escribe solo estos signos, en este orden:\n";
	foreach ( $todo as $slug ) {
		$s     = $signs[ $slug ];
		$i     = array_search( $slug, $names, true );
		$where = array();
		foreach ( array_unique( array_filter( array( $sky['moon'], $sky['moon2'], $sky['sun'] ) ) ) as $sg ) {
			if ( isset( $idx[ $sg ] ) ) {
				$h       = ( ( $idx[ $sg ] - $i + 12 ) % 12 ) + 1;
				$where[] = 'para este signo, ' . $sg . ' toca ' . $houses[ $h ];
			}
		}
		$msg .= '- ' . $slug . ' (' . $s['name'] . ', ' . $s['element'] . ', regente ' . $s['ruler'] . ')' . ( $where ? ': ' . implode( '; ', $where ) : '' ) . "\n";
	}
	if ( $have['signs'] ) {
		$used = array();
		foreach ( $have['signs'] as $x ) {
			$used[] = '"' . implode( ' ', array_slice( preg_split( '/\s+/', $x['general'] ), 0, 8 ) ) . '…"';
		}
		$msg .= "\nOtros signos ya escritos empiezan así; no repitas esas aperturas ni sus ideas:\n" . implode( "\n", $used ) . "\n";
	}
	$msg .= "\n" . ( '' === $have['intro']
		? 'En "intro" escribe 40 a 60 palabras sobre la energía del día para todo el mundo.'
		: 'En "intro" deja una cadena vacía.' );

	$r = Luna_AI::json( luna_horod_system(), $msg, luna_horod_schema( $todo ), Luna_AI::MODEL_PAID, 'low', 9000 );
	delete_transient( 'luna_horod_lock' );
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
			$row = array_map( 'sanitize_textarea_field', array_intersect_key( $x, array_flip( luna_horod_fields() ) ) );
			$row['energia'] = array();
			foreach ( array( 'amor', 'trabajo', 'dinero', 'bienestar' ) as $k ) {
				$row['energia'][ $k ] = max( 1, min( 5, (int) ( $x['energia'][ $k ] ?? 3 ) ) );
			}
			$have['signs'][ $x['sign'] ] = $row;
		}
	}
	$have['cost']   += $r['cost'];
	$have['updated'] = time();
	update_option( $key, $have, false );
	return luna_horod_complete( $have ) ? 'done' : 'partial';
}

/** Cron: while passes are active, keep today ready and write tomorrow from 17:00. */
function luna_horod_tick() {
	if ( ! luna_horod_active_count() && ! get_option( 'luna_horod_always' ) ) {
		return;
	}
	$targets = array( luna_horod_day( 0 ) );
	$now     = new DateTimeImmutable( 'now', wp_timezone() );
	if ( (int) $now->format( 'G' ) >= 17 ) {
		$targets[] = luna_horod_day( 1 );
	}
	foreach ( $targets as $day ) {
		if ( luna_horod_complete( luna_horod_get( $day ) ) ) {
			continue;
		}
		$fails = (int) get_transient( 'luna_horod_fails_' . $day->format( 'Ymd' ) );
		if ( $fails >= 6 ) {
			return;
		}
		$r = luna_horod_write_batch( $day );
		if ( 'partial' === $r ) {
			wp_schedule_single_event( time() + 60, 'luna_horod_tick' );
		} elseif ( 'done' === $r ) {
			wp_schedule_single_event( time() + 60, 'luna_horod_tick' ); // maybe tomorrow next
		} elseif ( 'locked' !== $r ) {
			set_transient( 'luna_horod_fails_' . $day->format( 'Ymd' ), $fails + 1, 6 * HOUR_IN_SECONDS );
		}
		return; // one batch per run
	}
	delete_option( 'luna_horod_' . luna_horod_day( -10 )->format( 'Y-m-d' ) );
}
add_action( 'luna_horod_tick', 'luna_horod_tick' );
add_action( 'luna_horod_daily', 'luna_horod_reminders' );
add_action( 'init', function () {
	if ( ! wp_next_scheduled( 'luna_horod_tick' ) ) {
		wp_schedule_event( time() + 180, 'hourly', 'luna_horod_tick' );
	}
	if ( ! wp_next_scheduled( 'luna_horod_daily' ) ) {
		wp_schedule_event( time() + 600, 'daily', 'luna_horod_daily' );
	}
} );

/** Admin: GET/POST /wp-json/luna/v1/admin/horoscopo-diario { day: 0|1, reset } and POST { grant_user, days }. */
add_action( 'rest_api_init', function () {
	register_rest_route(
		'luna/v1',
		'/admin/horoscopo-diario',
		array(
			'methods'             => array( 'GET', 'POST' ),
			'permission_callback' => function () { return current_user_can( 'manage_options' ); },
			'callback'            => function ( WP_REST_Request $req ) {
				$day = luna_horod_day( (int) $req->get_param( 'day' ) );
				if ( $req->get_param( 'reset' ) ) {
					delete_option( 'luna_horod_' . $day->format( 'Y-m-d' ) );
					delete_transient( 'luna_horod_lock' );
				}
				$res = 'POST' === $req->get_method() ? luna_horod_write_batch( $day ) : 'status';
				$d   = luna_horod_get( $day );
				return array(
					'day'    => $day->format( 'Y-m-d' ),
					'result' => $res,
					'signs'  => $d ? array_keys( $d['signs'] ) : array(),
					'intro'  => $d ? $d['intro'] : '',
					'cost'   => $d ? round( $d['cost'], 4 ) : 0,
					'active' => luna_horod_active_count(),
					'sky'    => luna_horod_sky_lines( luna_horod_sky( $day ) ),
				);
			},
		)
	);
} );

/* ---------- pages ---------- */

function luna_horod_route( $rest ) {
	$signs = luna_astro_signs();
	$home  = Luna_Practica::url( 'horoscopo/diario' );
	$crumb = array( array( 'Horóscopo semanal', Luna_Practica::url( 'horoscopo' ) ), array( 'Horóscopo diario', $home ) );
	// Member pages change every day and per person: never cache them.
	nocache_headers();
	do_action( 'litespeed_control_set_nocache', 'luminanima daily horoscope' );
	if ( '' === $rest ) {
		return array(
			'title'       => 'Horóscopo diario completo para tu signo',
			'description' => 'Tu horóscopo de cada día: amor, trabajo, dinero, bienestar, el mejor momento del día, un cristal y una afirmación, escrito con la Luna real de hoy. Desde 2,99 € al mes, sin renovación automática.',
			'canonical'   => $home,
			'crumbs'      => Luna_Practica::crumbs( $crumb ),
			'schema'      => array(),
			'render'      => 'luna_horod_render',
			'slug'        => '',
		);
	}
	if ( ! isset( $signs[ $rest ] ) ) {
		return null;
	}
	$s = $signs[ $rest ];
	$u = Luna_Practica::url( 'horoscopo/diario/' . $rest );
	$crumb[] = array( $s['name'], $u );
	return array(
		'title'       => 'Horóscopo diario de ' . $s['name'],
		'description' => 'Horóscopo de hoy para ' . $s['name'] . ': amor, trabajo, dinero, bienestar, tu mejor momento del día, un cristal y una afirmación.',
		'canonical'   => $u,
		'crumbs'      => Luna_Practica::crumbs( $crumb ),
		'schema'      => array(),
		'render'      => 'luna_horod_render',
		'slug'        => $rest,
	);
}

function luna_horod_dots( $n ) {
	$out = '<span class="ld-dots" role="img" aria-label="' . esc_attr( $n . ' de 5' ) . '">';
	for ( $i = 1; $i <= 5; $i++ ) {
		$out .= '<i class="' . ( $i <= $n ? 'on' : '' ) . '"></i>';
	}
	return $out . '</span>';
}

function luna_horod_pricing( $sign = '' ) {
	$passes = luna_horod_passes();
	if ( ! $passes ) {
		return '<p>Muy pronto podrás activar tu pase.</p>';
	}
	$checkout = wc_get_checkout_url();
	$best     = count( $passes ) - 1;
	$out      = '<div class="ld-prices" id="pases">';
	foreach ( $passes as $i => $p ) {
		$days  = luna_horod_pass_days( $p );
		$per   = $days ? (float) $p->get_price() / max( 1, round( $days / 30 ) ) : 0;
		$label = $days >= 360 ? '1 año' : ( $days >= 85 ? '3 meses' : '1 mes' );
		$out  .= '<div class="ld-price' . ( $i === $best ? ' is-best' : '' ) . '">'
			. ( $i === $best ? '<span class="ld-badge">El mejor precio</span>' : '' )
			. '<p class="lp-kicker">' . esc_html( $label ) . '</p>'
			. '<p class="ld-amount">' . wp_kses_post( wc_price( $p->get_price() ) ) . '</p>'
			. ( $days > 31 ? '<p class="ld-per">' . wp_kses_post( wc_price( $per ) ) . ' al mes</p>' : '<p class="ld-per">' . esc_html( $days ) . ' días de horóscopo</p>' )
			. '<a class="lp-btn" href="' . esc_url( add_query_arg( 'add-to-cart', $p->get_id(), $checkout ) ) . '">Activar ' . esc_html( $label ) . '</a>'
			. '</div>';
	}
	$out .= '</div>';
	$out .= '<p class="ld-small">Pago único: el pase <strong>no se renueva solo</strong> y te avisamos por correo antes de que termine. Al comprar se crea tu cuenta con tu correo. ¿Ya tienes pase? <a href="' . esc_url( luna_horod_login_url( $sign ) ) . '">Inicia sesión</a>.</p>';
	return $out;
}

function luna_horod_render( $page ) {
	$signs  = luna_astro_signs();
	$slug   = $page['slug'];
	$access = luna_horod_access();
	$offset = ( $access && isset( $_GET['dia'] ) && 'manana' === $_GET['dia'] ) ? 1 : 0; // phpcs:ignore WordPress.Security.NonceVerification
	$day    = luna_horod_day( $offset );
	$d      = luna_horod_get( $day );
	$ready  = luna_horod_complete( $d );
	$sky    = luna_horod_sky( $day );
	$s      = $slug ? $signs[ $slug ] : null;
	$h      = ( $slug && $d && isset( $d['signs'][ $slug ] ) ) ? $d['signs'][ $slug ] : null;
	$tom    = luna_horod_complete( luna_horod_get( luna_horod_day( 1 ) ) );
	$base   = Luna_Practica::url( 'horoscopo/diario' . ( $slug ? '/' . $slug : '' ) );
	ob_start();
	?>
	<header class="lp-hero lp-hero--ritual">
		<div>
			<p class="lp-kicker">Horóscopo diario · <?php echo esc_html( ucfirst( luna_horod_label( $day ) ) ); ?></p>
			<h1><?php echo $s ? 'Horóscopo diario de ' . esc_html( $s['name'] ) : 'Horóscopo diario completo'; ?></h1>
			<p class="lp-lead">
				<?php
				if ( $access && $h ) {
					echo esc_html( $h['general'] );
				} elseif ( $access ) {
					echo $ready || ! $slug ? 'Elige tu signo para leer tu día completo.' : 'Estamos escribiendo el horóscopo de hoy. Vuelve en unos minutos.';
				} else {
					echo 'Cada mañana, tu día completo: amor, trabajo, dinero, bienestar, tu mejor momento, un cristal y una afirmación. Escrito con la Luna real de hoy.';
				}
				?>
			</p>
			<?php if ( $access ) : ?>
				<p class="ld-tabs">
					<a class="<?php echo 0 === $offset ? 'is-on' : ''; ?>" href="<?php echo esc_url( $base ); ?>">Hoy</a>
					<?php if ( $tom ) : ?><a class="<?php echo 1 === $offset ? 'is-on' : ''; ?>" href="<?php echo esc_url( add_query_arg( 'dia', 'manana', $base ) ); ?>">Mañana</a><?php endif; ?>
				</p>
			<?php endif; ?>
		</div>
		<div class="lp-moon-today lp-datebox <?php echo $s ? 'la-sign-box la-el-' . esc_attr( sanitize_title( $s['element'] ) ) : 'la-hero-wheel'; ?>">
			<span class="lp-stars" aria-hidden="true"></span>
			<?php
			if ( $s ) {
				echo luna_astro_glyph( $s['glyph'] ); // phpcs:ignore WordPress.Security.EscapeOutput
				echo '<div><p class="lp-kicker">' . esc_html( $s['element'] ) . '</p><p class="lp-moon-name">' . esc_html( $s['dates'] ) . '</p></div>';
			} else {
				echo luna_astro_mini_wheel(); // phpcs:ignore WordPress.Security.EscapeOutput
			}
			?>
		</div>
	</header>

	<?php if ( $access && $h ) : ?>
		<section class="lp-section ld-energy">
			<h2>La energía de tu día</h2>
			<ul>
				<?php foreach ( array( 'amor' => 'Amor', 'trabajo' => 'Trabajo', 'dinero' => 'Dinero', 'bienestar' => 'Bienestar' ) as $k => $label ) : ?>
					<li><span><?php echo esc_html( $label ); ?></span><?php echo luna_horod_dots( (int) ( $h['energia'][ $k ] ?? 3 ) ); // phpcs:ignore WordPress.Security.EscapeOutput ?></li>
				<?php endforeach; ?>
			</ul>
		</section>
		<div class="lp-two">
			<section class="lp-section"><h2>Amor</h2><p><?php echo esc_html( $h['amor'] ); ?></p></section>
			<section class="lp-section"><h2>Trabajo</h2><p><?php echo esc_html( $h['trabajo'] ); ?></p></section>
		</div>
		<div class="lp-two">
			<section class="lp-section"><h2>Dinero</h2><p><?php echo esc_html( $h['dinero'] ); ?></p></section>
			<section class="lp-section"><h2>Bienestar</h2><p><?php echo esc_html( $h['bienestar'] ); ?></p></section>
		</div>
		<div class="lp-two">
			<section class="lp-section"><h2>Tu mejor momento</h2><p><?php echo esc_html( $h['momento'] ); ?></p></section>
			<section class="lp-section"><h2>Tu cristal de hoy</h2><p><?php echo esc_html( $h['cristal'] ); ?></p></section>
		</div>
		<section class="lp-section lp-box">
			<span class="lp-stars" aria-hidden="true"></span>
			<p class="lp-kicker">Tu afirmación de hoy</p>
			<p class="lh-advice"><?php echo esc_html( $h['afirmacion'] ); ?></p>
		</section>
	<?php elseif ( ! $access ) : ?>
		<section class="lp-section ld-locked">
			<h2><?php echo $s ? 'El día completo de ' . esc_html( $s['name'] ) : 'Qué incluye cada día'; ?></h2>
			<?php if ( $h ) : ?>
				<p class="ld-teaser"><?php echo esc_html( luna_horo_words( $h['general'], 22 ) ); ?></p>
			<?php endif; ?>
			<ul class="ld-includes">
				<li><strong>Tu día</strong> en general, con la Luna real de hoy</li>
				<li><strong>Amor</strong>, <strong>trabajo</strong> y <strong>dinero</strong></li>
				<li><strong>Bienestar</strong>: cómo cuidarte hoy</li>
				<li>La <strong>energía del día</strong> en cuatro áreas, de 1 a 5</li>
				<li>Tu <strong>mejor momento</strong> del día</li>
				<li>Un <strong>cristal</strong> que te acompaña y una <strong>afirmación</strong></li>
				<li>El horóscopo de <strong>mañana</strong>, desde la tarde anterior</li>
				<li><strong>Los 12 signos</strong> incluidos: el tuyo, tu ascendente y los de tu gente</li>
			</ul>
		</section>
		<section class="lp-section lp-box">
			<span class="lp-stars" aria-hidden="true"></span>
			<h2>Activa tu horóscopo diario</h2>
			<?php echo luna_horod_pricing( $slug ); // phpcs:ignore WordPress.Security.EscapeOutput ?>
		</section>
	<?php endif; ?>

	<?php if ( ! $slug || ( $access && ! $h ) ) : ?>
		<?php if ( $access && $d && $d['intro'] ) : ?>
			<section class="lp-section"><h2>La energía de hoy</h2><p><?php echo esc_html( $d['intro'] ); ?></p></section>
		<?php endif; ?>
		<section class="lp-section"><h2>Elige tu signo</h2><?php echo luna_astro_signs_grid( $slug, 'horoscopo/diario' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></section>
	<?php endif; ?>

	<section class="lp-section"><h2>El cielo de hoy</h2><ul class="lp-prompts"><?php foreach ( luna_horod_sky_lines( $sky ) as $l ) { echo '<li>' . esc_html( $l ) . '</li>'; } ?></ul></section>

	<?php if ( $slug ) : ?>
		<section class="lp-section"><h2>Otros signos</h2><?php echo luna_astro_signs_grid( $slug, 'horoscopo/diario' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></section>
	<?php endif; ?>

	<section class="lp-section la-cta">
		<h2>¿Prefieres leerlo por semanas?</h2>
		<p>El horóscopo semanal de los 12 signos sigue siendo gratis.</p>
		<p><a class="lp-btn" href="<?php echo esc_url( Luna_Practica::url( 'horoscopo' . ( $slug ? '/' . $slug : '' ) ) ); ?>">Ver el horóscopo semanal</a></p>
	</section>
	<p class="lp-note">El horóscopo es, para nosotros, una invitación a reflexionar, no una predicción. Se escribe cada día con ayuda de inteligencia artificial a partir de las posiciones reales de la Luna y los planetas, y no sustituye ningún consejo profesional.</p>
	<?php
	return ob_get_clean();
}

/** Promo box for the weekly pages. */
function luna_horod_promo( $slug = '' ) {
	if ( ! luna_horod_passes() ) {
		return '';
	}
	$url = Luna_Practica::url( 'horoscopo/diario' . ( $slug ? '/' . $slug : '' ) );
	return '<section class="lp-section lp-box ld-promo"><span class="lp-stars" aria-hidden="true"></span>'
		. '<p class="lp-kicker">Nuevo · Horóscopo diario</p>'
		. '<h2>Tu día completo, cada mañana</h2>'
		. '<p>Amor, trabajo, dinero y bienestar, la energía del día de 1 a 5, tu mejor momento, un cristal y una afirmación, para <strong>los 12 signos</strong>. Desde <strong>2,99 € al mes</strong>, sin renovación automática.</p>'
		. '<p><a class="lp-btn" href="' . esc_url( $url ) . '">Leer mi horóscopo de hoy</a></p></section>';
}
