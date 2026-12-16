<?php
defined( 'ABSPATH' ) || exit;

/**
 * Moon phases (Jean Meeus, Astronomical Algorithms, ch. 49). Accurate to about a minute,
 * which is plenty for a ritual calendar. All times are Unix timestamps (UTC).
 */
class Luna_Moon {

	const SYNODIC = 29.530588861;

	/** Phase codes: 0 new, 1 first quarter, 2 full, 3 last quarter. */
	const NAMES = array( 'Luna nueva', 'Cuarto creciente', 'Luna llena', 'Cuarto menguante' );
	const SLUGS = array( 'luna-nueva', 'cuarto-creciente', 'luna-llena', 'cuarto-menguante' );

	/** Time of the phase for lunation number k (k = 0 is the new moon of 6 Jan 2000). */
	public static function phase_time( $k, $phase ) {
		$k  = $k + $phase / 4;
		$t  = $k / 1236.85;
		$t2 = $t * $t;
		$t3 = $t2 * $t;
		$t4 = $t3 * $t;
		$jde = 2451550.09766 + 29.530588861 * $k + 0.00015437 * $t2 - 0.000000150 * $t3 + 0.00000000073 * $t4;
		$e   = 1 - 0.002516 * $t - 0.0000074 * $t2;
		$r   = M_PI / 180;
		$m   = ( 2.5534 + 29.10535670 * $k - 0.0000014 * $t2 - 0.00000011 * $t3 ) * $r;
		$mp  = ( 201.5643 + 385.81693528 * $k + 0.0107582 * $t2 + 0.00001238 * $t3 - 0.000000058 * $t4 ) * $r;
		$f   = ( 160.7108 + 390.67050284 * $k - 0.0016118 * $t2 - 0.00000227 * $t3 + 0.000000011 * $t4 ) * $r;
		$om  = ( 124.7746 - 1.56375588 * $k + 0.0020672 * $t2 + 0.00000215 * $t3 ) * $r;

		if ( 0 === $phase || 2 === $phase ) {
			$c = 0 === $phase
				? array( -0.40720, 0.17241, 0.01608, 0.01039, 0.00739, -0.00514, 0.00208 )
				: array( -0.40614, 0.17302, 0.01614, 0.01043, 0.00734, -0.00515, 0.00209 );
			$corr = $c[0] * sin( $mp ) + $c[1] * $e * sin( $m ) + $c[2] * sin( 2 * $mp ) + $c[3] * sin( 2 * $f )
				+ $c[4] * $e * sin( $mp - $m ) + $c[5] * $e * sin( $mp + $m ) + $c[6] * $e * $e * sin( 2 * $m )
				- 0.00111 * sin( $mp - 2 * $f ) - 0.00057 * sin( $mp + 2 * $f ) + 0.00056 * $e * sin( 2 * $mp + $m )
				- 0.00042 * sin( 3 * $mp ) + 0.00042 * $e * sin( $m + 2 * $f ) + 0.00038 * $e * sin( $m - 2 * $f )
				- 0.00024 * $e * sin( 2 * $mp - $m ) - 0.00017 * sin( $om ) - 0.00007 * sin( $mp + 2 * $m )
				+ 0.00004 * sin( 2 * $mp - 2 * $f ) + 0.00004 * sin( 3 * $m ) + 0.00003 * sin( $mp + $m - 2 * $f )
				+ 0.00003 * sin( 2 * $mp + 2 * $f ) - 0.00003 * sin( $mp + $m + 2 * $f ) + 0.00003 * sin( $mp - $m + 2 * $f )
				- 0.00002 * sin( $mp - $m - 2 * $f ) - 0.00002 * sin( 3 * $mp + $m ) + 0.00002 * sin( 4 * $mp );
		} else {
			$corr = -0.62801 * sin( $mp ) + 0.17172 * $e * sin( $m ) - 0.01183 * $e * sin( $mp + $m ) + 0.00862 * sin( 2 * $mp )
				+ 0.00804 * sin( 2 * $f ) + 0.00454 * $e * sin( $mp - $m ) + 0.00204 * $e * $e * sin( 2 * $m )
				- 0.00180 * sin( $mp - 2 * $f ) - 0.00070 * sin( $mp + 2 * $f ) - 0.00040 * sin( 3 * $mp )
				- 0.00034 * $e * sin( 2 * $mp - $m ) + 0.00032 * $e * sin( $m + 2 * $f ) + 0.00032 * $e * sin( $m - 2 * $f )
				- 0.00028 * $e * $e * sin( $mp + 2 * $m ) + 0.00027 * $e * sin( 2 * $mp + $m ) - 0.00017 * sin( $om )
				- 0.00005 * sin( $mp - $m - 2 * $f ) + 0.00004 * sin( 2 * $mp + 2 * $f ) - 0.00004 * sin( $mp + $m + 2 * $f )
				+ 0.00004 * sin( $mp - 2 * $m ) + 0.00003 * sin( $mp + $m - 2 * $f ) + 0.00003 * sin( 3 * $m )
				+ 0.00002 * sin( 2 * $mp - 2 * $f ) + 0.00002 * sin( $mp - $m + 2 * $f ) - 0.00002 * sin( 3 * $mp + $m );
			$w = 0.00306 - 0.00038 * $e * cos( $m ) + 0.00026 * cos( $mp ) - 0.00002 * cos( $mp - $m )
				+ 0.00002 * cos( $mp + $m ) + 0.00002 * cos( 2 * $f );
			$corr += 1 === $phase ? $w : -$w;
		}
		$jde += $corr;
		// JDE is Terrestrial Time; about 70 s ahead of UTC in this era.
		return (int) round( ( $jde - 2440587.5 ) * 86400 - 70 );
	}

