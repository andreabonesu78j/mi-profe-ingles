<?php
/**
 * /espiritualidad/ hub: "Espiritualidad práctica". Server-rendered, no JavaScript.
 * Words live in includes/hub-content.php. Madame Luna's tarot landing is at /espiritualidad/tarot/.
 */
defined( 'ABSPATH' ) || exit;

$c        = luna_hub_content();
$base     = home_url( '/' . LUNA_BASE . '/' );
$u        = function ( $path ) use ( $base ) {
	return esc_url( $base . ( $path ? trailingslashit( $path ) : '' ) );
};
$portrait = Luna_App::portrait();
$cards    = Luna_Repo::cards();
$icons    = array(
	'cards'  => '<rect x="3" y="5" width="11" height="16" rx="2" transform="rotate(-8 8.5 13)"/><rect x="10" y="3" width="11" height="16" rx="2" transform="rotate(8 15.5 11)"/>',
	'sun'    => '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
	'star'   => '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
	'orbit'  => '<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-25 12 12)"/><circle cx="20" cy="6.5" r="1.2"/>',
	'sprout' => '<path d="M7 20h10M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8zM14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>',
	'flame'  => '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>',
);
$ico = function ( $name, $size = 24 ) use ( $icons ) {
	return '<svg class="ico" width="' . (int) $size . '" height="' . (int) $size . '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' . $icons[ $name ] . '</svg>';
};
$fan = array( 0, 17, 9 ); // El Loco, La Estrella, El Ermitaño

