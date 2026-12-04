<?php
/**
 * Words for the /espiritualidad/ hub page ("Espiritualidad práctica").
 * Kept apart from the template so they can be edited without touching HTML.
 */
defined( 'ABSPATH' ) || exit;

const LUNA_HUB_TITLE = 'Espiritualidad práctica: tarot, horóscopo y rituales | Luminanima';
const LUNA_HUB_DESC  = 'Tarot gratis con Madame Luna, carta del día y el significado de las 78 cartas. Pronto: horóscopo, astrología, rituales y desarrollo personal. Sin dogmas, con mucho amor.';

function luna_hub_content() {
	return array(
		'eyebrow' => 'Luminanima · Espiritualidad',
		'h1'      => 'Espiritualidad práctica',
		'lead'    => 'Horóscopo, tarot, astrología, prácticas de desarrollo personal y rituales diseñados para que entiendas mejor tus procesos, reconectes con tu intuición y tomes decisiones con más claridad. Sin dogmas, con mucho amor, para cuidar tu bienestar mental y bajar el estrés.',
		'cta1'    => 'Saca tu carta del día',
		'cta2'    => 'Pregúntale a Madame Luna',

		'luna_h2'   => 'Tarot con Madame Luna',
		'luna_text' => 'Madame Luna es la tarotista de Luminanima. Te habla claro y con cariño, sobre las cartas que salieron de verdad y sobre tu pregunta, nunca con miedo. Empieza por la carta del día: es gratis y no necesitas registrarte.',
		'luna_links' => array(
			array( 'tarot', 'Conoce a Madame Luna' ),
			array( 'carta-del-dia', 'Carta del día gratis' ),
			array( 'preguntar', 'Lectura de tres cartas' ),
			array( 'cartas', 'Significado de las 78 cartas' ),
		),

		'paths_h2'   => 'Elige tu camino',
		'paths_lead' => 'Cada sección es una herramienta distinta para conocerte mejor. Abrimos una a una, cuando están listas.',
		// slug (null = coming soon), icon, title, text
		'paths' => array(
			array( 'tarot', 'cards', 'Tarot', 'Lecturas de tres cartas, carta del día y el significado de cada arcano, al derecho e invertido.' ),
			array( 'carta-del-dia', 'sun', 'Carta del día', 'Una carta cada mañana con una idea sencilla para tu día. Gratis.' ),
			array( null, 'star', 'Horóscopo', 'Tu signo cada semana, con consejos para el amor, el trabajo y el bienestar.' ),
			array( null, 'orbit', 'Astrología', 'Tu carta natal explicada con palabras claras: Sol, Luna, ascendente y lo que te mueve.' ),
			array( null, 'sprout', 'Desarrollo personal', 'Prácticas cortas de escritura, respiración y gratitud para conocerte y bajar el ritmo.' ),
			array( null, 'flame', 'Rituales', 'Rituales sencillos de luna nueva, luna llena e intención, con materiales que ya tienes en casa.' ),
		),
		'soon' => 'Próximamente',

		'values_h2' => 'Cómo te acompañamos',
		'values'    => array(
			array( 'Sin dogmas', 'No tienes que creer en nada para empezar. Usamos el tarot y la astrología como espejos para reflexionar, no como reglas.' ),
			array( 'Con mucho amor', 'Nada de miedo ni de predicciones fatalistas. Cada mensaje busca que salgas con más calma y más claridad.' ),
			array( 'Claro y honesto', 'Lo gratis es gratis de verdad. Si algún día algo tiene precio, lo verás antes de pagar, sin cobros sorpresa.' ),
			array( 'Tu espacio privado', 'Tus preguntas y tus lecturas solo las ves tú. No las mostramos a nadie.' ),
		),

		'faq_h2' => 'Preguntas frecuentes',
		'faq'    => array(
			array( '¿Qué es la espiritualidad práctica?', 'Es usar herramientas como el tarot, la astrología, los rituales y la escritura para entenderte mejor en tu vida diaria: cómo te sientes, qué necesitas y qué quieres decidir. Sin religión ni dogmas, a tu ritmo.' ),
			array( '¿El tarot predice el futuro?', 'En Luminanima lo usamos para reflexionar, no para predecir hechos. Las cartas te ayudan a mirar tu situación desde otro ángulo y a escuchar tu intuición. Las decisiones siempre son tuyas.' ),
			array( '¿Es gratis?', 'Sí. La carta del día y el significado de las 78 cartas son gratis y no necesitan registro. Con una cuenta gratuita tienes además una lectura de tres cartas con Madame Luna cada día.' ),
			array( '¿Cuándo llegan el horóscopo, la astrología y los rituales?', 'Estamos preparándolos con el mismo cuidado que el tarot. Los iremos abriendo en esta misma página; mientras tanto, la carta del día es un buen ritual diario para empezar.' ),
			array( '¿Sustituye a un terapeuta o a un médico?', 'No. Estas prácticas acompañan tu bienestar, pero no sustituyen la ayuda profesional. Si estás pasando por un momento difícil, habla con un profesional de la salud o con un servicio de ayuda de tu país.' ),
		),

		'final_h2'   => 'Empieza hoy con una carta',
		'final_text' => 'Respira, piensa en tu día y saca tu carta. Es un minuto para ti.',
		'final_cta'  => 'Sacar mi carta del día',
	);
}
