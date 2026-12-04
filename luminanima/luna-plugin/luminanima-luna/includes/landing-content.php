<?php
/**
 * All the words of the /espiritualidad/ landing page, in one place so they are easy to edit.
 */
defined( 'ABSPATH' ) || exit;

define( 'LUNA_LANDING_TITLE', 'Tarot gratis: carta del día y significado de las cartas' );
define( 'LUNA_LANDING_DESC', 'Saca gratis tu carta del día con Madame Luna y descubre el significado de las 78 cartas del tarot, al derecho e invertidas. Sin registro.' );

function luna_landing_content() {
	return array(
		'eyebrow' => 'Tarot online gratis, en español',
		'h1'      => 'Tarot gratis con Madame Luna: saca tu carta del día',
		'lead'    => 'Gratis de verdad: sin llamadas, sin registro y sin letra pequeña. Saca tu carta del tarot del día, aprende el significado de las 78 cartas y, muy pronto, haz tu tirada de pasado, presente y futuro con Madame Luna.',
		'portrait_alt'     => 'Madame Luna, tarotista de Luminanima, sentada ante una mesa de terciopelo con cartas del tarot, velas y una bola de cristal',
		'portrait_caption' => 'Imagen ilustrativa',

		'features' => array(
			array(
				'path'  => 'carta-del-dia',
				'title' => 'Tu carta del día',
				'text'  => 'Respira, piensa en tu día y dale la vuelta a una carta. Cada mañana te espera una nueva, gratis.',
				'cta'   => 'Sacar mi carta',
			),
			array(
				'path'  => 'cartas',
				'title' => 'Significado de las cartas del tarot',
				'text'  => 'Las 78 cartas del tarot, una por una: palabras clave y qué dicen al derecho e invertidas.',
				'cta'   => 'Ver las 78 cartas',
			),
			array(
				'path'  => 'preguntar',
				'title' => 'Tirada de pasado, presente y futuro',
				'text'  => 'Escribe tu pregunta, elige tres cartas boca abajo y recibe la lectura de Madame Luna, preparada con inteligencia artificial.',
				'cta'   => 'Muy pronto',
				'soon'  => true,
			),
		),

		'majors_h2'   => 'Arcanos mayores: significado de las 22 cartas',
		'majors_lead' => 'Las grandes etapas del camino, de El Loco a El Mundo. Toca una carta para leer su significado.',
		'minors_h2'   => 'Arcanos menores: bastos, copas, espadas y oros',
		'minors_lead' => 'Cuatro palos que hablan de la vida diaria.',
		'suits'       => array(
			'wands'     => array( 'Bastos', 'Energía, proyectos, pasión y trabajo.' ),
			'cups'      => array( 'Copas', 'Amor, emociones, amistad y familia.' ),
			'swords'    => array( 'Espadas', 'Pensamientos, decisiones y conflictos.' ),
			'pentacles' => array( 'Oros', 'Dinero, cuerpo, hogar y lo material.' ),
		),

		'how_h2' => 'Cómo funciona la carta del día',
		'how'    => array(
			array( 'Haz una pausa', 'Busca un momento tranquilo. Respira hondo y piensa en el día que empieza o en lo que te preocupa.' ),
			array( 'Saca una carta', 'Toca la carta boca abajo. Puede salir al derecho o invertida: las dos posiciones tienen mensaje.' ),
			array( 'Escucha lo que te dice', 'Lee su significado y quédate con una idea para tu día. Al día siguiente, compara.' ),
		),

		'about_h2' => 'Quién es Madame Luna',
		'about'    => array(
			'Madame Luna es la tarotista de Luminanima: una guía cálida que lee las cartas para ayudarte a mirar tu situación con calma y encontrar tus propias respuestas.',
			'Es un personaje creado por Luminanima. Los textos de las cartas los escribimos nosotros, y las lecturas personales que llegarán pronto se generan con inteligencia artificial: siempre te lo diremos con claridad.',
			'Las ilustraciones de la baraja son las de Pamela Colman Smith (1909), hoy de dominio público, con un marco dorado y colores de Luminanima.',
		),

		'faq_h2' => 'Preguntas frecuentes sobre el tarot',
		'reversed_h2' => '¿Qué significa una carta invertida?',
		'reversed'    => 'Cuando una carta sale al revés decimos que está invertida. No todas las escuelas la leen igual: para algunas significa lo contrario; para Madame Luna suele indicar que la energía de la carta está bloqueada, retrasada o vuelta hacia dentro. Por eso cada carta de nuestra biblioteca tiene sus dos significados.',
		'faq'    => array(
			array( '¿La carta del día es gratis?', 'Sí, y no necesitas registrarte. Puedes sacar una carta al día sin pagar nada. Si creas tu cuenta, además guardamos tus cartas y tu racha de días.' ),
			array( '¿Qué significa que una carta salga invertida?', 'Una carta invertida aparece al revés. Suele indicar que su energía está bloqueada, retrasada o vuelta hacia dentro. En cada carta te explicamos los dos significados.' ),
			array( '¿Cuántas cartas tiene el tarot?', 'El tarot tiene 78 cartas: 22 arcanos mayores, que hablan de las grandes etapas de la vida, y 56 arcanos menores, divididos en cuatro palos: bastos, copas, espadas y oros.' ),
			array( '¿El tarot predice el futuro?', 'Aquí usamos el tarot como una herramienta para reflexionar, no como una predicción. Las cartas te ayudan a ver tu situación desde otro ángulo; las decisiones siempre son tuyas.' ),
			array( '¿Cómo funciona una tirada de pasado, presente y futuro?', 'Se sacan tres cartas: la primera habla de lo que te trajo hasta aquí, la segunda de tu momento actual y la tercera de hacia dónde va la situación si nada cambia. La carta del centro es la clave de la lectura.' ),
			array( '¿Cómo funcionará la lectura con inteligencia artificial?', 'Muy pronto podrás pedir una lectura personal: las cartas se sacan al azar en nuestro servidor y la inteligencia artificial escribe la interpretación con la voz de Madame Luna. La primera se desbloquea gratis viendo un anuncio corto y siempre te diremos el precio antes de cobrar nada.' ),
			array( '¿Cómo hago una buena pregunta al tarot?', 'Las preguntas abiertas funcionan mejor que las de sí o no. Por ejemplo, en vez de “¿volverá?”, prueba con “¿qué necesito entender de esta relación?”.' ),
			array( '¿Puedo consultar el tarot para temas de salud o dinero?', 'Puedes reflexionar sobre cualquier tema, pero para decisiones de salud, dinero o legales consulta siempre a un profesional.' ),
		),

		'final_h2'   => 'Una carta te espera hoy',
		'final_text' => 'Tómate un minuto para ti.',
		'final_cta'  => 'Sacar mi carta del día',
	);
}
