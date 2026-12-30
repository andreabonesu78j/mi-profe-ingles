<?php
/**
 * «Respuestas»: panel de wp-admin para contestar comentarios de todas las redes sin IA de pago.
 *
 * - Pegar comentarios (TikTok, Pinterest, YouTube, cualquier red) → respuesta sugerida con el
 *   banco de respuestas de la marca (reglas por palabras clave, en el navegador, coste cero).
 * - Facebook e Instagram: lee los comentarios con la API Graph de Meta (gratis, con un token de
 *   página guardado aquí) y publica u oculta respuestas con un clic.
 * - YouTube: lee los comentarios con una clave de API gratuita. Si se conecta la cuenta del canal
 *   (OAuth de Google, con el ID de cliente del proyecto propio), publica respuestas con un clic, gratis.
 */

defined( 'ABSPATH' ) || exit;

class Luna_Respuestas {

	const OPT   = 'luna_resp_settings';
	const GRAPH = 'https://graph.facebook.com/v21.0/';

	public static function init() {
		add_action( 'admin_menu', array( __CLASS__, 'menu' ) );
		add_action( 'admin_post_luna_resp_save', array( __CLASS__, 'save' ) );
		add_action( 'wp_ajax_luna_resp_fetch', array( __CLASS__, 'ajax_fetch' ) );
		add_action( 'wp_ajax_luna_resp_reply', array( __CLASS__, 'ajax_reply' ) );
		add_action( 'wp_ajax_luna_resp_hide', array( __CLASS__, 'ajax_hide' ) );
		add_action( 'admin_post_luna_resp_yt_connect', array( __CLASS__, 'yt_connect' ) );
		add_action( 'admin_post_luna_resp_yt_disconnect', array( __CLASS__, 'yt_disconnect' ) );
		add_action( 'rest_api_init', function () {
			register_rest_route( 'luna/v1', '/yt-oauth', array(
				'methods'             => 'GET',
				'callback'            => array( __CLASS__, 'yt_callback' ),
				'permission_callback' => '__return_true', // protegido por el parámetro state de un solo uso
			) );
			// Endpoints de administración (contraseña de aplicación de un administrador): estado, leer, responder, borrar.
			$admin = function () {
				return current_user_can( 'manage_options' );
			};
			register_rest_route( 'luna/v1', '/resp/youtube', array(
				array( 'methods' => 'GET', 'callback' => array( __CLASS__, 'rest_yt_list' ), 'permission_callback' => $admin ),
			) );
			register_rest_route( 'luna/v1', '/resp/youtube/status', array(
				array( 'methods' => 'GET', 'callback' => array( __CLASS__, 'rest_yt_status' ), 'permission_callback' => $admin ),
			) );
			register_rest_route( 'luna/v1', '/resp/youtube/reply', array(
				array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'rest_yt_reply' ), 'permission_callback' => $admin ),
			) );
			register_rest_route( 'luna/v1', '/resp/youtube/comment', array(
				array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'rest_yt_comment' ), 'permission_callback' => $admin ),
				array( 'methods' => 'DELETE', 'callback' => array( __CLASS__, 'rest_yt_delete' ), 'permission_callback' => $admin ),
			) );
		} );
	}

	/* ---------- YouTube OAuth (para publicar respuestas) ---------- */

	const YT_SCOPE = 'https://www.googleapis.com/auth/youtube.force-ssl';

	public static function yt_redirect_uri() {
		return rest_url( 'luna/v1/yt-oauth' );
	}

	public static function yt_connect() {
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( 'No permitido' );
		}
		check_admin_referer( 'luna_resp_yt_connect' );
		$s = self::settings();
		if ( '' === $s['yt_client_id'] || '' === $s['yt_client_secret'] ) {
			wp_safe_redirect( admin_url( 'admin.php?page=luna-respuestas&yt=nocreds#ajustes' ) );
			exit;
		}
		$state = wp_generate_password( 32, false );
		set_transient( 'luna_yt_state_' . $state, get_current_user_id(), 15 * MINUTE_IN_SECONDS );
		$url = add_query_arg( array(
			'client_id'              => $s['yt_client_id'],
			'redirect_uri'           => self::yt_redirect_uri(),
			'response_type'          => 'code',
			'scope'                  => self::YT_SCOPE,
			'access_type'            => 'offline',
			'prompt'                 => 'consent',
			'include_granted_scopes' => 'true',
			'state'                  => $state,
		), 'https://accounts.google.com/o/oauth2/v2/auth' );
		wp_redirect( $url ); // phpcs:ignore WordPress.Security.SafeRedirect -- Google
		exit;
	}

	public static function yt_callback( WP_REST_Request $req ) {
		$back  = admin_url( 'admin.php?page=luna-respuestas' );
		$state = preg_replace( '/[^A-Za-z0-9]/', '', (string) $req->get_param( 'state' ) );
		if ( '' === $state || ! get_transient( 'luna_yt_state_' . $state ) ) {
			wp_safe_redirect( $back . '&yt=state#ajustes' );
			exit;
		}
		delete_transient( 'luna_yt_state_' . $state );
		$code = (string) $req->get_param( 'code' );
		if ( '' === $code ) {
			wp_safe_redirect( $back . '&yt=denied#ajustes' );
			exit;
		}
		$s = self::settings();
		$r = wp_remote_post( 'https://oauth2.googleapis.com/token', array(
			'timeout' => 20,
			'body'    => array(
				'code'          => $code,
				'client_id'     => $s['yt_client_id'],
				'client_secret' => $s['yt_client_secret'],
				'redirect_uri'  => self::yt_redirect_uri(),
				'grant_type'    => 'authorization_code',
			),
		) );
		$b = is_wp_error( $r ) ? array() : json_decode( wp_remote_retrieve_body( $r ), true );
		if ( empty( $b['refresh_token'] ) ) {
			wp_safe_redirect( $back . '&yt=token#ajustes' );
			exit;
		}
		$s['yt_refresh'] = $b['refresh_token'];
		set_transient( 'luna_yt_access', $b['access_token'], max( 60, (int) ( $b['expires_in'] ?? 3600 ) - 120 ) );
		// ¿Qué canal se ha conectado?
		$c = wp_remote_get( 'https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true', array(
			'timeout' => 20,
			'headers' => array( 'Authorization' => 'Bearer ' . $b['access_token'] ),
		) );
		$cb                   = is_wp_error( $c ) ? array() : json_decode( wp_remote_retrieve_body( $c ), true );
		$s['yt_oauth_chan']   = $cb['items'][0]['id'] ?? '';
		$s['yt_oauth_name']   = $cb['items'][0]['snippet']['title'] ?? '';
		update_option( self::OPT, $s, false );
		wp_safe_redirect( $back . '&yt=ok#ajustes' );
		exit;
	}

	public static function yt_disconnect() {
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( 'No permitido' );
		}
		check_admin_referer( 'luna_resp_yt_disconnect' );
		$s = self::settings();
		if ( '' !== $s['yt_refresh'] ) {
			wp_remote_post( 'https://oauth2.googleapis.com/revoke', array( 'timeout' => 15, 'body' => array( 'token' => $s['yt_refresh'] ) ) );
		}
		$s['yt_refresh'] = $s['yt_oauth_chan'] = $s['yt_oauth_name'] = '';
		update_option( self::OPT, $s, false );
		delete_transient( 'luna_yt_access' );
		wp_safe_redirect( admin_url( 'admin.php?page=luna-respuestas&yt=off#ajustes' ) );
		exit;
	}

	private static function yt_token() {
		$t = get_transient( 'luna_yt_access' );
		if ( $t ) {
			return $t;
		}
		$s = self::settings();
		if ( '' === $s['yt_refresh'] ) {
			return new WP_Error( 'yt_off', 'YouTube no está conectado (Ajustes → Conectar YouTube).' );
		}
		$r = wp_remote_post( 'https://oauth2.googleapis.com/token', array(
			'timeout' => 20,
			'body'    => array(
				'client_id'     => $s['yt_client_id'],
				'client_secret' => $s['yt_client_secret'],
				'refresh_token' => $s['yt_refresh'],
				'grant_type'    => 'refresh_token',
			),
		) );
		$b = is_wp_error( $r ) ? array() : json_decode( wp_remote_retrieve_body( $r ), true );
		if ( empty( $b['access_token'] ) ) {
			return new WP_Error( 'yt_refresh', 'Google ha cerrado la conexión de YouTube: vuelve a pulsar «Conectar YouTube» en Ajustes.' );
		}
		set_transient( 'luna_yt_access', $b['access_token'], max( 60, (int) ( $b['expires_in'] ?? 3600 ) - 120 ) );
		return $b['access_token'];
	}

	private static function yt_api( $method, $path, $body = null ) {
		$tok = self::yt_token();
		if ( is_wp_error( $tok ) ) {
			return $tok;
		}
		$args = array( 'method' => $method, 'timeout' => 20, 'headers' => array( 'Authorization' => 'Bearer ' . $tok ) );
		if ( null !== $body ) {
			$args['headers']['Content-Type'] = 'application/json';
			$args['body']                    = wp_json_encode( $body );
		}
		$r = wp_remote_request( 'https://www.googleapis.com/youtube/v3/' . $path, $args );
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		$code = wp_remote_retrieve_response_code( $r );
		$b    = json_decode( wp_remote_retrieve_body( $r ), true );
		if ( $code >= 300 || isset( $b['error'] ) ) {
			return new WP_Error( 'yt', 'YouTube: ' . ( $b['error']['message'] ?? ( 'HTTP ' . $code ) ) );
		}
		return is_array( $b ) ? $b : array( 'ok' => true );
	}

	private static function rest_out( $r ) {
		return is_wp_error( $r ) ? new WP_REST_Response( array( 'error' => $r->get_error_message() ), 400 ) : rest_ensure_response( $r );
	}

	public static function rest_yt_status() {
		$s = self::settings();
		$c = self::yt_api( 'GET', 'channels?part=snippet&mine=true' );
		return self::rest_out( is_wp_error( $c ) ? $c : array(
			'connected'      => true,
			'channel_id'     => $c['items'][0]['id'] ?? '',
			'channel_name'   => $c['items'][0]['snippet']['title'] ?? '',
			'expected'       => $s['yt_channel'],
			'read_key_saved' => '' !== $s['yt_key'],
		) );
	}

	public static function rest_yt_list() {
		return self::rest_out( self::fetch_youtube() );
	}

	public static function rest_yt_reply( WP_REST_Request $req ) {
		$id   = preg_replace( '/[^0-9A-Za-z_\-]/', '', (string) $req->get_param( 'parent_id' ) );
		$text = sanitize_textarea_field( (string) $req->get_param( 'text' ) );
		if ( '' === $id || '' === $text ) {
			return self::rest_out( new WP_Error( 'args', 'Faltan parent_id o text.' ) );
		}
		return self::rest_out( self::yt_reply( $id, $text ) );
	}

	public static function rest_yt_comment( WP_REST_Request $req ) {
		$s    = self::settings();
		$vid  = preg_replace( '/[^0-9A-Za-z_\-]/', '', (string) $req->get_param( 'video_id' ) );
		$text = sanitize_textarea_field( (string) $req->get_param( 'text' ) );
		if ( '' === $vid || '' === $text ) {
			return self::rest_out( new WP_Error( 'args', 'Faltan video_id o text.' ) );
		}
		return self::rest_out( self::yt_api( 'POST', 'commentThreads?part=snippet', array(
			'snippet' => array( 'channelId' => $s['yt_channel'], 'videoId' => $vid, 'topLevelComment' => array( 'snippet' => array( 'textOriginal' => $text ) ) ),
		) ) );
	}

	public static function rest_yt_delete( WP_REST_Request $req ) {
		$id = preg_replace( '/[^0-9A-Za-z_.\-]/', '', (string) $req->get_param( 'id' ) );
		if ( '' === $id ) {
			return self::rest_out( new WP_Error( 'args', 'Falta id.' ) );
		}
		return self::rest_out( self::yt_api( 'DELETE', 'comments?id=' . rawurlencode( $id ) ) );
	}

	private static function yt_reply( $thread_id, $text ) {
		$tok = self::yt_token();
		if ( is_wp_error( $tok ) ) {
			return $tok;
		}
		$r = wp_remote_post( 'https://www.googleapis.com/youtube/v3/comments?part=snippet', array(
			'timeout' => 20,
			'headers' => array( 'Authorization' => 'Bearer ' . $tok, 'Content-Type' => 'application/json' ),
			'body'    => wp_json_encode( array( 'snippet' => array( 'parentId' => $thread_id, 'textOriginal' => $text ) ) ),
		) );
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		$b = json_decode( wp_remote_retrieve_body( $r ), true );
		if ( isset( $b['error'] ) ) {
			return new WP_Error( 'yt', 'YouTube: ' . ( $b['error']['message'] ?? 'error' ) );
		}
		return $b;
	}

	public static function menu() {
		add_menu_page( 'Respuestas', 'Respuestas', 'manage_options', 'luna-respuestas', array( __CLASS__, 'page' ), 'dashicons-format-chat', 58 );
	}

	private static function settings() {
		$s = get_option( self::OPT, array() );
		return wp_parse_args( is_array( $s ) ? $s : array(), array(
			'page_id' => '1524999430694609', 'page_token' => '', 'ig_id' => '', 'yt_key' => '', 'yt_channel' => 'UCvZdYRvVnjbSPONL3kNUKDw',
			'yt_client_id' => '', 'yt_client_secret' => '', 'yt_refresh' => '', 'yt_oauth_chan' => '', 'yt_oauth_name' => '',
		) );
	}

	public static function save() {
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( 'No permitido' );
		}
		check_admin_referer( 'luna_resp_save' );
		$old = self::settings();
		$new = $old; // conserva la conexión de YouTube (yt_refresh y canal)
		foreach ( array( 'page_id', 'ig_id', 'yt_channel', 'yt_client_id' ) as $k ) {
			$new[ $k ] = sanitize_text_field( wp_unslash( $_POST[ $k ] ?? '' ) );
		}
		// Los secretos solo se cambian si se escribe algo nuevo (el campo se muestra vacío).
		foreach ( array( 'page_token', 'yt_key', 'yt_client_secret' ) as $k ) {
			$v         = trim( sanitize_text_field( wp_unslash( $_POST[ $k ] ?? '' ) ) );
			$new[ $k ] = '' !== $v ? $v : $old[ $k ];
			if ( ! empty( $_POST[ 'clear_' . $k ] ) ) {
				$new[ $k ] = '';
			}
		}
		if ( '' !== $new['yt_client_id'] && ! preg_match( '/\.apps\.googleusercontent\.com$/', $new['yt_client_id'] ) ) {
			$new['yt_client_id'] = ''; // el navegador a veces rellena aquí el correo
		}
		if ( '' !== $new['page_token'] && strlen( $new['page_token'] ) < 60 ) {
			$new['page_token'] = $old['page_token']; // una contraseña autorrellenada no es un token de Meta
		}
		update_option( self::OPT, $new, false );
		wp_safe_redirect( admin_url( 'admin.php?page=luna-respuestas&saved=1#ajustes' ) );
		exit;
	}

	/* ---------- API calls (servidor) ---------- */

	private static function graph( $path, $args = array(), $method = 'GET' ) {
		$s = self::settings();
		if ( '' === $s['page_token'] ) {
			return new WP_Error( 'no_token', 'Falta el token de la página de Facebook (pestaña Ajustes).' );
		}
		$args['access_token'] = $s['page_token'];
		$url                  = self::GRAPH . ltrim( $path, '/' );
		$r                    = 'GET' === $method
			? wp_remote_get( add_query_arg( $args, $url ), array( 'timeout' => 20 ) )
			: wp_remote_post( $url, array( 'timeout' => 20, 'body' => $args ) );
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		$body = json_decode( wp_remote_retrieve_body( $r ), true );
		if ( isset( $body['error'] ) ) {
			return new WP_Error( 'graph', 'Meta: ' . ( $body['error']['message'] ?? 'error' ) );
		}
		return $body;
	}

	private static function fetch_facebook() {
		$s = self::settings();
		if ( '' === $s['page_id'] ) {
			return new WP_Error( 'no_page', 'Falta el ID de la página de Facebook.' );
		}
		$r = self::graph( $s['page_id'] . '/posts', array(
			'limit'  => 15,
			'fields' => 'id,message,permalink_url,created_time,comments.limit(50).order(reverse_chronological){id,from,message,created_time,comments.limit(10){from}}',
		) );
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		$out = array();
		foreach ( $r['data'] ?? array() as $post ) {
			foreach ( $post['comments']['data'] ?? array() as $c ) {
				if ( ( $c['from']['id'] ?? '' ) === $s['page_id'] ) {
					continue; // comentario de la propia página
				}
				$answered = false;
				foreach ( $c['comments']['data'] ?? array() as $rep ) {
					if ( ( $rep['from']['id'] ?? '' ) === $s['page_id'] ) {
						$answered = true;
					}
				}
				$out[] = array(
					'net'      => 'facebook',
					'id'       => $c['id'],
					'author'   => $c['from']['name'] ?? '',
					'text'     => $c['message'] ?? '',
					'time'     => $c['created_time'] ?? '',
					'post'     => wp_trim_words( $post['message'] ?? '', 14 ),
					'link'     => $post['permalink_url'] ?? '',
					'answered' => $answered,
					'can_post' => true,
				);
			}
		}
		return $out;
	}

	private static function fetch_instagram() {
		$s = self::settings();
		if ( '' === $s['ig_id'] ) {
			return array();
		}
		$r = self::graph( $s['ig_id'] . '/media', array(
			'limit'  => 15,
			'fields' => 'id,caption,permalink,comments.limit(50){id,text,username,timestamp,replies{username}}',
		) );
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		$own = self::graph( $s['ig_id'], array( 'fields' => 'username' ) );
		$me  = is_wp_error( $own ) ? '' : ( $own['username'] ?? '' );
		$out = array();
		foreach ( $r['data'] ?? array() as $m ) {
			foreach ( $m['comments']['data'] ?? array() as $c ) {
				if ( $me && ( $c['username'] ?? '' ) === $me ) {
					continue;
				}
				$answered = false;
				foreach ( $c['replies']['data'] ?? array() as $rep ) {
					if ( $me && ( $rep['username'] ?? '' ) === $me ) {
						$answered = true;
					}
				}
				$out[] = array(
					'net'      => 'instagram',
					'id'       => $c['id'],
					'author'   => '@' . ( $c['username'] ?? '' ),
					'text'     => $c['text'] ?? '',
					'time'     => $c['timestamp'] ?? '',
					'post'     => wp_trim_words( $m['caption'] ?? '', 14 ),
					'link'     => $m['permalink'] ?? '',
					'answered' => $answered,
					'can_post' => true,
				);
			}
		}
		return $out;
	}

	private static function fetch_youtube() {
		$s = self::settings();
		if ( '' === $s['yt_key'] || '' === $s['yt_channel'] ) {
			return array();
		}
		$r = wp_remote_get( add_query_arg( array(
			'part'                         => 'snippet,replies',
			'allThreadsRelatedToChannelId' => $s['yt_channel'],
			'maxResults'                   => 50,
			'order'                        => 'time',
			'key'                          => $s['yt_key'],
		), 'https://www.googleapis.com/youtube/v3/commentThreads' ), array( 'timeout' => 20 ) );
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		$b = json_decode( wp_remote_retrieve_body( $r ), true );
		if ( isset( $b['error'] ) ) {
			return new WP_Error( 'yt', 'YouTube: ' . ( $b['error']['message'] ?? 'error' ) );
		}
		$out = array();
		foreach ( $b['items'] ?? array() as $t ) {
			$top      = $t['snippet']['topLevelComment']['snippet'] ?? array();
			$answered = false;
			foreach ( $t['replies']['comments'] ?? array() as $rep ) {
				if ( ( $rep['snippet']['authorChannelId']['value'] ?? '' ) === $s['yt_channel'] ) {
					$answered = true;
				}
			}
			if ( ( $top['authorChannelId']['value'] ?? '' ) === $s['yt_channel'] ) {
				continue;
			}
			$vid   = $t['snippet']['videoId'] ?? '';
			$out[] = array(
				'net'      => 'youtube',
				'id'       => $t['id'],
				'author'   => $top['authorDisplayName'] ?? '',
				'text'     => wp_strip_all_tags( $top['textDisplay'] ?? '' ),
				'time'     => $top['publishedAt'] ?? '',
				'post'     => '',
				'link'     => 'https://www.youtube.com/watch?v=' . rawurlencode( $vid ) . '&lc=' . rawurlencode( $t['id'] ),
				'answered' => $answered,
				'can_post' => '' !== $s['yt_refresh'],
			);
		}
		return $out;
	}

	public static function ajax_fetch() {
		check_ajax_referer( 'luna_resp', 'nonce' );
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( 'No permitido' );
		}
		$items  = array();
		$errors = array();
		foreach ( array( 'facebook', 'instagram', 'youtube' ) as $net ) {
			$s = self::settings();
			if ( 'facebook' === $net && '' === $s['page_token'] ) {
				continue;
			}
			$r = call_user_func( array( __CLASS__, 'fetch_' . $net ) );
			if ( is_wp_error( $r ) ) {
				$errors[] = $r->get_error_message();
				continue;
			}
			$items = array_merge( $items, $r );
		}
		usort( $items, function ( $a, $b ) {
			return strcmp( $b['time'], $a['time'] );
		} );
		wp_send_json_success( array( 'items' => $items, 'errors' => $errors ) );
	}

	public static function ajax_reply() {
		check_ajax_referer( 'luna_resp', 'nonce' );
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( 'No permitido' );
		}
		$net  = sanitize_key( $_POST['net'] ?? '' );
		$id   = preg_replace( '/[^0-9A-Za-z_\-]/', '', wp_unslash( $_POST['id'] ?? '' ) );
		$text = sanitize_textarea_field( wp_unslash( $_POST['text'] ?? '' ) );
		if ( '' === $id || '' === $text ) {
			wp_send_json_error( 'Falta el comentario o el texto.' );
		}
		if ( 'facebook' === $net ) {
			$r = self::graph( $id . '/comments', array( 'message' => $text ), 'POST' );
		} elseif ( 'instagram' === $net ) {
			$r = self::graph( $id . '/replies', array( 'message' => $text ), 'POST' );
		} elseif ( 'youtube' === $net ) {
			$r = self::yt_reply( $id, $text );
		} else {
			wp_send_json_error( 'Esta red no permite responder desde aquí: copia la respuesta.' );
		}
		if ( is_wp_error( $r ) ) {
			wp_send_json_error( $r->get_error_message() );
		}
		wp_send_json_success();
	}

	public static function ajax_hide() {
		check_ajax_referer( 'luna_resp', 'nonce' );
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( 'No permitido' );
		}
		$net = sanitize_key( $_POST['net'] ?? '' );
		$id  = preg_replace( '/[^0-9A-Za-z_\-]/', '', wp_unslash( $_POST['id'] ?? '' ) );
		if ( 'facebook' === $net ) {
			$r = self::graph( $id, array( 'is_hidden' => 'true' ), 'POST' );
		} elseif ( 'instagram' === $net ) {
			$r = self::graph( $id, array( 'hide' => 'true' ), 'POST' );
		} else {
			wp_send_json_error( 'Ocúltalo desde la app de esa red.' );
		}
		if ( is_wp_error( $r ) ) {
			wp_send_json_error( $r->get_error_message() );
		}
		wp_send_json_success();
	}

	/* ---------- página ---------- */

	public static function page() {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}
		$s     = self::settings();
		$rules = json_decode( file_get_contents( LUNA_DIR . 'includes/data/respuestas.json' ), true );
		?>
		<div class="wrap lr">
			<h1>Respuestas · Luminanima</h1>
			<p class="lr-sub">Respuestas sugeridas con el banco de la marca, sin IA de pago. Revisa siempre antes de publicar.</p>
			<nav class="lr-tabs">
				<a href="#pegar" class="on">Pegar comentarios</a>
				<a href="#bandeja">Facebook · Instagram · YouTube</a>
				<a href="#ajustes">Ajustes</a>
			</nav>

			<section id="pegar" class="lr-panel">
				<div class="lr-row">
					<label>Red <select id="lr-net">
						<option value="tiktok">TikTok</option><option value="facebook">Facebook</option><option value="instagram">Instagram</option>
						<option value="youtube">YouTube</option><option value="pinterest">Pinterest</option><option value="otra">Otra</option>
					</select></label>
					<label>Vídeo <select id="lr-ctx" class="lr-ctx"></select></label>
					<label class="lr-chk"><input type="checkbox" id="lr-link"> Añadir enlace al producto (1 de cada 4 como máximo)</label>
				</div>
				<textarea id="lr-in" rows="7" placeholder="Pega aquí uno o varios comentarios, uno por línea. Ej.:&#10;5&#10;Aries y Libra&#10;¿Dónde está el PDF?"></textarea>
				<p><button class="button button-primary" id="lr-go">Sugerir respuestas</button></p>
				<div id="lr-out"></div>
			</section>

			<section id="bandeja" class="lr-panel" hidden>
				<div class="lr-row">
					<button class="button button-primary" id="lr-fetch">Cargar comentarios</button>
					<label>Vídeo / tema <select id="lr-ctx2" class="lr-ctx"></select></label>
					<label class="lr-chk"><input type="checkbox" id="lr-hideans" checked> Ocultar los ya contestados</label>
				</div>
				<?php if ( '' === $s['page_token'] && '' === $s['yt_key'] ) : ?>
					<p class="lr-warn">Aún no hay ninguna red conectada. Ve a <a href="#ajustes">Ajustes</a>.</p>
				<?php endif; ?>
				<div id="lr-inbox"></div>
			</section>

			<section id="ajustes" class="lr-panel" hidden>
				<?php if ( isset( $_GET['saved'] ) ) : ?><div class="notice notice-success"><p>Guardado.</p></div><?php endif; ?>
				<form method="post" autocomplete="off" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
					<input type="hidden" name="action" value="luna_resp_save">
					<?php wp_nonce_field( 'luna_resp_save' ); ?>
					<h2>Facebook e Instagram (API Graph de Meta, gratis)</h2>
					<table class="form-table">
						<tr><th>ID de la página de Facebook</th><td><input name="page_id" class="regular-text" value="<?php echo esc_attr( $s['page_id'] ); ?>"></td></tr>
						<tr><th>Token de la página</th><td><input type="password" data-lpignore="true" name="page_token" class="regular-text" autocomplete="new-password" placeholder="<?php echo $s['page_token'] ? 'Guardado · escribe uno nuevo para cambiarlo' : 'Pega aquí el token'; ?>">
							<?php if ( $s['page_token'] ) : ?><label><input type="checkbox" name="clear_page_token" value="1"> Borrar</label><?php endif; ?></td></tr>
						<tr><th>ID de la cuenta de Instagram (opcional)</th><td><input name="ig_id" class="regular-text" value="<?php echo esc_attr( $s['ig_id'] ); ?>"><p class="description">Solo si tu Instagram es profesional y está vinculado a la página.</p></td></tr>
					</table>
					<h2>YouTube (gratis)</h2>
					<table class="form-table">
						<tr><th>ID del canal (empieza por UC)</th><td><input name="yt_channel" class="regular-text" value="<?php echo esc_attr( $s['yt_channel'] ); ?>"></td></tr>
						<tr><th>Clave de API de YouTube</th><td><input type="password" data-lpignore="true" name="yt_key" class="regular-text" autocomplete="new-password" placeholder="<?php echo $s['yt_key'] ? 'Guardada · escribe una nueva para cambiarla' : 'Pega aquí la clave'; ?>">
							<?php if ( $s['yt_key'] ) : ?><label><input type="checkbox" name="clear_yt_key" value="1"> Borrar</label><?php endif; ?></td></tr>
						<tr><th>ID de cliente OAuth (para publicar respuestas)</th><td><input name="yt_client_id" class="large-text" autocomplete="off" data-lpignore="true" value="<?php echo esc_attr( $s['yt_client_id'] ); ?>" placeholder="….apps.googleusercontent.com"></td></tr>
						<tr><th>Secreto del cliente OAuth</th><td><input type="password" data-lpignore="true" name="yt_client_secret" class="regular-text" autocomplete="new-password" placeholder="<?php echo $s['yt_client_secret'] ? 'Guardado · escribe uno nuevo para cambiarlo' : 'Pega aquí el secreto'; ?>">
							<?php if ( $s['yt_client_secret'] ) : ?><label><input type="checkbox" name="clear_yt_client_secret" value="1"> Borrar</label><?php endif; ?></td></tr>
						<tr><th>URI de redireccionamiento</th><td><code><?php echo esc_html( self::yt_redirect_uri() ); ?></code><p class="description">Cópiala tal cual en Google Cloud (paso 4 de la ayuda de abajo).</p></td></tr>
					</table>
					<?php submit_button( 'Guardar' ); ?>
				</form>
				<?php
				$ytmsg = array(
					'ok'      => array( 'success', 'YouTube conectado. Ya puedes publicar respuestas desde la bandeja.' ),
					'off'     => array( 'success', 'YouTube desconectado.' ),
					'nocreds' => array( 'error', 'Primero guarda el ID de cliente y el secreto OAuth.' ),
					'denied'  => array( 'error', 'No se dio permiso en Google. Vuelve a intentarlo.' ),
					'state'   => array( 'error', 'El enlace de conexión caducó. Vuelve a pulsar «Conectar YouTube».' ),
					'token'   => array( 'error', 'Google no devolvió el permiso. Revisa el ID de cliente, el secreto y la URI de redireccionamiento.' ),
				);
				$k = sanitize_key( $_GET['yt'] ?? '' );
				if ( isset( $ytmsg[ $k ] ) ) :
					?><div class="notice notice-<?php echo esc_attr( $ytmsg[ $k ][0] ); ?>"><p><?php echo esc_html( $ytmsg[ $k ][1] ); ?></p></div><?php
				endif;
				?>
				<h2>Publicar respuestas en YouTube</h2>
				<?php if ( '' !== $s['yt_refresh'] ) : ?>
					<p>✅ Conectado como <b><?php echo esc_html( $s['yt_oauth_name'] ?: 'canal de YouTube' ); ?></b>
					<?php if ( $s['yt_channel'] && $s['yt_oauth_chan'] && $s['yt_oauth_chan'] !== $s['yt_channel'] ) : ?>
						<span class="lr-warn">⚠️ Este no es el canal del ID de arriba: desconecta y elige el canal correcto en Google.</span>
					<?php endif; ?></p>
					<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
						<input type="hidden" name="action" value="luna_resp_yt_disconnect"><?php wp_nonce_field( 'luna_resp_yt_disconnect' ); ?>
						<button class="button">Desconectar YouTube</button>
					</form>
				<?php else : ?>
					<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
						<input type="hidden" name="action" value="luna_resp_yt_connect"><?php wp_nonce_field( 'luna_resp_yt_connect' ); ?>
						<button class="button button-primary" <?php disabled( '' === $s['yt_client_id'] || '' === $s['yt_client_secret'] ); ?>>Conectar YouTube</button>
						<span class="description">Entra con la cuenta de Google del canal Luminanima y, si te pregunta, elige el canal Luminanima.</span>
					</form>
				<?php endif; ?>
				<details class="lr-help"><summary>Cómo conseguir el token de Facebook (una vez, gratis)</summary><ol>
					<li>Entra en developers.facebook.com con tu cuenta, «Mis apps» → «Crear app» → tipo «Empresa». Nombre: Luminanima Respuestas.</li>
					<li>Abre «Herramientas» → «Explorador de la API Graph». Arriba a la derecha elige tu app.</li>
					<li>En «Permisos» añade: pages_show_list, pages_read_engagement, pages_read_user_content, pages_manage_engagement (y para Instagram: instagram_basic, instagram_manage_comments). Pulsa «Generate Access Token» y acepta.</li>
					<li>Copia el token, ábrelo en «Depurador de tokens de acceso» y pulsa «Ampliar token de acceso» (dura 60 días).</li>
					<li>Vuelve al Explorador, pega el token ampliado y consulta <code>me/accounts</code>: copia el <b>access_token</b> y el <b>id</b> de la página Luminanima. Ese token de página no caduca. Pégalos aquí.</li>
					<li>Instagram: en el Explorador consulta <code>ID_DE_LA_PAGINA?fields=instagram_business_account</code> y copia ese id.</li>
				</ol></details>
				<details class="lr-help"><summary>Cómo conseguir la clave de YouTube (gratis)</summary><ol>
					<li>console.cloud.google.com → crea un proyecto «Luminanima».</li>
					<li>«API y servicios» → «Biblioteca» → activa «YouTube Data API v3».</li>
					<li>«Credenciales» → «Crear credenciales» → «Clave de API». Restríngela a YouTube Data API v3 y pégala aquí.</li>
					<li>El ID del canal está en YouTube → Configuración → Configuración avanzada.</li>
				</ol></details>
				<details class="lr-help"><summary>Cómo conseguir el ID de cliente OAuth para publicar en YouTube (gratis, una vez)</summary><ol>
					<li>console.cloud.google.com, en el mismo proyecto de la clave de YouTube.</li>
					<li>«API y servicios» → «Pantalla de consentimiento de OAuth» (o «Google Auth Platform»): tipo <b>Externo</b>, nombre «Luminanima Respuestas», tu correo de asistencia y de contacto. Guarda.</li>
					<li>En «Público» (o «Usuarios de prueba») pulsa <b>«Publicar app» → pasar a Producción</b>. Si se queda en «Prueba», Google desconecta YouTube cada 7 días.</li>
					<li>«Credenciales» → «Crear credenciales» → «ID de cliente de OAuth» → tipo <b>Aplicación web</b>. En «URI de redireccionamiento autorizados» pega exactamente la URI de arriba. Crear.</li>
					<li>Copia el <b>ID de cliente</b> y el <b>secreto del cliente</b>, pégalos arriba y pulsa Guardar.</li>
					<li>Pulsa «Conectar YouTube». Google avisará «Google no ha verificado esta aplicación»: es tu propia app, pulsa «Configuración avanzada» → «Ir a Luminanima Respuestas» → Continuar.</li>
				</ol></details>
				<p class="description">TikTok y Pinterest no permiten leer ni responder comentarios con una API gratuita: usa la pestaña «Pegar comentarios» y el botón Copiar.</p>
			</section>
		</div>
		<style>
		.lr-sub{color:#555;margin-top:-4px}.lr-tabs{margin:16px 0;border-bottom:1px solid #ccd}.lr-tabs a{display:inline-block;padding:8px 14px;text-decoration:none;color:#2b2140;border:1px solid transparent;border-bottom:0;margin-bottom:-1px;border-radius:6px 6px 0 0}
		.lr-tabs a.on{background:#fff;border-color:#ccd;font-weight:600}.lr-panel{background:#fff;border:1px solid #ccd;border-top:0;padding:18px;max-width:1100px}
		.lr-row{display:flex;gap:18px;flex-wrap:wrap;align-items:center;margin-bottom:12px}.lr-chk{font-size:13px}#lr-in{width:100%;font-size:14px}
		.lr-card{border:1px solid #e2dcef;border-radius:10px;padding:12px 14px;margin:10px 0;background:#fbfaff}.lr-card.answered{opacity:.55}
		.lr-meta{font-size:12px;color:#666;margin-bottom:4px}.lr-c{font-size:14px;margin-bottom:8px}.lr-card textarea{width:100%;font-size:14px}
		.lr-tag{display:inline-block;font-size:11px;font-weight:700;padding:2px 8px;border-radius:99px;margin-right:6px;background:#efe6ff;color:#4a3470}
		.lr-tag.spam,.lr-tag.insulto{background:#fde2e2;color:#9b1c1c}.lr-tag.delicado{background:#fff1c2;color:#7a4b00}.lr-tag.critica{background:#e8eefc;color:#1d3e8a}
		.lr-acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}.lr-alt{font-size:12px;color:#4a3470;cursor:pointer;text-decoration:underline}.lr-warn{background:#fff7e0;padding:8px 12px;border-radius:6px}
		.lr-help{margin-top:14px;background:#f7f5fb;padding:10px 14px;border-radius:8px}.lr-help summary{cursor:pointer;font-weight:600}
		</style>
		<script>
		(function(){
		const R=<?php echo wp_json_encode( $rules ); ?>;
		const AJAX=<?php echo wp_json_encode( admin_url( 'admin-ajax.php' ) ); ?>, NONCE=<?php echo wp_json_encode( wp_create_nonce( 'luna_resp' ) ); ?>;
		const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
		// pestañas
		const tabs=[...document.querySelectorAll('.lr-tabs a')];
		function show(h){tabs.forEach(a=>a.classList.toggle('on',a.getAttribute('href')===h));document.querySelectorAll('.lr-panel').forEach(p=>p.hidden=('#'+p.id)!==h)}
		tabs.forEach(a=>a.onclick=e=>{e.preventDefault();show(a.getAttribute('href'));history.replaceState(null,'',a.getAttribute('href'))});
		document.querySelectorAll('a[href="#ajustes"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();show('#ajustes')}));
		if(['#bandeja','#ajustes'].includes(location.hash))show(location.hash);
		// contextos
		document.querySelectorAll('.lr-ctx').forEach(sel=>{sel.innerHTML=R.contexts.map(c=>'<option value="'+c.id+'">'+esc(c.label)+'</option>').join('')});
		const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
		let linkCount=0;
		function suggest(text,ctxId,withLink){
			const t=norm(text).trim(), tags=[], opts=[];
			for(const f of R.flags){ if(new RegExp(f.re,'i').test(t)){tags.push(f.tag); if(f.replies.length)opts.push(...f.replies); if(f.stop) return {tags,opts,note:f.note||''}; } }
			const ctx=R.contexts.find(c=>c.id===ctxId)||R.contexts[0];
			// número suelto según el vídeo
			const num=t.match(/^\D{0,12}(\d{1,2})\D{0,12}$/);
			if(num&&ctx.numbers&&ctx.numbers[num[1]]) opts.unshift(ctx.numbers[num[1]]);
			// dos signos → compatibilidad por elemento
			const found=[];for(const [s,e] of Object.entries(R.signs)){ const m=t.search(new RegExp('\\b'+s+'\\b')); if(m>=0) found.push([s,e,m]); } found.sort((x,y)=>x[2]-y[2]);
			if(found.length>=2){const k=[found[0][1],found[1][1]].sort().join('+');const cap=w=>({cancer:'Cáncer',geminis:'Géminis',escorpion:'Escorpio'}[w]||w[0].toUpperCase()+w.slice(1));
				opts.unshift(cap(found[0][0])+' y '+cap(found[1][0])+': '+(R.pairs[k]||R.pairs.same)+' '+R.pairs.close);}
			for(const q of R.intents){ if(new RegExp(q.re,'i').test(t)) opts.push(...q.replies); }
			if(ctx.generic) opts.push(...ctx.generic);
			if(!opts.length) opts.push(...R.fallback);
			let out=[...new Set(opts)];
			if(withLink&&ctx.link&&!tags.length){ linkCount++; if(linkCount%4===1) out=out.map((o,i)=>i===0?o+' '+ctx.link:o); }
			return {tags,opts:out,note:''};
		}
		function card(item,ctx,withLink,postable){
			const s=suggest(item.text,ctx,withLink);
			const el=document.createElement('div');el.className='lr-card'+(item.answered?' answered':'');
			el.innerHTML='<div class="lr-meta">'+[item.net,item.author,item.post?'«'+esc(item.post)+'»':'',item.answered?'✓ ya contestado':''].filter(Boolean).map(esc).join(' · ')+'</div>'+
				'<div class="lr-c">'+s.tags.map(g=>'<span class="lr-tag '+g+'">'+R.tagLabels[g]+'</span>').join('')+esc(item.text)+'</div>'+
				(s.note?'<p class="lr-warn">'+esc(s.note)+'</p>':'')+
				'<textarea rows="2">'+esc(s.opts[0]||'')+'</textarea>'+
				(s.opts.length>1?'<div>'+s.opts.slice(1,4).map((o,i)=>'<span class="lr-alt" data-i="'+(i+1)+'">Otra opción '+(i+1)+'</span>').join(' · ')+'</div>':'')+
				'<div class="lr-acts"><button class="button lr-copy">Copiar</button>'+
				(postable&&item.can_post?'<button class="button button-primary lr-send">Publicar respuesta</button>'+(item.net!=='youtube'?'<button class="button lr-hide">Ocultar comentario</button>':''):'')+
				(item.link?'<a class="button" target="_blank" rel="noopener" href="'+esc(item.link)+'">Abrir</a>':'')+'</div>';
			const ta=el.querySelector('textarea');
			el.querySelectorAll('.lr-alt').forEach(a=>a.onclick=()=>{ta.value=s.opts[+a.dataset.i]});
			el.querySelector('.lr-copy').onclick=e=>{navigator.clipboard.writeText(ta.value);e.target.textContent='¡Copiado!';setTimeout(()=>e.target.textContent='Copiar',1500)};
			const post=(action,extra,btn,ok)=>{btn.disabled=true;const fd=new FormData();fd.append('action',action);fd.append('nonce',NONCE);fd.append('net',item.net);fd.append('id',item.id);for(const k in extra)fd.append(k,extra[k]);
				fetch(AJAX,{method:'POST',body:fd,credentials:'same-origin'}).then(r=>r.json()).then(j=>{if(j.success){btn.textContent=ok;el.classList.add('answered')}else{btn.disabled=false;alert(j.data||'Error')}})};
			const send=el.querySelector('.lr-send');if(send)send.onclick=()=>{if(confirm('¿Publicar esta respuesta en '+item.net+'?'))post('luna_resp_reply',{text:ta.value},send,'✓ Publicada')};
			const hide=el.querySelector('.lr-hide');if(hide)hide.onclick=()=>{if(confirm('¿Ocultar este comentario?'))post('luna_resp_hide',{},hide,'✓ Oculto')};
			return el;
		}
		$('#lr-go').onclick=()=>{linkCount=0;const out=$('#lr-out');out.innerHTML='';
			$('#lr-in').value.split(/\n+/).map(x=>x.trim()).filter(Boolean).forEach(line=>out.appendChild(card({net:$('#lr-net').selectedOptions[0].text,text:line},$('#lr-ctx').value,$('#lr-link').checked,false)))};
		let INBOX=[];
		function drawInbox(){linkCount=0;const box=$('#lr-inbox');box.innerHTML='';const hideAns=$('#lr-hideans').checked;
			const list=INBOX.filter(i=>!(hideAns&&i.answered));
			if(!list.length){box.innerHTML='<p>No hay comentarios pendientes 🎉</p>';return}
			list.forEach(i=>box.appendChild(card(i,$('#lr-ctx2').value,false,true)))}
		$('#lr-fetch').onclick=()=>{const b=$('#lr-fetch');b.disabled=true;b.textContent='Cargando…';
			fetch(AJAX+'?action=luna_resp_fetch&nonce='+NONCE,{credentials:'same-origin'}).then(r=>r.json()).then(j=>{b.disabled=false;b.textContent='Cargar comentarios';
				if(!j.success){alert(j.data);return}INBOX=j.data.items;drawInbox();if(j.data.errors.length)$('#lr-inbox').insertAdjacentHTML('afterbegin','<p class="lr-warn">'+j.data.errors.map(esc).join('<br>')+'</p>')})};
		$('#lr-hideans').onchange=drawInbox;$('#lr-ctx2').onchange=drawInbox;
		})();
		</script>
		<?php
	}
}
