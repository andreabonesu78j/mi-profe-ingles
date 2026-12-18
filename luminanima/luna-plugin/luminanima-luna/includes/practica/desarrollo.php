<?php
defined( 'ABSPATH' ) || exit;

/* ---------- Desarrollo personal: short practices, a breathing guide and a writing question for each day ---------- */

/** The breathing patterns the guide offers: seconds for inhale, hold, exhale, hold. */
function luna_dp_breaths() {
	return array(
		'calma'    => array( 'Respiración de calma', '4 · 6', 'Para bajar revoluciones: soltar el aire más despacio de lo que entra calma el cuerpo.', array( 4, 0, 6, 0 ) ),
		'cuadrada' => array( 'Respiración cuadrada', '4 · 4 · 4 · 4', 'Para centrarte antes de algo importante: cuatro tiempos iguales, como los lados de un cuadrado.', array( 4, 4, 4, 4 ) ),
		'478'      => array( 'Respiración 4-7-8', '4 · 7 · 8', 'Para la noche: una pausa larga y una salida lenta que invitan al descanso.', array( 4, 7, 8, 0 ) ),
		'coherente' => array( 'Respiración coherente', '5 · 5', 'Para cualquier momento: un ritmo suave y regular, unas seis respiraciones por minuto.', array( 5, 0, 5, 0 ) ),
	);
}

/** One writing question per day (the same for everyone on that date). */
function luna_dp_questions() {
	return array(
		'¿Qué necesito hoy que todavía no me he dado?',
		'¿Qué pequeña cosa me hizo sonreír esta semana?',
		'Si mi cansancio pudiera hablar, ¿qué me diría?',
		'¿Qué estoy cargando que no me corresponde?',
		'¿A quién echo de menos y qué le diría si pudiera?',
		'¿Qué me daba alegría de niña o de niño y ya no hago?',
		'¿Qué conversación llevo tiempo aplazando?',
		'¿Qué parte de mi día me pertenece solo a mí?',
		'¿Qué me enseñó la última vez que me equivoqué?',
		'¿Qué haría hoy si confiara un poco más en mí?',
		'¿Dónde siento la calma en mi cuerpo?',
		'¿Qué hábito me cuida y cuál me agota?',
		'¿Qué le agradezco a mi cuerpo hoy?',
		'¿Qué estoy esperando para empezar?',
		'¿Qué palabra me gustaría que describiera este mes?',
		'¿Qué me preocupa y qué parte de eso depende de mí?',
		'¿Qué límite me gustaría poner con cariño?',
		'¿Qué he logrado este año que no me he celebrado?',
		'¿En qué lugar me siento en casa?',
		'¿Qué me diría mi yo de dentro de diez años?',
		'¿Qué puedo soltar hoy, aunque sea un poco?',
		'¿Qué persona me hace sentir más yo?',
		'¿Qué sueño he guardado en un cajón?',
		'¿Qué me da miedo pedir?',
		'¿Cómo sería un día tranquilo de verdad para mí?',
		'¿Qué crítica me repito que ya no es verdad?',
		'¿Qué me inspira últimamente?',
		'¿Qué he aprendido de alguien que me cae mal?',
		'¿Qué haría si tuviera una hora libre ahora mismo?',
		'¿Qué me gustaría recordar de esta etapa de mi vida?',
		'¿Qué amable gesto puedo tener hoy con alguien?',
		'¿Qué me quita la energía sin que me dé cuenta?',
		'¿Qué parte de mí merece más paciencia?',
		'¿Qué estoy aprendiendo ahora mismo?',
		'¿Qué me hace sentir orgullo, aunque sea pequeño?',
		'¿Qué cosa sencilla me ayuda cuando estoy triste?',
		'¿Qué cambiaría de mi rutina de la mañana?',
		'¿Qué me gustaría decirme antes de dormir?',
		'¿Qué hay en mi vida que antes deseaba y ahora tengo?',
		'¿Qué decisión me da paz cuando la imagino?',
		'¿Qué puedo hacer hoy un diez por ciento mejor, sin exigirme?',
		'¿Qué me enseña la estación del año en la que estamos?',
		'¿Qué me gustaría perdonarme?',
		'¿Qué sonido, olor o sabor me devuelve a un buen recuerdo?',
		'¿Qué significa para mí tener éxito?',
		'¿Qué haría distinto si nadie me mirara?',
		'¿Qué pregunta me gustaría que alguien me hiciera?',
		'¿Qué tres cosas me salieron bien hoy?',
		'¿Cuándo fue la última vez que me reí de verdad?',
		'¿Qué me gustaría aprender por puro placer?',
		'¿Qué emoción he sentido más esta semana?',
		'¿Qué me ayuda a volver a mí cuando me pierdo?',
		'¿Qué promesa me quiero hacer para este mes?',
		'¿Qué valoro de mi forma de querer?',
		'¿Qué podría simplificar en mi vida?',
		'¿Qué me da curiosidad ahora mismo?',
		'¿Qué carta me escribiría si fuera mi mejor amiga o amigo?',
		'¿Qué me hace sentir en calma en menos de un minuto?',
		'¿Qué parte de mi historia me hace fuerte?',
		'¿Qué quiero sembrar para la próxima luna?',
	);
}