	/** Lunation number of the last new moon at or before $ts. */
	private static function k_before( $ts ) {
		$k = (int) floor( ( ( $ts / 86400 + 2440587.5 ) - 2451550.09766 ) / self::SYNODIC );
		while ( self::phase_time( $k + 1, 0 ) <= $ts ) {
			$k++;
		}
		while ( self::phase_time( $k, 0 ) > $ts ) {
			$k--;
		}
		return $k;
	}

	/** Every phase between two timestamps: list of array( 'phase' => 0..3, 'ts' => int ). */
	public static function phases_between( $from, $to ) {
		$out = array();
		for ( $k = self::k_before( $from ); ; $k++ ) {
			for ( $p = 0; $p < 4; $p++ ) {
				$ts = self::phase_time( $k, $p );
				if ( $ts > $to ) {
					return $out;
				}
				if ( $ts >= $from ) {
					$out[] = array( 'phase' => $p, 'ts' => $ts );
				}
			}
		}
	}

	/** The next time each phase happens after $ts, in date order. */
	public static function upcoming( $ts, $count = 4 ) {
		return array_slice( self::phases_between( $ts, $ts + 40 * 86400 ), 0, $count );
	}

	/** The moon right now: age in days, lit fraction, and the name of the phase in everyday words. */
	public static function now( $ts ) {
		$k     = self::k_before( $ts );
		$new   = self::phase_time( $k, 0 );
		$next  = self::phase_time( $k + 1, 0 );
		$age   = ( $ts - $new ) / 86400;
		$frac  = ( $ts - $new ) / ( $next - $new );
		$lit   = ( 1 - cos( 2 * M_PI * $frac ) ) / 2;
		$quart = array();
		for ( $p = 0; $p < 4; $p++ ) {
			$quart[ $p ] = self::phase_time( $k, $p );
		}
		$quart[4] = $next;
		$day      = 86400;
		// A principal phase "is today" within about 18 h either side of its moment.
		foreach ( $quart as $p => $t ) {
			if ( abs( $ts - $t ) < 0.75 * $day ) {
				$code = $p % 4;
				return array( 'age' => $age, 'lit' => $lit, 'frac' => $frac, 'code' => $code, 'name' => self::NAMES[ $code ], 'slug' => self::SLUGS[ $code ], 'waxing' => $frac < 0.5 );
			}
		}
		if ( $ts < $quart[1] ) {
			$name = 'Luna creciente';
			$slug = 'luna-nueva';
		} elseif ( $ts < $quart[2] ) {
			$name = 'Gibosa creciente';
			$slug = 'cuarto-creciente';
		} elseif ( $ts < $quart[3] ) {
			$name = 'Gibosa menguante';
			$slug = 'luna-llena';
		} else {
			$name = 'Luna menguante';
			$slug = 'cuarto-menguante';
		}
		return array( 'age' => $age, 'lit' => $lit, 'frac' => $frac, 'code' => -1, 'name' => $name, 'slug' => $slug, 'waxing' => $frac < 0.5 );
	}

