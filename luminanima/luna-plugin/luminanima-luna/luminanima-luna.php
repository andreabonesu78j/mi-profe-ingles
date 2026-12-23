<?php
/**
 * Plugin Name: Luminanima · Lumia Tarot
 * Description: App de tarot Lumia Tarot en /espiritualidad/: carta del día, biblioteca de las 78 cartas y, más adelante, lecturas con IA.
 * Version: 1.1.0
 * Requires at least: 6.3
 * Requires PHP: 8.0
 * Author: Luminanima
 * Text Domain: luminanima-luna
 * License: GPL-2.0-or-later
 */

defined( 'ABSPATH' ) || exit;

define( 'LUNA_VERSION', '1.1.0' );
define( 'LUNA_DB_VERSION', '1' );
define( 'LUNA_FILE', __FILE__ );
define( 'LUNA_DIR', plugin_dir_path( __FILE__ ) );
define( 'LUNA_URL', plugin_dir_url( __FILE__ ) );
define( 'LUNA_BASE', 'espiritualidad' ); // the app lives at /espiritualidad/

require_once LUNA_DIR . 'includes/class-luna-install.php';
require_once LUNA_DIR . 'includes/class-luna-repo.php';
require_once LUNA_DIR . 'includes/class-luna-ai.php';
require_once LUNA_DIR . 'includes/class-luna-rest.php';
require_once LUNA_DIR . 'includes/class-luna-ads.php';
require_once LUNA_DIR . 'includes/class-luna-auth.php';
require_once LUNA_DIR . 'includes/class-luna-app.php';
require_once LUNA_DIR . 'includes/landing-content.php';
require_once LUNA_DIR . 'includes/class-luna-practica.php';
require_once LUNA_DIR . 'includes/class-luna-shop.php';
require_once LUNA_DIR . 'includes/class-luna-consent.php';
require_once LUNA_DIR . 'includes/class-luna-hub.php';
require_once LUNA_DIR . 'includes/class-luna-respuestas.php';

register_activation_hook( __FILE__, array( 'Luna_Install', 'activate' ) );
register_deactivation_hook( __FILE__, array( 'Luna_Install', 'deactivate' ) );

add_action( 'plugins_loaded', array( 'Luna_Install', 'maybe_upgrade' ) );
add_action( 'rest_api_init', array( 'Luna_Rest', 'register' ) );
add_action( 'rest_api_init', array( 'Luna_Ads', 'register' ) );
Luna_App::init();
Luna_Auth::init();
Luna_Practica::init();
Luna_Shop::init();
Luna_Consent::init();
Luna_Hub::init();
Luna_Respuestas::init();

// GDPR: remove the user's Lumia Tarot data when the WordPress user is deleted.
add_action( 'delete_user', array( 'Luna_Repo', 'delete_user_data' ) );

/**
 * app-ads.txt for the Lumia Tarot app (AdMob checks it on the developer website listed in Google Play).
 */
add_action( 'init', function () {
	$path = isset( $_SERVER['REQUEST_URI'] ) ? strtok( (string) $_SERVER['REQUEST_URI'], '?' ) : '';
	if ( '/app-ads.txt' !== $path ) {
		return;
	}
	status_header( 200 );
	header( 'Content-Type: text/plain; charset=utf-8' );
	header( 'Cache-Control: public, max-age=86400' );
	echo "google.com, pub-1899604564711174, DIRECT, f08c47fec0942fa0\n";
	exit;
}, 0 );