function luna_dp_question_of_day( $ts = null ) {
	$q = luna_dp_questions();
	$d = (int) floor( ( ( null === $ts ? time() : $ts ) + (int) wp_date( 'Z' ) ) / DAY_IN_SECONDS );
	return $q[ ( $d * 7 ) % count( $q ) ];
}

/** The practices, each with its own page. */
function luna_dp_practices() {
	return array(
		'respiracion-consciente' => array(
			'name'     => 'Respiración consciente',
			'title'    => 'Respiración consciente: 4 ejercicios para calmarte en minutos',
			'seo'      => 'Ejercicios de respiración para calmar la ansiedad y dormir mejor (guiados)',
			'desc'     => 'Cuatro ejercicios de respiración guiados con una animación que te marca el ritmo: respiración de calma, cuadrada, 4-7-8 y coherente. Gratis, en tu navegador.',
			'icon'     => '◌',
			'theme'    => 'Calma',
			'duration' => '1 a 5 minutos',
			'when'     => 'Antes de dormir, antes de algo importante o cuando notes el cuerpo acelerado.',
			'short'    => 'Cuatro ritmos guiados con una animación que respira contigo.',
			'breath'   => true,
			'intro'    => array(
				'Respirar es lo único que hacemos todo el día sin pensar, y también lo más fácil de cambiar a voluntad. Unos minutos de respiración lenta mandan al cuerpo una señal sencilla: aquí no hay peligro, puedes bajar el ritmo.',
				'Elige un ritmo, sigue el círculo con la mirada y deja que el aire entre y salga a su compás. No hace falta hacerlo perfecto.',
			),
			'materials' => array( 'Un sitio donde sentarte o tumbarte', 'De 1 a 5 minutos', 'Ropa cómoda (si puedes, afloja el cinturón)' ),
			'prompts'  => array( '¿Cómo estaba mi cuerpo antes de empezar?', '¿Qué ha cambiado después?', '¿Qué momento de mi día pide más respiraciones como esta?' ),
			'steps'    => array(
				array( 'Ponte cómoda o cómodo', 'Sentada con la espalda recta y los pies en el suelo, o tumbada. Deja caer los hombros.' ),
				array( 'Observa sin cambiar nada', 'Durante tres respiraciones, solo mira cómo respiras. ¿Rápido, lento, en el pecho, en la tripa?' ),
				array( 'Lleva el aire a la tripa', 'Pon una mano en el vientre. Al tomar aire, la mano sube; al soltarlo, baja.' ),
				array( 'Sigue el ritmo', 'Usa el círculo de esta página: crece al tomar aire, se queda quieto en las pausas y se encoge al soltarlo.' ),
				array( 'Vuelve poco a poco', 'Al terminar, respira normal unas veces, mueve los dedos y abre los ojos sin prisa.' ),
			),
			'safety'   => 'si te mareas, vuelve a respirar normal. Si tienes una enfermedad respiratoria o del corazón, o estás embarazada, haz las pausas cortas o sáltalas, y consulta con tu médico si tienes dudas.',
			'faq'      => array(
				array( '¿Qué ejercicio de respiración es mejor para la ansiedad?', 'La respiración de calma (soltar el aire más despacio de lo que entra) es la más fácil para empezar. Si te cuesta, acorta los tiempos: lo importante es que la salida sea más larga que la entrada.' ),
				array( '¿Cuánto tiempo hay que practicar?', 'Con uno o dos minutos ya notarás diferencia. Si te gusta, alarga a cinco minutos, una o dos veces al día.' ),
				array( '¿Sirve para dormir?', 'Muchas personas usan la respiración 4-7-8 en la cama, con la luz apagada. Si la pausa de siete segundos se te hace larga, empieza con cuatro.' ),
				array( '¿Esto sustituye a un tratamiento?', 'No. Es una ayuda para el día a día. Si la ansiedad te impide hacer tu vida, habla con tu médico o con un profesional de la psicología.' ),
			),
		),
		'diario-de-gratitud'     => array(
			'name'     => 'Diario de gratitud',
			'title'    => 'Diario de gratitud: cómo empezar y 30 ideas para escribir',
			'seo'      => 'Diario de gratitud: cómo hacerlo y 30 ideas para empezar hoy',
			'desc'     => 'Cómo empezar un diario de gratitud en cinco minutos al día, con 30 ideas para escribir cuando no sabes qué poner y una pregunta nueva cada día.',
			'icon'     => '❀',
			'theme'    => 'Gratitud',
			'duration' => '5 minutos',
			'when'     => 'Por la noche, antes de dormir, o con el primer café de la mañana.',
			'short'    => 'Cinco minutos al día para mirar lo que sí está.',
			'intro'    => array(
				'Agradecer no es fingir que todo va bien. Es entrenar la mirada para ver también lo que funciona: la conversación que te sostuvo, el sol en la ventana, el cuerpo que te llevó hasta aquí.',
				'Un diario de gratitud es solo eso: un cuaderno donde, cada día, anotas unas pocas cosas por las que dar las gracias, con detalle.',
			),
			'materials' => array( 'Un cuaderno bonito (o el móvil)', 'Un bolígrafo', '5 minutos a la misma hora cada día' ),
			'prompts'  => array( '¿Qué persona me hizo la vida más fácil hoy?', '¿Qué cosa pequeña disfruté sin darme cuenta?', '¿Qué parte de mí agradezco hoy?' ),
			'steps'    => array(
				array( 'Elige un momento fijo', 'Atarlo a algo que ya haces (el café, lavarte los dientes) ayuda a no olvidarlo.' ),
				array( 'Escribe tres cosas', 'Tres es suficiente. Mejor tres con detalle que diez de memoria.' ),
				array( 'Añade el porqué', 'No solo «mi amiga», sino «mi amiga, porque me llamó justo cuando lo necesitaba».' ),
				array( 'Siéntelo un momento', 'Antes de pasar a la siguiente, quédate unos segundos con lo que has escrito.' ),
				array( 'Relee los domingos', 'Una vez a la semana, lee lo que escribiste. Es un regalo que te haces a ti.' ),
			),
			'sections' => array(
				array(
					'30 ideas para cuando no sabes qué escribir',
					array(
						array( 'Personas', 'Alguien que te enseñó algo · una persona que te hizo reír · quien cuida de ti sin que lo pidas · una amistad antigua · alguien que ya no está.' ),
						array( 'Tu cuerpo', 'Tus manos · tus piernas que te llevan · un buen descanso · un sabor favorito · una canción que te mueve.' ),
						array( 'Tu casa', 'Tu rincón favorito · la cama · una planta · la luz de una ventana · un objeto con historia.' ),
						array( 'Lo pequeño', 'Un café caliente · un mensaje inesperado · el olor de la lluvia · llegar a tiempo · una tarde sin prisa.' ),
						array( 'Tú', 'Algo que superaste · una decisión valiente · un límite que pusiste · algo que aprendiste · tu forma de querer.' ),
						array( 'El mundo', 'Un paisaje · un animal · una estación · un libro · alguien desconocido que fue amable.' ),
					),
				),
			),
			'faq'      => array(
				array( '¿Y si un día no encuentro nada que agradecer?', 'Empieza por lo más básico: has respirado, has comido, tienes un sitio donde escribir. Los días difíciles también cuentan, y a veces son los que más enseñan.' ),
				array( '¿Es mejor escribir por la mañana o por la noche?', 'Por la noche ayuda a cerrar el día con calma; por la mañana, a empezarlo con buen pie. Lo mejor es el momento que puedas mantener.' ),
			),
		),
		'escritura-libre'        => array(
			'name'     => 'Escritura libre',
			'title'    => 'Escritura libre: vacía la mente en papel en 10 minutos',
			'seo'      => 'Escritura libre o páginas matutinas: cómo vaciar la mente escribiendo',
			'desc'     => 'Cómo practicar la escritura libre para ordenar la cabeza: diez minutos escribiendo sin parar ni corregir, con preguntas para empezar y consejos para mantenerlo.',
			'icon'     => '✎',
			'theme'    => 'Claridad',
			'duration' => '10 minutos',
			'when'     => 'Al despertar, o cuando tengas la cabeza llena de cosas.',
			'short'    => 'Diez minutos sin parar ni corregir para ordenar la cabeza.',
			'intro'    => array(
				'Hay días en que la cabeza parece una habitación con todo por el suelo. La escritura libre es abrir la ventana: escribes lo que salga, sin parar y sin corregir, hasta que se acaba el tiempo.',
				'No es para que nadie lo lea, ni siquiera tú si no quieres. Es para que lo que da vueltas dentro salga fuera y deje sitio.',
			),
			'materials' => array( 'Papel y bolígrafo (mejor a mano que en pantalla)', 'Un temporizador de 10 minutos', 'Un rincón sin interrupciones' ),
			'prompts'  => array( 'Ahora mismo me siento…', 'Lo que no me deja tranquila o tranquilo es…', 'Si hoy pudiera elegir una sola cosa, sería…' ),
			'steps'    => array(
				array( 'Pon el temporizador', 'Diez minutos. Si es mucho, empieza con cinco.' ),
				array( 'Escribe la primera frase', 'Usa la pregunta del día de esta página o empieza con «Ahora mismo…».' ),
				array( 'No pares', 'Si no sabes qué poner, escribe «no sé qué poner» hasta que salga otra cosa. La mano no se detiene.' ),
				array( 'No corrijas', 'Ni faltas, ni tachones, ni frases bonitas. Lo importante es que fluya.' ),
				array( 'Subraya una frase', 'Al terminar, lee por encima y subraya la frase que más te diga algo. Esa es tu pista del día.' ),
			),
			'tips'     => array( 'Guarda las hojas en una carpeta o rómpelas: las dos opciones valen.', 'Si escribes sobre algo doloroso y te remueve mucho, para, respira y vuelve a algo que te dé calma.', 'Hazlo varios días seguidos: el tercer o cuarto día suele salir lo más interesante.' ),
			'faq'      => array(
				array( '¿Qué diferencia hay con un diario normal?', 'Un diario cuenta lo que pasó. La escritura libre no tiene tema: es soltar lo que hay en la cabeza tal como viene.' ),
				array( '¿Puedo hacerlo en el móvil?', 'Sí, aunque escribir a mano va más despacio y suele calmar más. Si usas el móvil, pon el modo avión.' ),
			),
		),
		'meditacion-de-cinco-minutos' => array(
			'name'     => 'Meditación de 5 minutos',
			'title'    => 'Meditación de 5 minutos para principiantes',
			'seo'      => 'Meditación de 5 minutos para principiantes: guía paso a paso',
			'desc'     => 'Una meditación de cinco minutos para principiantes, paso a paso: postura, respiración, recorrido por el cuerpo y cómo volver cuando la mente se va.',
			'icon'     => '◎',
			'theme'    => 'Presencia',
			'duration' => '5 minutos',
			'when'     => 'Por la mañana o en una pausa del día.',
			'short'    => 'Cuerpo, respiración y vuelta a la calma, paso a paso.',
			'intro'    => array(
				'Meditar no es dejar la mente en blanco. Es darte cuenta de dónde está tu atención y traerla de vuelta, con amabilidad, una y otra vez.',
				'Cinco minutos al día valen más que una hora una vez al mes. Empieza aquí.',
			),
			'materials' => array( 'Una silla o un cojín', 'Un temporizador de 5 minutos con un sonido suave', 'Ganas de probar, sin expectativas' ),
			'prompts'  => array( '¿Adónde se iba mi mente más a menudo?', '¿Qué parte del cuerpo estaba más tensa?', '¿Cómo me siento ahora, en una palabra?' ),
			'steps'    => array(
				array( 'Siéntate y cierra los ojos', 'Espalda recta pero no rígida, manos sobre los muslos. Si prefieres, mira un punto en el suelo.' ),
				array( 'Tres respiraciones hondas', 'Toma aire por la nariz y suéltalo despacio por la boca, tres veces.' ),
				array( 'Recorre el cuerpo', 'Lleva la atención a los pies, las piernas, la tripa, el pecho, los hombros, la cara. Solo nota lo que hay.' ),
				array( 'Ancla en la respiración', 'Siente el aire entrar y salir por la nariz. Cuenta del uno al diez y vuelve a empezar.' ),
				array( 'Cuando te distraigas, vuelve', 'Te vas a distraer, y está bien. Date cuenta, di «pensando» por dentro y vuelve al uno.' ),
				array( 'Cierra con una intención', 'Antes de abrir los ojos, elige una palabra para el resto del día.' ),
			),
			'faq'      => array(
				array( '¿Y si no paro de pensar?', 'Es lo normal. Cada vez que te das cuenta y vuelves, estás meditando. Ese es el ejercicio.' ),
				array( '¿Mejor sentada o tumbada?', 'Sentada cuesta menos quedarse dormida. Si tienes dolor de espalda, tumbarte está bien.' ),
			),
		),
		'soltar-preocupaciones'  => array(
			'name'     => 'Soltar preocupaciones',
			'title'    => 'La caja de las preocupaciones: soltar lo que no depende de ti',
			'seo'      => 'Cómo dejar de darle vueltas a las cosas: la caja de las preocupaciones',
			'desc'     => 'Un ejercicio sencillo para cuando la cabeza no para: escribir las preocupaciones, separar lo que depende de ti de lo que no y guardarlas hasta mañana.',
			'icon'     => '❖',
			'theme'    => 'Soltar',
			'duration' => '15 minutos',
			'when'     => 'Por la tarde, nunca justo antes de dormir.',
			'short'    => 'Separa lo que depende de ti de lo que no, y guárdalo hasta mañana.',
			'intro'    => array(
				'Las preocupaciones tienen la costumbre de aparecer a las tres de la mañana. Este ejercicio les da una cita: un rato fijo al día para atenderlas, y una caja donde se quedan esperando el resto del tiempo.',
			),
			'materials' => array( 'Papelitos y un bolígrafo', 'Una caja, un sobre o un bote con tapa', '15 minutos por la tarde' ),
			'prompts'  => array( '¿Qué de esto puedo hacer mañana?', '¿Qué de esto no depende de mí?', '¿Qué le diría a una amiga que tuviera esta preocupación?' ),
			'steps'    => array(
				array( 'Escribe cada preocupación', 'Una en cada papel, en pocas palabras. Todas, también las pequeñas.' ),
				array( 'Haz dos montones', 'A un lado lo que depende de ti, aunque sea un poco. Al otro, lo que no.' ),
				array( 'Un paso para cada una del primer montón', 'Escribe detrás el siguiente paso, pequeño y concreto: «llamar el martes», «pedir ayuda a…».' ),
				array( 'Guarda el segundo montón', 'Mételo en la caja y ciérrala. Si vuelve a tu cabeza, recuérdate: «ya está guardado».' ),
				array( 'Repasa cada semana', 'Abre la caja el domingo. Muchas preocupaciones ya no estarán: tíralas con alivio.' ),
			),
			'tips'     => array( 'Si una preocupación vuelve sin parar durante semanas, compártela con alguien de confianza.', 'Si te cuesta dormir por las preocupaciones, prueba la respiración 4-7-8 en la cama.' ),
			'faq'      => array(
				array( '¿Por qué no justo antes de dormir?', 'Porque es mejor que la cabeza tenga tiempo de calmarse después. Hazlo por la tarde y deja la noche para descansar.' ),
				array( '¿Y si me preocupa algo grave?', 'Este ejercicio ayuda con el ruido del día a día. Si algo te desborda, habla con tu médico o con un profesional. Si piensas en hacerte daño, en España puedes llamar gratis al 024, a cualquier hora.' ),
			),
		),
		'carta-a-ti-misma'       => array(
			'name'     => 'Carta a ti',
			'title'    => 'Escribe una carta a ti: un ejercicio de autocompasión',
			'seo'      => 'Carta a ti misma: ejercicio de autocompasión paso a paso',
			'desc'     => 'Cómo escribir una carta a ti misma o a ti mismo con la voz de alguien que te quiere: un ejercicio de autocompasión para los días en que te exiges demasiado.',
			'icon'     => '✉',
			'theme'    => 'Autocompasión',
			'duration' => '20 minutos',
			'when'     => 'Después de un día difícil, o en tu cumpleaños.',
			'short'    => 'Háblate como le hablarías a alguien a quien quieres.',
			'intro'    => array(
				'A los demás les decimos «no pasa nada, lo hiciste lo mejor que pudiste». A nosotras y nosotros mismos, muchas veces no.',
				'Este ejercicio es escribirte una carta con la voz de una amiga o un amigo que te conoce bien y te quiere, para leerla cuando la necesites.',
			),
			'materials' => array( 'Papel bonito y un sobre', 'Un bolígrafo', 'Una vela o una luz suave (opcional)' ),
			'prompts'  => array( '¿Qué me cuesta perdonarme?', '¿Qué haría alguien que me quiere al verme así?', '¿Qué me gustaría oír ahora mismo?' ),
			'steps'    => array(
				array( 'Piensa en algo que te pesa', 'Un error, una inseguridad, algo de ti que no te gusta. Escríbelo en una frase.' ),
				array( 'Imagina a alguien que te quiere', 'Una persona real o imaginada, sabia y cariñosa, que sabe todo de ti y te acepta.' ),
				array( 'Escribe con su voz', 'Empieza con «Querida…» o «Querido…». ¿Qué te diría sobre eso que te pesa?' ),
				array( 'Recuerda que no estás sola o solo', 'Escribe que otras personas también se sienten así a veces. Es parte de ser humano.' ),
				array( 'Termina con un deseo', '«Te deseo…». Dobla la carta, guárdala en el sobre y ponle fecha.' ),
				array( 'Léela cuando la necesites', 'Guárdala en un sitio especial. Ábrela en un día difícil.' ),
			),
			'faq'      => array(
				array( '¿Y si me cuesta escribirme algo amable?', 'Es muy común. Empieza escribiendo lo que le dirías a tu mejor amiga en tu misma situación, y luego cambia su nombre por el tuyo.' ),
			),
		),
		'revision-semanal'       => array(
			'name'     => 'Revisión semanal',
			'title'    => 'Revisión semanal: 15 minutos para empezar la semana con calma',
			'seo'      => 'Revisión semanal: preguntas para cerrar la semana y planear la siguiente',
			'desc'     => 'Una revisión semanal sencilla de 15 minutos: qué fue bien, qué aprendiste, qué sueltas y tres intenciones para la semana que empieza.',
			'icon'     => '☼',
			'theme'    => 'Intención',
			'duration' => '15 minutos',
			'when'     => 'El domingo por la tarde o el lunes por la mañana.',
			'short'    => 'Cierra la semana con calma y elige tres intenciones.',
			'intro'    => array(
				'La semana pasa deprisa y a veces no nos da tiempo a mirarla. Este ratito es para parar, ver lo que fue y elegir con calma lo que quieres que sea la siguiente.',
			),
			'materials' => array( 'Tu cuaderno o tu agenda', 'Un bolígrafo', 'Una infusión o un café' ),
			'prompts'  => array( '¿Qué fue lo mejor de esta semana?', '¿Qué aprendí?', '¿Qué quiero hacer distinto?' ),
			'steps'    => array(
				array( 'Mira la semana', 'Repasa tu agenda o tus fotos de la semana. ¿Qué pasó?' ),
				array( 'Tres cosas que fueron bien', 'Escríbelas, aunque sean pequeñas.' ),
				array( 'Una cosa que aprendiste', 'De algo que salió bien o de algo que no.' ),
				array( 'Algo que sueltas', 'Una tarea que no vas a hacer, una preocupación, una exigencia. Táchala.' ),
				array( 'Tres intenciones', 'Para la semana que empieza: una para ti, una para tus relaciones y una para tu trabajo o tus proyectos.' ),
				array( 'Un regalo para ti', 'Elige un momento de la semana solo para ti y apúntalo en la agenda.' ),
			),
			'faq'      => array(
				array( '¿Puedo hacerlo con la luna?', 'Sí. Si te gustan los rituales de luna, puedes hacer una revisión más larga en cada luna nueva y luna llena, y una corta cada domingo.' ),
			),
		),
	);
}

