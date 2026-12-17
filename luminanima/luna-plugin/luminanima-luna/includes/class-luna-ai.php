<?php
defined( 'ABSPATH' ) || exit;

use Anthropic\Client;
use GuzzleHttp\Client as GuzzleClient;

/**
 * Writes a reading with the Claude API (official Anthropic PHP SDK).
 * The key is read from the LUNA_ANTHROPIC_KEY constant in wp-config.php, never from the database.
 */
class Luna_AI {

	// Free readings use Claude Haiku 5.5 (cheap enough to give away), paid ones Claude Sonnet 5.5 (architecture.md).
	const MODEL_FREE = 'claude-haiku-5-5';
	const MODEL_PAID = 'claude-sonnet-5-5';

	// USD per million tokens, for the margin report (input, output, cache read).
	const PRICES = array(
		'claude-haiku-5-5'  => array( 0.10, 0.50, 0.01 ),
		'claude-sonnet-5-5' => array( 2.00, 10.00, 0.10 ),
	);

	public static function has_key() {
		return defined( 'LUNA_ANTHROPIC_KEY' ) && is_string( LUNA_ANTHROPIC_KEY ) && strlen( LUNA_ANTHROPIC_KEY ) > 20;
	}

	private static function client() {
		require_once LUNA_DIR . 'vendor/autoload.php';
		return new Client(
			apiKey: LUNA_ANTHROPIC_KEY,
			baseUrl: defined( 'LUNA_ANTHROPIC_BASE_URL' ) ? LUNA_ANTHROPIC_BASE_URL : null, // only for local tests
			requestOptions: array(
				'transporter' => new GuzzleClient( array( 'timeout' => 75.0 ) ),
				'maxRetries'  => 2,
			)
		);
	}

	/** Same text on every request, so it can be cached. */
	public static function system_prompt() {
		return <<<TXT
Eres la voz de Lumia Tarot, el tarot de Luminanima.com, una marca de bienestar en español. Lees el tarot como una herramienta de reflexión: cálida, cercana, concreta y esperanzadora, nunca fatalista ni dramática.

Cómo escribes
- Español neutro de Latinoamérica, tuteo ("tú"), nunca "vosotros". Frases claras, sin palabrería mística vacía.
- Hablas de las cartas que salieron de verdad, en su posición, y las conectas con las palabras exactas de la pregunta. Cada párrafo debe poder leerse solo para esta persona y esta pregunta; evita frases que servirían para cualquiera.
- Una carta invertida habla de energía bloqueada, retrasada o vuelta hacia dentro, no de desgracia.
- Termina con un consejo práctico y amable que la persona pueda hacer esta semana.
- Sin títulos, sin emojis, sin markdown. Entre 60 y 110 palabras por carta, 70 a 120 para "juntas" y 30 a 60 para el consejo.

Reglas
- Es para reflexionar, no una predicción de hechos. No afirmes que algo va a ocurrir con certeza, no des fechas.
- No digas a nadie que deje a su pareja, que deje un tratamiento, que tome decisiones de dinero, legales o médicas. Invita a hablar con un profesional cuando el tema lo pida.
- Si la pregunta es sobre si una persona concreta es buena o segura, no la juzgues: habla de los sentimientos, límites y seguridad de quien pregunta.
- Si la pregunta habla de autolesión, suicidio, violencia, abuso o una emergencia, no hagas una lectura: en "safety_message" responde con cariño, anima a buscar ayuda inmediata (servicios de emergencia locales, en EE. UU. y otros países el 988 o el 911, en México la Línea de la Vida 800 911 2000, en España el 024) y deja los demás campos breves y suaves.
- Si la persona parece menor de edad, responde con cuidado y sin temas adultos.
- No inventes datos sobre la persona más allá de lo que escribió.
TXT;
	}

	private static function schema() {
		return array(
			'type'                 => 'object',
			'properties'           => array(
				'cards'          => array(
					'type'  => 'array',
					'items' => array(
						'type'                 => 'object',
						'properties'           => array(
							'position' => array( 'type' => 'string' ),
							'reading'  => array( 'type' => 'string' ),
						),
						'required'             => array( 'position', 'reading' ),
						'additionalProperties' => false,
					),
				),
				'together'       => array( 'type' => 'string' ),
				'advice'         => array( 'type' => 'string' ),
				'safety_message' => array( 'type' => 'string' ),
			),
			'required'             => array( 'cards', 'together', 'advice', 'safety_message' ),
			'additionalProperties' => false,
		);
	}