$ld = array(
	array(
		'@context'    => 'https://schema.org',
		'@type'       => 'CollectionPage',
		'name'        => LUNA_HUB_TITLE,
		'description' => LUNA_HUB_DESC,
		'url'         => $base,
		'inLanguage'  => 'es',
		'isPartOf'    => array( '@type' => 'WebSite', 'name' => 'Luminanima', 'url' => home_url( '/' ) ),
		'hasPart'     => array_values(
			array_map(
				function ( $p ) use ( $base ) {
					return array( '@type' => 'WebPage', 'name' => $p[2], 'url' => $base . $p[0] . '/' );
				},
				array_filter( $c['paths'], function ( $p ) { return null !== $p[0]; } )
			)
		),
	),
	array(
		'@context'        => 'https://schema.org',
		'@type'           => 'BreadcrumbList',
		'itemListElement' => array(
			array( '@type' => 'ListItem', 'position' => 1, 'name' => 'Inicio', 'item' => home_url( '/' ) ),
			array( '@type' => 'ListItem', 'position' => 2, 'name' => 'Espiritualidad', 'item' => $base ),
		),
	),
	array(
		'@context'   => 'https://schema.org',
		'@type'      => 'FAQPage',
		'mainEntity' => array_map(
			function ( $q ) {
				return array( '@type' => 'Question', 'name' => $q[0], 'acceptedAnswer' => array( '@type' => 'Answer', 'text' => $q[1] ) );
			},
			$c['faq']
		),
	),
);
?>
<div class="shell landing hub">
	<a class="skip" href="#luna-main">Saltar al contenido</a>
	<header class="top">
		<a class="brand" href="<?php echo esc_url( home_url( '/' ) ); ?>">
			<?php echo $ico( 'sun', 20 ); // phpcs:ignore WordPress.Security.EscapeOutput ?>
			<span>Luminanima</span>
		</a>
		<nav class="tabs-top" aria-label="Espiritualidad">
			<a href="<?php echo $u( '' ); ?>" aria-current="page">Espiritualidad</a>
			<a href="<?php echo $u( 'tarot' ); ?>">Tarot</a>
			<a href="<?php echo $u( 'carta-del-dia' ); ?>">Carta del día</a>
			<a href="<?php echo $u( 'cartas' ); ?>">Las 78 cartas</a>
		</nav>
		<a class="back-site" href="<?php echo esc_url( home_url( '/' ) ); ?>">Volver a la tienda</a>
	</header>

	<main id="luna-main" class="lp">
		<nav class="crumbs" aria-label="Ruta"><a href="<?php echo esc_url( home_url( '/' ) ); ?>">Inicio</a> <span aria-hidden="true">›</span> <span>Espiritualidad</span></nav>

		<section class="hub-hero">
			<div>
				<p class="eyebrow"><?php echo esc_html( $c['eyebrow'] ); ?></p>
				<h1><?php echo esc_html( $c['h1'] ); ?></h1>
				<p class="lp-lead"><?php echo esc_html( $c['lead'] ); ?></p>
				<div class="row">
					<a class="btn primary lg" href="<?php echo $u( 'carta-del-dia' ); ?>"><?php echo esc_html( $c['cta1'] ); ?></a>
					<a class="btn secondary lg" href="<?php echo $u( 'preguntar' ); ?>"><?php echo esc_html( $c['cta2'] ); ?></a>
				</div>
			</div>
			<div class="hub-fan" aria-hidden="true">
				<?php foreach ( $fan as $i => $id ) : ?>
					<img class="tcard" src="<?php echo esc_url( $cards[ $id ]['img'] ); ?>" alt="" width="350" height="600" <?php echo 0 === $i ? 'fetchpriority="high"' : 'loading="lazy"'; ?>>
				<?php endforeach; ?>
			</div>
		</section>

		<section class="lp-section hub-luna velvet" aria-labelledby="hub-luna-h">
			<?php if ( $portrait['src'] ) : ?>
				<figure class="hub-portrait">
					<img src="<?php echo esc_url( $portrait['src'] ); ?>" <?php if ( $portrait['srcset'] ) : ?>srcset="<?php echo esc_attr( $portrait['srcset'] ); ?>" sizes="(max-width: 700px) 60vw, 280px"<?php endif; ?> alt="Retrato de Madame Luna, la tarotista de Luminanima" width="<?php echo (int) $portrait['w']; ?>" height="<?php echo (int) $portrait['h']; ?>" loading="lazy">
					<figcaption>Imagen ilustrativa</figcaption>
				</figure>
			<?php endif; ?>
			<div>
				<p class="badge-on">Disponible</p>
				<h2 id="hub-luna-h"><?php echo esc_html( $c['luna_h2'] ); ?></h2>
				<p><?php echo esc_html( $c['luna_text'] ); ?></p>
				<ul class="hub-links">
					<?php foreach ( $c['luna_links'] as $i => $l ) : ?>
						<li><a class="btn <?php echo 0 === $i ? 'primary' : 'secondary'; ?>" href="<?php echo $u( $l[0] ); ?>"><?php echo esc_html( $l[1] ); ?></a></li>
					<?php endforeach; ?>
				</ul>
			</div>
		</section>

		<section class="lp-section" aria-labelledby="hub-paths-h">
			<h2 id="hub-paths-h"><?php echo esc_html( $c['paths_h2'] ); ?></h2>
			<p class="muted"><?php echo esc_html( $c['paths_lead'] ); ?></p>
			<ul class="hub-paths">
				<?php foreach ( $c['paths'] as $p ) : ?>
					<li class="<?php echo $p[0] ? 'on' : 'soon'; ?>">
						<?php if ( $p[0] ) : ?><a href="<?php echo $u( $p[0] ); ?>"><?php else : ?><div><?php endif; ?>
							<span class="hub-ico"><?php echo $ico( $p[1] ); // phpcs:ignore WordPress.Security.EscapeOutput ?></span>
							<h3><?php echo esc_html( $p[2] ); ?></h3>
							<p><?php echo esc_html( $p[3] ); ?></p>
							<span class="hub-state"><?php echo $p[0] ? 'Entrar →' : esc_html( $c['soon'] ); ?></span>
						<?php echo $p[0] ? '</a>' : '</div>'; ?>
					</li>
				<?php endforeach; ?>
			</ul>
		</section>

		<section class="lp-section" aria-labelledby="hub-values-h">
			<h2 id="hub-values-h"><?php echo esc_html( $c['values_h2'] ); ?></h2>
			<ul class="hub-values">
				<?php foreach ( $c['values'] as $v ) : ?>
					<li><h3><?php echo esc_html( $v[0] ); ?></h3><p><?php echo esc_html( $v[1] ); ?></p></li>
				<?php endforeach; ?>
			</ul>
		</section>

		<section class="lp-section lp-faq">
			<h2><?php echo esc_html( $c['faq_h2'] ); ?></h2>
			<?php foreach ( $c['faq'] as $q ) : ?>
				<details>
					<summary><?php echo esc_html( $q[0] ); ?></summary>
					<p><?php echo esc_html( $q[1] ); ?></p>
				</details>
			<?php endforeach; ?>
		</section>

		<section class="lp-section velvet lp-final">
			<img class="tcard sm" src="<?php echo esc_url( LUNA_URL . 'assets/cards/reverso.webp' ); ?>" alt="" width="350" height="600" loading="lazy">
			<div>
				<h2><?php echo esc_html( $c['final_h2'] ); ?></h2>
				<p><?php echo esc_html( $c['final_text'] ); ?></p>
				<a class="btn primary lg" href="<?php echo $u( 'carta-del-dia' ); ?>"><?php echo esc_html( $c['final_cta'] ); ?></a>
			</div>
		</section>
	</main>

	<footer class="foot">
		<p>Estas prácticas acompañan tu bienestar; no sustituyen la ayuda médica, psicológica, legal ni financiera.</p>
		<p>Ilustraciones de las cartas: Pamela Colman Smith (1909), dominio público. Marco, nombres y colores: Luminanima.</p>
		<p><a href="<?php echo esc_url( home_url( '/' ) ); ?>">luminanima.com</a><?php if ( get_privacy_policy_url() ) : ?> · <a href="<?php echo esc_url( get_privacy_policy_url() ); ?>">Privacidad</a><?php endif; ?></p>
	</footer>
</div>
<?php foreach ( $ld as $block ) : ?>
<script type="application/ld+json"><?php echo wp_json_encode( $block, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES ); ?></script>
<?php endforeach; ?>