function luna_dp_paths() {
	$paths = array( 'desarrollo-personal' );
	foreach ( array_keys( luna_dp_practices() ) as $slug ) {
		$paths[] = 'desarrollo-personal/' . $slug;
	}
	return $paths;
}

function luna_dp_faq() {
	return array(
		array( '¿Estas prácticas son gratis?', 'Sí, todas las prácticas de esta sección son gratis y funcionan en el navegador, sin registro.' ),
		array( '¿Cuánto tiempo necesito?', 'Entre uno y veinte minutos. Elige la práctica que encaje con el tiempo que tienes hoy.' ),
		array( '¿Sustituyen a la terapia?', 'No. Son pequeñas herramientas de bienestar para el día a día. Si te sientes mal durante mucho tiempo, habla con tu médico o con un profesional de la psicología. Si piensas en hacerte daño, en España puedes llamar gratis al 024, a cualquier hora.' ),
		array( '¿Por dónde empiezo?', 'Por la respiración: un minuto con el círculo de esta página. Después prueba la pregunta del día en tu cuaderno.' ),
	);
}

function luna_dp_route( $path ) {
	$all   = luna_dp_practices();
	$home  = Luna_Practica::url( 'desarrollo-personal' );
	$crumb = array( 'Desarrollo personal', $home );
	if ( '' === $path ) {
		return array(
			'title'       => 'Desarrollo personal: respiración, escritura y gratitud',
			'description' => 'Prácticas cortas de desarrollo personal: respiración guiada para calmarte, una pregunta cada día para escribir, diario de gratitud, meditación de 5 minutos y más. Gratis.',
			'canonical'   => $home,
			'crumbs'      => Luna_Practica::crumbs( array( $crumb ) ),
			'schema'      => array( Luna_Practica::faq_schema( luna_dp_faq() ) ),
			'render'      => 'luna_dp_render_index',
		);
	}
	if ( ! isset( $all[ $path ] ) ) {
		return null;
	}
	$r = $all[ $path ];
	$u = Luna_Practica::url( 'desarrollo-personal/' . $path );
	return array(
		'title'       => $r['seo'],
		'description' => $r['desc'],
		'canonical'   => $u,
		'crumbs'      => Luna_Practica::crumbs( array( $crumb, array( $r['name'], $u ) ) ),
		'schema'      => array_merge(
			array(
				array(
					'@type'       => 'HowTo',
					'name'        => $r['title'],
					'description' => $r['desc'],
					'inLanguage'  => 'es',
					'url'         => $u,
					'step'        => array_map(
						function ( $s ) {
							return array( '@type' => 'HowToStep', 'name' => $s[0], 'text' => $s[1] );
						},
						$r['steps']
					),
				),
			),
			empty( $r['faq'] ) ? array() : array( Luna_Practica::faq_schema( $r['faq'] ) )
		),
		'render'      => 'luna_dp_render_practice',
		'slug'        => $path,
	);
}

