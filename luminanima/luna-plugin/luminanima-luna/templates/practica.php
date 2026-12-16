<?php
/**
 * An "Espiritualidad práctica" page inside the site theme: the theme's header and footer around our content.
 */
defined( 'ABSPATH' ) || exit;
$luna_page = $GLOBALS['luna_pr_page'];
$luna_body = call_user_func( $luna_page['render'], $luna_page );
// Render the theme parts before wp_head, so their styles and script modules (navigation menu) are queued in time.
ob_start();
block_template_part( 'header' );
$luna_header = ob_get_clean();
ob_start();
block_template_part( 'footer' );
$luna_footer = ob_get_clean();
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<div class="wp-site-blocks">
<?php echo $luna_header; // phpcs:ignore WordPress.Security.EscapeOutput ?>
<main class="lp" id="main">
	<?php echo luna_pr_crumbs_html( $luna_page['crumbs'] ); // phpcs:ignore WordPress.Security.EscapeOutput ?>
	<?php echo $luna_body; // phpcs:ignore WordPress.Security.EscapeOutput -- escaped in the view functions ?>
</main>
<?php echo $luna_footer; // phpcs:ignore WordPress.Security.EscapeOutput ?>
</div>
<?php wp_footer(); ?>
</body>
</html>