	/**
	 * An SVG of the moon lit by $frac of its cycle (0 new, 0.5 full), as seen from the northern hemisphere.
	 */
	public static function svg( $frac, $size = 120, $label = '' ) {
		$r     = 50;
		$c     = cos( 2 * M_PI * $frac ); // 1 new, -1 full
		$rx    = abs( $c ) * $r;
		$right = $frac < 0.5; // waxing: lit on the right
		// lit area: one half-disc plus or minus an ellipse
		$sweep_outer = $right ? 1 : 0;
		$sweep_inner = ( $c > 0 ) === $right ? 0 : 1;
		$d = sprintf( 'M50,0 A50,50 0 0,%d 50,100 A%.2f,50 0 0,%d 50,0 Z', $sweep_outer, $rx, $sweep_inner );
		$id = 'm' . substr( md5( $frac . $size ), 0, 6 );
		return '<svg class="lp-moon" width="' . (int) $size . '" height="' . (int) $size . '" viewBox="-4 -4 108 108" role="img" aria-label="' . esc_attr( $label ) . '">'
			. '<defs><radialGradient id="' . $id . '" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fff8e1"/><stop offset="1" stop-color="#e7cf8f"/></radialGradient></defs>'
			. '<circle cx="50" cy="50" r="50" fill="#3a2f55"/>'
			. ( $frac > 0.005 && $frac < 0.995 ? '<path d="' . $d . '" fill="url(#' . $id . ')"/>' : '' )
			. '<circle cx="50" cy="50" r="50" fill="none" stroke="#d6af5b" stroke-opacity=".5" stroke-width="1.2"/></svg>';
	}

	/**
	 * Solstices and equinoxes (Meeus ch. 27). $i: 0 March equinox, 1 June solstice, 2 September equinox, 3 December solstice.
	 * Returns a Unix timestamp (UT, about a minute of accuracy).
	 */
	public static function season( $year, $i ) {
		$y = ( $year - 2000 ) / 1000;
		$c = array(
			array( 2451623.80984, 365242.37404, 0.05169, -0.00411, -0.00057 ),
			array( 2451716.56767, 365241.62603, 0.00325, 0.00888, -0.00030 ),
			array( 2451810.21715, 365242.01767, -0.11575, 0.00337, 0.00078 ),
			array( 2451900.05952, 365242.74049, -0.06223, -0.00823, 0.00032 ),
		);
		$k   = $c[ $i ];
		$jd0 = $k[0] + $k[1] * $y + $k[2] * $y * $y + $k[3] * pow( $y, 3 ) + $k[4] * pow( $y, 4 );
		$t   = ( $jd0 - 2451545.0 ) / 36525;
		$w   = deg2rad( 35999.373 * $t - 2.47 );
		$dl  = 1 + 0.0334 * cos( $w ) + 0.0007 * cos( 2 * $w );
		$a   = array( 485, 203, 199, 182, 156, 136, 77, 74, 70, 58, 52, 50, 45, 44, 29, 18, 17, 16, 14, 12, 12, 12, 9, 8 );
		$b   = array( 324.96, 337.23, 342.08, 27.85, 73.14, 171.52, 222.54, 296.72, 243.58, 119.81, 297.17, 21.02, 247.54, 325.15, 60.93, 155.12, 288.79, 198.04, 199.76, 95.39, 287.11, 320.81, 227.73, 15.45 );
		$cc  = array( 1934.136, 32964.467, 20.186, 445267.112, 45036.886, 22518.443, 65928.934, 3034.906, 9037.513, 33718.147, 150.678, 2281.226, 29929.562, 31555.956, 4443.417, 67555.328, 4562.452, 62894.029, 31436.921, 14577.848, 31931.756, 34777.259, 1222.114, 16859.074 );
		$sum = 0;
		foreach ( $a as $n => $amp ) {
			$sum += $amp * cos( deg2rad( $b[ $n ] + $cc[ $n ] * $t ) );
		}
		$jde = $jd0 + 0.00001 * $sum / $dl;
		return (int) round( ( $jde - 2440587.5 ) * 86400 - 70 );
	}
}