/** The animated breathing guide (works without JavaScript as a static description). */
function luna_dp_breath_html( $heading = 'Respira conmigo' ) {
	$b   = luna_dp_breaths();
	$out = '<section class="lp-section lb-breath" data-breath>'
		. '<span class="lp-stars" aria-hidden="true"></span>'
		. '<div class="lb-breath-stage"><div class="lb-breath-orb" aria-hidden="true"><span class="lb-breath-ring"></span><span class="lb-breath-core"></span></div>'
		. '<p class="lb-breath-cue" aria-live="polite" data-breath-cue>Pulsa empezar</p><p class="lb-breath-count" data-breath-count aria-hidden="true"></p>'
		. '<svg class="lb-breath-progress" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48"/><circle class="lb-bp-bar" cx="50" cy="50" r="48" pathLength="100" data-breath-bar/></svg></div>'
		. '<div class="lb-breath-timer" role="timer" aria-live="off"><div><span class="lb-bt-num" data-breath-left>3:00</span><span class="lb-bt-lab">restante</span></div>'
		. '<div><span class="lb-bt-num" data-breath-elapsed>0:00</span><span class="lb-bt-lab">llevas</span></div>'
		. '<div><span class="lb-bt-num" data-breath-cycles>0</span><span class="lb-bt-lab">respiraciones</span></div></div>'
		. '<div class="lb-breath-panel"><h2>' . esc_html( $heading ) . '</h2>'
		. '<p>Elige un ritmo, pulsa empezar y sigue el círculo: crece cuando tomas aire, se queda quieto en las pausas y se encoge cuando lo sueltas.</p>'
		. '<div class="lb-breath-modes" role="radiogroup" aria-label="Ritmo de respiración">';
	$first = true;
	foreach ( $b as $key => $m ) {
		$out  .= '<button type="button" role="radio" aria-checked="' . ( $first ? 'true' : 'false' ) . '" data-mode="' . esc_attr( $key ) . '" data-t="' . esc_attr( implode( ',', $m[3] ) ) . '" data-help="' . esc_attr( $m[2] ) . '"><strong>' . esc_html( $m[0] ) . '</strong><span>' . esc_html( $m[1] ) . '</span></button>';
		$first = false;
	}
	$out .= '</div><p class="lp-muted" data-breath-help>' . esc_html( reset( $b )[2] ) . '</p>'
		. '<div class="lb-breath-actions"><label>Duración <select data-breath-min><option value="1">1 minuto</option><option value="2">2 minutos</option><option value="3" selected>3 minutos</option><option value="5">5 minutos</option><option value="10">10 minutos</option></select></label>'
		. '<button type="button" class="lp-btn" data-breath-go>Empezar</button><button type="button" class="lp-chip" data-breath-reset hidden>Reiniciar</button></div>'
		. '<p class="lp-note"><strong>Con cuidado:</strong> si te mareas, vuelve a respirar normal.</p></div></section>';
	return $out;
}

