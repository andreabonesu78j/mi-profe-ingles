<?php
/**
 * /espiritualidad/ landing page: server-rendered HTML (fast, fully indexable), no JavaScript needed.
 * The words live in includes/landing-content.php.
 */
defined( 'ABSPATH' ) || exit;

$c        = luna_landing_content();
$base     = home_url( '/' . LUNA_BASE . '/' );
$u        = function ( $path ) use ( $base ) {
	return esc_url( $base . ( $path ? trailingslashit( $path ) : '' ) );
};
$cards    = Luna_Repo::cards();
$portrait = Luna_App::portrait();
$back     = LUNA_URL . 'assets/cards/reverso-lumia.webp';
$nav      = array(
	'hoy'       => 'Hoy',
	'preguntar' => 'Preguntar',
	'diario'    => 'Diario',
	'cartas'    => 'Cartas',
	'cuenta'    => 'Cuenta',
);
$suit_first = array( 'wands' => 22, 'cups' => 36, 'swords' => 50, 'pentacles' => 64 ); // the Ace of each suit

$faq_ld = array(
	'@context'   => 'https://schema.org',
	'@type'      => 'FAQPage',
	'mainEntity' => array_map(
		function ( $q ) {
			return array(
				'@type'          => 'Question',
				'name'           => $q[0],
				'acceptedAnswer' => array( '@type' => 'Answer', 'text' => $q[1] ),
			);
		},
		$c['faq']
	),
);
$page_ld = array(
	'@context'    => 'https://schema.org',
	'@type'       => 'WebPage',
	'name'        => LUNA_LANDING_TITLE,
	'description' => LUNA_LANDING_DESC,
	'url'         => $base,
	'inLanguage'  => 'es',
	'isPartOf'    => array( '@type' => 'WebSite', 'name' => 'Luminanima', 'url' => home_url( '/' ) ),
);
?>
<div class="shell landing">
	<a class="skip" href="#luna-main">Saltar al contenido</a>
	<header class="top">
		<a class="brand" href="<?php echo $u( '' ); ?>" aria-current="page">
			<svg class="ico" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>
			<span>Lumia Tarot</span>
		</a>
		<nav class="tabs-top" aria-label="Secciones">
			<?php foreach ( $nav as $p => $label ) : ?>
				<a href="<?php echo $u( $p ); ?>"><?php echo esc_html( $label ); ?></a>
			<?php endforeach; ?>
		</nav>
		<a class="back-site" href="<?php echo esc_url( Luna_App::hub_url() ); ?>">Espiritualidad</a>
	</header>

	<main id="luna-main" class="lp">
		<section class="lp-hero">
			<div class="lp-hero-text">
				<p class="xs muted"><?php echo esc_html( $c['eyebrow'] ); ?></p>
				<h1><?php echo esc_html( $c['h1'] ); ?></h1>
				<p class="lp-lead"><?php echo esc_html( $c['lead'] ); ?></p>
				<div class="row">
					<a class="btn primary lg" href="<?php echo $u( 'carta-del-dia' ); ?>">Sacar mi carta del día</a>
					<a class="btn secondary lg" href="<?php echo $u( 'cartas' ); ?>">Ver las 78 cartas</a>
				</div>
			</div>
			<?php if ( $portrait['src'] ) : ?>
				<figure class="lp-portrait">
					<img src="<?php echo esc_url( $portrait['src'] ); ?>" <?php echo $portrait['srcset'] ? 'srcset="' . esc_attr( $portrait['srcset'] ) . '" sizes="(min-width: 900px) 440px, 100vw"' : ''; ?>
						width="<?php echo (int) $portrait['w']; ?>" height="<?php echo (int) $portrait['h']; ?>"
						alt="<?php echo esc_attr( $c['portrait_alt'] ); ?>" fetchpriority="high">
					<figcaption><?php echo esc_html( $c['portrait_caption'] ); ?></figcaption>
				</figure>
			<?php endif; ?>
		</section>

		<section class="lp-features" aria-label="Qué puedes hacer">
			<?php foreach ( $c['features'] as $i => $f ) : ?>
				<article class="lp-feature">
					<?php if ( 0 === $i ) : ?>
						<img class="lp-feature-img" src="<?php echo esc_url( $back ); ?>" alt="" width="350" height="600" loading="lazy">
					<?php elseif ( 1 === $i ) : ?>
						<img class="lp-feature-img" src="<?php echo esc_url( $cards[17]['thumb'] ); ?>" alt="" width="240" height="411" loading="lazy">
					<?php else : ?>
						<span class="lp-trio" aria-hidden="true">
							<?php foreach ( array( 2, 18, 6 ) as $k ) : ?>
								<img src="<?php echo esc_url( $cards[ $k ]['thumb'] ); ?>" alt="" width="240" height="411" loading="lazy">
							<?php endforeach; ?>
						</span>
					<?php endif; ?>
					<h2><?php echo esc_html( $f['title'] ); ?></h2>
					<p><?php echo esc_html( $f['text'] ); ?></p>
					<?php if ( ! empty( $f['soon'] ) ) : ?>
						<span class="badge"><?php echo esc_html( $f['cta'] ); ?></span>
					<?php else : ?>
						<a class="btn secondary" href="<?php echo $u( $f['path'] ); ?>"><?php echo esc_html( $f['cta'] ); ?></a>
					<?php endif; ?>
				</article>
			<?php endforeach; ?>
		</section>

		<section class="lp-section velvet lp-how">
			<h2><?php echo esc_html( $c['how_h2'] ); ?></h2>
			<ol class="lp-steps">
				<?php foreach ( $c['how'] as $step ) : ?>
					<li><h3><?php echo esc_html( $step[0] ); ?></h3><p><?php echo esc_html( $step[1] ); ?></p></li>
				<?php endforeach; ?>
			</ol>
			<a class="btn primary lg" href="<?php echo $u( 'carta-del-dia' ); ?>">Sacar mi carta del día</a>
		</section>

		<section class="lp-section">
			<h2><?php echo esc_html( $c['majors_h2'] ); ?></h2>
			<p class="muted"><?php echo esc_html( $c['majors_lead'] ); ?></p>
			<ul class="grid lp-majors">
				<?php foreach ( array_slice( $cards, 0, 22 ) as $card ) : ?>
					<li><a class="gcard" href="<?php echo $u( 'cartas/' . $card['slug'] ); ?>">
						<img class="tcard fill" src="<?php echo esc_url( $card['thumb'] ); ?>" alt="<?php echo esc_attr( $card['name'] ); ?>" width="240" height="411" loading="lazy">
						<span><?php echo esc_html( $card['name'] ); ?></span>
					</a></li>
				<?php endforeach; ?>
			</ul>
		</section>

		<section class="lp-section">
			<h2><?php echo esc_html( $c['minors_h2'] ); ?></h2>
			<p class="muted"><?php echo esc_html( $c['minors_lead'] ); ?></p>
			<ul class="lp-suits">
				<?php foreach ( $c['suits'] as $key => $s ) : ?>
					<li><a href="<?php echo esc_url( $base . 'cartas/?grupo=' . $key ); ?>">
						<img src="<?php echo esc_url( $cards[ $suit_first[ $key ] ]['thumb'] ); ?>" alt="" width="240" height="411" loading="lazy">
						<span><strong><?php echo esc_html( $s[0] ); ?></strong><span class="muted"><?php echo esc_html( $s[1] ); ?></span></span>
					</a></li>
				<?php endforeach; ?>
			</ul>
		</section>

		<section class="lp-section lp-two">
			<div>
				<h2><?php echo esc_html( $c['reversed_h2'] ); ?></h2>
				<p><?php echo esc_html( $c['reversed'] ); ?></p>
				<p><a class="link" href="<?php echo $u( 'cartas/el-loco' ); ?>">Ejemplo: El Loco al derecho e invertido</a></p>
			</div>
			<div>
				<h2><?php echo esc_html( $c['about_h2'] ); ?></h2>
				<?php foreach ( $c['about'] as $para ) : ?>
					<p><?php echo esc_html( $para ); ?></p>
				<?php endforeach; ?>
			</div>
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
			<img class="tcard sm" src="<?php echo esc_url( $back ); ?>" alt="" width="350" height="600" loading="lazy">
			<div>
				<h2><?php echo esc_html( $c['final_h2'] ); ?></h2>
				<p><?php echo esc_html( $c['final_text'] ); ?></p>
				<a class="btn primary lg" href="<?php echo $u( 'carta-del-dia' ); ?>"><?php echo esc_html( $c['final_cta'] ); ?></a>
			</div>
		</section>
	</main>

	<footer class="foot">
		<p>Las cartas son una herramienta para reflexionar, no una predicción. Para decisiones de salud, dinero o legales, consulta a un profesional.</p>
		<p>Ilustraciones de las cartas: Pamela Colman Smith (1909), dominio público. Marco, nombres y colores: Luminanima.</p>
		<p><a href="<?php echo esc_url( home_url( '/' ) ); ?>">luminanima.com</a><?php if ( get_privacy_policy_url() ) : ?> · <a href="<?php echo esc_url( get_privacy_policy_url() ); ?>">Privacidad</a><?php endif; ?></p>
	</footer>
	<nav class="tabbar" aria-label="Secciones">
		<?php foreach ( $nav as $p => $label ) : ?>
			<a href="<?php echo $u( $p ); ?>"><span><?php echo esc_html( $label ); ?></span></a>
		<?php endforeach; ?>
	</nav>
</div>
<script type="application/ld+json"><?php echo wp_json_encode( $page_ld, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES ); ?></script>
<script type="application/ld+json"><?php echo wp_json_encode( $faq_ld, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES ); ?></script>