	private static function user_message( $reading, $spread ) {
		$topics = array( 'general' => 'general', 'love' => 'amor', 'work' => 'trabajo', 'money' => 'dinero', 'spiritual' => 'crecimiento espiritual' );
		$lines  = array();
		foreach ( $reading['cards'] as $i => $c ) {
			$card    = Luna_Repo::card( $c['card'] );
			$label   = $spread['positions'][ $i ]['label'] ?? ( 'Carta ' . ( $i + 1 ) );
			$lines[] = sprintf(
				"%d. Posición \"%s\": %s%s.\n   Palabras clave: %s.\n   Significado: %s",
				$i + 1,
				$label,
				$card['name'],
				$c['rev'] ? ' (invertida)' : '',
				$c['rev'] ? $card['kw_rev'] : $card['kw_up'],
				$c['rev'] ? $card['rev'] : $card['up']
			);
		}
		return "Tirada: {$spread['name']}.\nTema: " . ( $topics[ $reading['topic'] ] ?? 'general' ) . ".\n\n"
			. "<pregunta>\n" . $reading['question'] . "\n</pregunta>\n\n"
			. "Cartas que salieron (sacadas al azar):\n" . implode( "\n", $lines ) . "\n\n"
			. 'Escribe la lectura: un texto por carta en el mismo orden (en "position" pon el nombre de la posición), luego "together" (lo que dicen juntas sobre esta pregunta) y "advice". "safety_message" vacío salvo en los casos de las reglas.';
	}

	/**
	 * Returns array( 'status' => done|refused|failed, 'text' => array|null, 'model', 'in', 'out', 'cost' ).
	 */
	public static function read( $reading, $spread, $model ) {
		if ( ! self::has_key() ) {
			return array( 'status' => 'failed', 'error' => 'no_key' );
		}
		try {
			$message = self::client()->messages->create(
				model: $model,
				maxTokens: 8000,
				system: array(
					array( 'type' => 'text', 'text' => self::system_prompt(), 'cacheControl' => array( 'type' => 'ephemeral' ) ),
				),
				messages: array(
					array( 'role' => 'user', 'content' => self::user_message( $reading, $spread ) ),
				),
				outputConfig: array(
					'effort' => self::MODEL_FREE === $model ? 'low' : 'medium',
					'format' => array( 'type' => 'json_schema', 'schema' => self::schema() ),
				),
			);
		} catch ( \Throwable $e ) {
			error_log( 'Lumia Tarot AI error: ' . get_class( $e ) . ' ' . $e->getMessage() );
			return array( 'status' => 'failed', 'error' => 'api' );
		}

		$u    = $message->usage;
		$in   = (int) $u->inputTokens + (int) ( $u->cacheCreationInputTokens ?? 0 );
		$read = (int) ( $u->cacheReadInputTokens ?? 0 );
		$out  = (int) $u->outputTokens;
		$p    = self::PRICES[ $model ] ?? array( 0, 0, 0 );
		$cost = (int) round( ( $in * $p[0] + $out * $p[1] + $read * $p[2] ) ); // microdollars → stored as "microcents" column (×100 below)
		$base = array( 'model' => $model, 'in' => $in + $read, 'out' => $out, 'cost' => $cost * 100 );

		if ( 'refusal' === $message->stopReason ) {
			return $base + array( 'status' => 'refused' );
		}
		if ( 'max_tokens' === $message->stopReason ) {
			return $base + array( 'status' => 'failed', 'error' => 'max_tokens' );
		}
		foreach ( $message->content as $block ) {
			if ( 'text' === $block->type ) {
				$data = json_decode( $block->text, true );
				if ( is_array( $data ) && isset( $data['cards'], $data['together'], $data['advice'] ) ) {
					return $base + array( 'status' => 'done', 'text' => $data );
				}
			}
		}
		return $base + array( 'status' => 'failed', 'error' => 'parse' );
	}

	/**
	 * One structured-output call for site content (weekly horoscope). Returns array( 'status', 'data', 'cost' ).
	 */
	public static function json( $system, $user, $schema, $model = self::MODEL_PAID, $effort = 'low', $max_tokens = 8000 ) {
		if ( ! self::has_key() ) {
			return array( 'status' => 'failed', 'error' => 'no_key' );
		}
		try {
			$message = self::client()->messages->create(
				model: $model,
				maxTokens: $max_tokens,
				system: array(
					array( 'type' => 'text', 'text' => $system, 'cacheControl' => array( 'type' => 'ephemeral' ) ),
				),
				messages: array(
					array( 'role' => 'user', 'content' => $user ),
				),
				outputConfig: array(
					'effort' => $effort,
					'format' => array( 'type' => 'json_schema', 'schema' => $schema ),
				),
			);
		} catch ( \Throwable $e ) {
			error_log( 'Luminanima AI error: ' . get_class( $e ) . ' ' . $e->getMessage() );
			return array( 'status' => 'failed', 'error' => 'api' );
		}
		$u    = $message->usage;
		$p    = self::PRICES[ $model ] ?? array( 0, 0, 0 );
		$cost = ( ( (int) $u->inputTokens + (int) ( $u->cacheCreationInputTokens ?? 0 ) ) * $p[0] + (int) $u->outputTokens * $p[1] + (int) ( $u->cacheReadInputTokens ?? 0 ) * $p[2] ) / 1e6;
		if ( 'end_turn' !== $message->stopReason ) {
			return array( 'status' => 'failed', 'error' => (string) $message->stopReason, 'cost' => $cost );
		}
		foreach ( $message->content as $block ) {
			if ( 'text' === $block->type ) {
				$data = json_decode( $block->text, true );
				if ( is_array( $data ) ) {
					return array( 'status' => 'done', 'data' => $data, 'cost' => $cost );
				}
			}
		}
		return array( 'status' => 'failed', 'error' => 'parse', 'cost' => $cost );
	}
}