function luna_dp_question_html() {
	$q = luna_dp_questions();
	return '<section class="lp-section lp-box lb-question" data-questions="' . esc_attr( wp_json_encode( $q, JSON_UNESCAPED_UNICODE ) ) . '">'
		. '<span class="lp-stars" aria-hidden="true"></span>'
		. '<p class="lp-kicker">La pregunta de hoy</p>'
		. '<p class="lb-question-text" aria-live="polite" data-question>' . esc_html( luna_dp_question_of_day() ) . '</p>'
		. '<p class="lb-question-help">Cópiala en tu cuaderno y escribe cinco minutos sin parar. Mañana habrá otra.</p>'
		. '<p><button type="button" class="lp-chip" data-question-next hidden>Otra pregunta</button></p>'
		. '</section>';
}

function luna_dp_render_index( $page ) {
	$all  = luna_dp_practices();
	$base = Luna_Practica::url( 'desarrollo-personal' );
	ob_start();
	?>
	<header class="lp-hero lp-hero--ritual">
		<div>
			<p class="lp-kicker">Espiritualidad práctica · Desarrollo personal</p>
			<h1>Pequeñas prácticas para volver a ti</h1>
			<p class="lp-lead">Respirar, escribir, agradecer. Prácticas de uno a veinte minutos para bajar el ritmo, ordenar la cabeza y tratarte con más cariño. Sin fórmulas mágicas ni promesas: solo herramientas sencillas que puedes usar hoy.</p>
		</div>
		<div class="lp-moon-today lp-datebox">
			<span class="lp-stars" aria-hidden="true"></span>
			<span class="lp-glyph" aria-hidden="true">❀</span>
			<div>
				<p class="lp-kicker">Para empezar</p>
				<p class="lp-moon-name">Un minuto de respiración</p>
				<p class="lp-muted"><a href="#respira">Respira conmigo ↓</a></p>
			</div>
		</div>
	</header>
	<div id="respira"></div>
	<?php
	echo luna_dp_breath_html(); // phpcs:ignore WordPress.Security.EscapeOutput
	echo luna_dp_question_html(); // phpcs:ignore WordPress.Security.EscapeOutput
	?>
	<section class="lp-section">
		<h2>Prácticas</h2>
		<p class="lp-muted">Elige según el tiempo que tengas y lo que necesites hoy.</p>
		<div class="lp-grid">
			<?php foreach ( $all as $slug => $r ) : ?>
			<a class="lp-card" href="<?php echo esc_url( $base . $slug . '/' ); ?>">
				<span class="lp-card-icon" aria-hidden="true"><?php echo esc_html( $r['icon'] ); ?></span>
				<span class="lp-tag"><?php echo esc_html( $r['theme'] ); ?> · <?php echo esc_html( $r['duration'] ); ?></span>
				<h3><?php echo esc_html( $r['name'] ); ?></h3>
				<p><?php echo esc_html( $r['short'] ); ?></p>
			</a>
			<?php endforeach; ?>
		</div>
	</section>
	<section class="lp-section lp-band">
		<h2>Cómo usar esta sección</h2>
		<div class="lp-steps3">
			<div><span>1</span><h3>Respira</h3><p>Un minuto con el círculo para llegar al momento presente.</p></div>
			<div><span>2</span><h3>Escribe</h3><p>Responde a la pregunta de hoy en tu cuaderno, sin pensar mucho.</p></div>
			<div><span>3</span><h3>Elige una práctica</h3><p>Una por semana es suficiente. Lo que cuenta es volver a ella.</p></div>
		</div>
	</section>
	<?php
	echo luna_pr_faq_html( luna_dp_faq() ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo Luna_Shop::promo( 'consciente' ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo Luna_Shop::promo( 'gratitud' ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo Luna_Shop::promo( 'tiradas' ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo luna_pr_tarot_cta(); // phpcs:ignore WordPress.Security.EscapeOutput
	return ob_get_clean();
}

function luna_dp_render_practice( $page ) {
	$all  = luna_dp_practices();
	$r    = $all[ $page['slug'] ];
	$base = Luna_Practica::url( 'desarrollo-personal' );
	ob_start();
	?>
	<header class="lp-hero lp-hero--ritual">
		<div>
			<p class="lp-kicker">Desarrollo personal · <?php echo esc_html( $r['theme'] ); ?></p>
			<h1><?php echo esc_html( $r['title'] ); ?></h1>
			<?php foreach ( $r['intro'] as $para ) : ?>
			<p class="lp-lead"><?php echo esc_html( $para ); ?></p>
			<?php endforeach; ?>
		</div>
		<div class="lp-moon-today lp-datebox">
			<span class="lp-stars" aria-hidden="true"></span>
			<span class="lp-glyph" aria-hidden="true"><?php echo esc_html( $r['icon'] ); ?></span>
			<div>
				<p class="lp-kicker">Duración</p>
				<p class="lp-moon-name"><?php echo esc_html( $r['duration'] ); ?></p>
				<p class="lp-muted"><?php echo esc_html( $r['theme'] ); ?></p>
			</div>
		</div>
	</header>

	<?php if ( ! empty( $r['breath'] ) ) { echo luna_dp_breath_html( 'Elige tu ritmo' ); } // phpcs:ignore WordPress.Security.EscapeOutput ?>

	<dl class="lp-facts">
		<div><dt>Duración</dt><dd><?php echo esc_html( $r['duration'] ); ?></dd></div>
		<div><dt>Cuándo</dt><dd><?php echo esc_html( $r['when'] ); ?></dd></div>
	</dl>

	<div class="lp-two">
		<section class="lp-section">
			<h2>Qué necesitas</h2>
			<ul class="lp-checks">
				<?php foreach ( $r['materials'] as $m ) : ?><li><?php echo esc_html( $m ); ?></li><?php endforeach; ?>
			</ul>
		</section>
		<section class="lp-section lp-box">
			<span class="lp-stars" aria-hidden="true"></span>
			<h2>Preguntas para tu cuaderno</h2>
			<ul class="lp-prompts">
				<?php foreach ( $r['prompts'] as $q ) : ?><li><?php echo esc_html( $q ); ?></li><?php endforeach; ?>
			</ul>
		</section>
	</div>

	<section class="lp-section" data-ritual-title="<?php echo esc_attr( $r['name'] ); ?>" data-candle="<?php echo esc_attr( preg_grep( '/vela/i', $r['materials'] ) ? '1' : '0' ); ?>">
		<div class="lp-steps-head">
			<h2>Paso a paso</h2>
			<button type="button" class="lp-btn lp-guided-open" hidden><span aria-hidden="true">◌</span> Hacerlo conmigo</button>
		</div>
		<ol class="lp-steps">
			<?php foreach ( $r['steps'] as $s ) : ?>
			<li><h3><?php echo esc_html( $s[0] ); ?></h3><p><?php echo esc_html( $s[1] ); ?></p></li>
			<?php endforeach; ?>
		</ol>
		<?php if ( ! empty( $r['safety'] ) ) : ?>
		<p class="lp-note"><strong>Con cuidado:</strong> <?php echo esc_html( $r['safety'] ); ?></p>
		<?php endif; ?>
	</section>

	<?php if ( ! empty( $r['sections'] ) ) : foreach ( $r['sections'] as $sec ) : ?>
	<section class="lp-section lp-band">
		<h2><?php echo esc_html( $sec[0] ); ?></h2>
		<div class="lp-trads">
			<?php foreach ( $sec[1] as $it ) : ?>
			<div class="lp-trad"><h3><?php echo esc_html( $it[0] ); ?></h3><p><?php echo esc_html( $it[1] ); ?></p></div>
			<?php endforeach; ?>
		</div>
	</section>
	<?php endforeach; endif; ?>

	<?php if ( ! empty( $r['tips'] ) ) : ?>
	<section class="lp-section">
		<h2>Consejos</h2>
		<ul class="lp-tips">
			<?php foreach ( $r['tips'] as $t ) : ?><li><?php echo esc_html( $t ); ?></li><?php endforeach; ?>
		</ul>
	</section>
	<?php endif; ?>

	<?php echo luna_dp_question_html(); // phpcs:ignore WordPress.Security.EscapeOutput ?>
	<?php if ( ! empty( $r['faq'] ) ) { echo luna_pr_faq_html( $r['faq'] ); } // phpcs:ignore WordPress.Security.EscapeOutput ?>
	<?php
	// Each practice shows the guide that fits it best; the self-love workbook is the default.
	$promo = array(
		'diario-de-gratitud' => 'gratitud',
		'revision-semanal'   => 'vision',
		'respiracion-consciente'      => 'calma',
		'meditacion-de-cinco-minutos' => 'calma',
		'soltar-preocupaciones'       => 'calma',
		'carta-a-ti-misma'            => 'nino',
		'escritura-libre'             => 'sombra',
	);
	echo Luna_Shop::promo( isset( $promo[ $page['slug'] ] ) ? $promo[ $page['slug'] ] : 'amorpropio' ); // phpcs:ignore WordPress.Security.EscapeOutput
	?>

	<section class="lp-section">
		<h2>Otras prácticas</h2>
		<div class="lp-grid lp-grid--small">
			<?php foreach ( $all as $slug => $o ) : if ( $slug === $page['slug'] ) { continue; } ?>
			<a class="lp-card" href="<?php echo esc_url( $base . $slug . '/' ); ?>">
				<span class="lp-tag"><?php echo esc_html( $o['theme'] ); ?> · <?php echo esc_html( $o['duration'] ); ?></span>
				<h3><?php echo esc_html( $o['name'] ); ?></h3>
			</a>
			<?php endforeach; ?>
		</div>
	</section>
	<?php
	return ob_get_clean();
}
