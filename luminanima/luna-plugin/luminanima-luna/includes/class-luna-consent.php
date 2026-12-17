<?php
/**
 * Consent for digital downloads at checkout (§ 356 (5) BGB / art. 16 m) Directive 2011/83/EU).
 *
 * When the cart holds a downloadable product, the block checkout shows a required checkbox:
 * the buyer asks for the download to start now and accepts that this ends the right of
 * withdrawal for those files. The consent is stored on the order and repeated in the emails.
 *
 * @package Luminanima_Luna
 */

defined( 'ABSPATH' ) || exit;

class Luna_Consent {

	const FIELD = 'luminanima/consentimiento-digital';
	const CACHE = 'luna_digital_ids';

	public static function init() {
		add_action( 'woocommerce_init', array( __CLASS__, 'register_field' ) );
		add_action( 'woocommerce_store_api_checkout_update_order_from_request', array( __CLASS__, 'check' ), 10, 2 );
		add_action( 'woocommerce_email_order_meta', array( __CLASS__, 'email_note' ), 20, 4 );
		add_action( 'save_post_product', array( __CLASS__, 'flush' ) );
		add_action( 'woocommerce_update_product', array( __CLASS__, 'flush' ) );
		add_action( 'woocommerce_new_product', array( __CLASS__, 'flush' ) );
	}

	public static function flush() {
		delete_transient( self::CACHE );
	}

	/** IDs of published downloadable products (and their variations). */
	public static function digital_ids() {
		$ids = get_transient( self::CACHE );
		if ( is_array( $ids ) ) {
			return $ids;
		}
		$ids = get_posts(
			array(
				'post_type'      => array( 'product', 'product_variation' ),
				'post_status'    => 'publish',
				'posts_per_page' => -1,
				'fields'         => 'ids',
				'meta_query'     => array( // phpcs:ignore WordPress.DB.SlowDBQuery
					'relation' => 'OR',
					array( 'key' => '_downloadable', 'value' => 'yes' ),
					array( 'key' => '_luna_pass_days', 'compare' => 'EXISTS' ),
				),
			)
		);
		$ids = array_values( array_map( 'intval', $ids ) );
		set_transient( self::CACHE, $ids, DAY_IN_SECONDS );
		return $ids;
	}

	public static function register_field() {
		if ( ! function_exists( 'woocommerce_register_additional_checkout_field' ) ) {
			return;
		}
		$ids = self::digital_ids();
		if ( ! $ids ) {
			return;
		}
		$has = array(
			'type'       => 'object',
			'properties' => array(
				'cart' => array(
					'properties' => array(
						'items' => array( 'contains' => array( 'enum' => $ids ) ),
					),
				),
			),
		);
		$none = array(
			'type'       => 'object',
			'properties' => array(
				'cart' => array(
					'properties' => array(
						'items' => array( 'not' => array( 'contains' => array( 'enum' => $ids ) ) ),
					),
				),
			),
		);
		woocommerce_register_additional_checkout_field(
			array(
				'id'            => self::FIELD,
				'label'         => 'Quiero recibir ahora mi contenido digital (guías en PDF o acceso al horóscopo diario) y acepto que, al empezar la descarga o el acceso, pierdo el derecho de desistimiento sobre él.',
				'optionalLabel' => 'Quiero recibir ahora mi contenido digital (guías en PDF o acceso al horóscopo diario) y acepto que, al empezar la descarga o el acceso, pierdo el derecho de desistimiento sobre él.',
				'location'      => 'order',
				'type'          => 'checkbox',
				'required'      => $has,
				'hidden'        => $none,
				'error_message' => 'Para recibir tu contenido digital al momento, marca la casilla de consentimiento.',
			)
		);
	}

	private static function order_has_digital( $order ) {
		foreach ( $order->get_items() as $item ) {
			$product = is_callable( array( $item, 'get_product' ) ) ? $item->get_product() : null;
			if ( $product && ( $product->is_downloadable() || $product->get_meta( '_luna_pass_days' ) ) ) {
				return true;
			}
		}
		return false;
	}

	/** Server-side safety net, in case the schema rule was not evaluated. */
	public static function check( $order, $request ) {
		if ( ! self::order_has_digital( $order ) ) {
			return;
		}
		$fields = (array) ( $request['additional_fields'] ?? array() );
		if ( empty( $fields[ self::FIELD ] ) ) {
			throw new \Automattic\WooCommerce\StoreApi\Exceptions\RouteException(
				'luna_digital_consent',
				'Para recibir tu contenido digital al momento, marca la casilla de consentimiento.',
				400
			);
		}
		$order->update_meta_data( '_luna_digital_consent', gmdate( 'c' ) );
	}

	public static function email_note( $order, $sent_to_admin, $plain_text, $email = null ) {
		if ( ! $order || ! self::order_has_digital( $order ) || ! $order->get_meta( '_luna_digital_consent' ) ) {
			return;
		}
		$txt = 'Confirmación: pediste recibir tu contenido digital de inmediato (guías en PDF o acceso al horóscopo diario) y aceptaste que, al empezar la descarga o el acceso, se pierde el derecho de desistimiento sobre ese contenido (art. 103 m) LGDCU / § 356 (5) BGB). Este derecho se mantiene para los productos impresos de tu pedido.';
		if ( $plain_text ) {
			echo "\n" . esc_html( $txt ) . "\n";
		} else {
			echo '<p style="font-size:13px;color:#555;margin:16px 0">' . esc_html( $txt ) . '</p>';
		}
	}
}
