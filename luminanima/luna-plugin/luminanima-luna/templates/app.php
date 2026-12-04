<?php
defined( 'ABSPATH' ) || exit;
$route = $GLOBALS['luna_route'];
$v     = LUNA_VERSION;
$boot  = Luna_App::boot_data();
?><!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title><?php echo esc_html( $route['title'] ); ?></title>
<meta name="description" content="<?php echo esc_attr( $route['description'] ); ?>">
<link rel="canonical" href="<?php echo esc_url( $route['canonical'] ); ?>">
<?php if ( $route['noindex'] ) : ?><meta name="robots" content="noindex"><?php endif; ?>
<meta property="og:type" content="website">
<meta property="og:title" content="<?php echo esc_attr( $route['title'] ); ?>">
<meta property="og:description" content="<?php echo esc_attr( $route['description'] ); ?>">
<meta property="og:url" content="<?php echo esc_url( $route['canonical'] ); ?>">
<?php if ( ! empty( $route['image'] ) ) : ?><meta property="og:image" content="<?php echo esc_url( $route['image'] ); ?>"><?php endif; ?>
<meta name="theme-color" content="#0F1512">
<link rel="icon" href="<?php echo esc_url( LUNA_URL . 'assets/icons/moon.svg' ); ?>" type="image/svg+xml">
<link rel="preload" href="<?php echo esc_url( LUNA_URL . 'assets/fonts/cormorant-garamond-latin-600-normal.woff2' ); ?>" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="<?php echo esc_url( LUNA_URL . 'assets/app.css?v=' . $v ); ?>">
</head>
<body>
<?php if ( ! empty( $route['hub'] ) ) : include LUNA_DIR . 'templates/hub.php'; elseif ( ! empty( $route['landing'] ) ) : include LUNA_DIR . 'templates/landing.php'; else : ?>
<div id="luna-app">
	<noscript><div class="luna-noscript">
		<p><a href="<?php echo esc_url( home_url( '/' ) ); ?>">Luminanima</a> · Madame Luna</p>
		<?php echo $route['html']; // phpcs:ignore WordPress.Security.EscapeOutput -- escaped when built in Luna_App::route ?>
		<p>Activa JavaScript para sacar tu carta del día.</p>
	</div></noscript>
</div>
<script>window.LUNA = <?php echo wp_json_encode( $boot ); ?>;</script>
<script src="<?php echo esc_url( LUNA_URL . 'assets/app.js?v=' . $v ); ?>" defer></script>
<?php endif; ?>
</body>
</html>
