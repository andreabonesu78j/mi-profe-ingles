<?php
defined( 'ABSPATH' ) || exit;

/* ---------- Meditación: a timer with a soft bell and guided meditations, each with its own page ---------- */

function luna_med_list() {
	return array(
		'meditacion-para-principiantes' => array(
			'name'     => 'Meditación para principiantes',
			'title'    => 'Meditación para principiantes: tu primera meditación en 5 minutos',
			'seo'      => 'Meditación para principiantes: cómo meditar paso a paso (5 minutos, guiada)',
			'desc'     => 'Aprende a meditar en 5 minutos con una meditación guiada paso a paso, un temporizador con campana y respuestas a las dudas más comunes. Gratis.',
			'icon'     => '◌',
			'theme'    => 'Empezar',
			'duration' => '5 minutos',
			'minutes'  => 5,
			'when'     => 'Cualquier momento tranquilo del día. Por la mañana suele ser más fácil crear el hábito.',
			'short'    => 'La respiración como ancla. Lo esencial para empezar hoy.',
			'intro'    => array(
				'Meditar no es dejar la mente en blanco. Es elegir algo en lo que apoyar la atención, darte cuenta cuando se va y volver, con amabilidad, una y otra vez. Ese volver es la práctica.',
				'Esta es la meditación más sencilla: usar la respiración como ancla durante cinco minutos.',
			),
			'materials' => array( 'Una silla o un cojín', '5 minutos sin interrupciones', 'El temporizador de esta página' ),
			'prompts'  => array( '¿Cuántas veces se fue mi mente? ¿A dónde solía irse?', '¿Cómo me siento ahora comparado con antes de empezar?', '¿A qué hora del día me resultaría fácil repetirlo?' ),
			'steps'    => array(
				array( 'Siéntate', 'Con la espalda recta pero no rígida, los pies en el suelo y las manos sobre los muslos. Puedes cerrar los ojos o mirar hacia el suelo, sin fijar la vista.' ),
				array( 'Llega', 'Toma tres respiraciones algo más profundas de lo normal. Al soltar el aire, deja caer los hombros.' ),
				array( 'Encuentra tu ancla', 'Deja que la respiración vaya a su ritmo y busca dónde la notas mejor: la nariz, el pecho o la barriga. Quédate ahí.' ),
				array( 'Cuenta si te ayuda', 'Cuenta cada vez que sueltas el aire, de uno a diez. Al llegar a diez, vuelve a empezar.' ),
				array( 'Cuando te distraigas', 'Te vas a distraer, y está bien. Cuando te des cuenta, nombra en silencio «pensando» y vuelve a la respiración. Sin enfadarte.' ),
				array( 'Cierra', 'Cuando suene la campana, abre los ojos despacio, mueve los dedos y date las gracias por este rato.' ),
			),
			'safety'   => 'si en algún momento te sientes mal, abre los ojos y respira con normalidad. La meditación no sustituye un tratamiento médico ni psicológico.',
			'faq'      => array(
				array( '¿Qué pasa si no paro de pensar?', 'Es lo normal. La mente piensa; meditar es darte cuenta y volver. Cada vez que vuelves estás practicando bien.' ),
				array( '¿Cuánto tiempo debo meditar?', 'Empieza con cinco minutos al día. Es mejor poco y a diario que mucho de vez en cuando.' ),
				array( '¿Puedo meditar tumbada o tumbado?', 'Sí, aunque es más fácil dormirse. Si te pasa, prueba sentada o sentado.' ),
			),
		),
		'escaneo-corporal'              => array(
			'name'     => 'Escaneo corporal',
			'title'    => 'Escaneo corporal: recorre tu cuerpo y suelta la tensión',
			'seo'      => 'Meditación de escaneo corporal guiada (10 minutos) para relajarte',
			'desc'     => 'Meditación guiada de escaneo corporal: recorre tu cuerpo de los pies a la cabeza para notar y soltar la tensión. 10 minutos, con temporizador y campana.',
			'icon'     => '✦',
			'theme'    => 'Cuerpo',
			'duration' => '10 minutos',
			'minutes'  => 10,
			'when'     => 'Al final del día, después de hacer ejercicio o cuando notes el cuerpo tenso.',
			'short'    => 'De los pies a la cabeza, parte por parte.',
			'intro'    => array(
				'El cuerpo guarda lo que la cabeza no tiene tiempo de atender: hombros que suben, mandíbula apretada, una tripa encogida. El escaneo corporal es un recorrido lento para notar esas zonas y darles permiso para aflojar.',
				'No tienes que relajarte a la fuerza. Solo mirar, con curiosidad, y dejar que lo que pueda soltarse se suelte.',
			),
			'materials' => array( 'Una esterilla, la cama o un sofá', 'Una manta si hace fresco', '10 minutos' ),
			'prompts'  => array( '¿Qué zona de mi cuerpo estaba más tensa?', '¿Hubo alguna zona que no pude sentir bien?', '¿Qué me pide mi cuerpo hoy?' ),
			'steps'    => array(
				array( 'Túmbate o siéntate', 'Boca arriba con los brazos a los lados, o sentada o sentado con apoyo. Cierra los ojos y respira tres veces despacio.' ),
				array( 'Los pies', 'Lleva la atención a los pies: los dedos, las plantas, los talones. Nota la temperatura, el contacto con el suelo o la manta. Al soltar el aire, imagina que se aflojan.' ),
				array( 'Las piernas', 'Sube despacio por los tobillos, las pantorrillas, las rodillas y los muslos. Si encuentras tensión, respira hacia ella.' ),
				array( 'La barriga y la espalda', 'Nota cómo la barriga sube y baja con la respiración. Siente la espalda apoyada, de abajo arriba.' ),
				array( 'Los brazos y las manos', 'Recorre los hombros, los brazos, los codos, las muñecas, las palmas y cada dedo.' ),
				array( 'El cuello y la cara', 'Afloja el cuello, la mandíbula, la lengua, los ojos y la frente. Es donde más tensión solemos guardar.' ),
				array( 'Todo el cuerpo', 'Siente el cuerpo entero, de una vez, respirando. Quédate así hasta que suene la campana y vuelve moviendo despacio los dedos.' ),
			),
			'safety'   => 'si alguna parte del cuerpo te duele o te trae malestar, puedes saltarla. Si tienes dolor persistente, consulta con tu médico.',
			'faq'      => array(
				array( '¿Y si me duermo?', 'Si lo haces por la noche, no pasa nada: era lo que tu cuerpo necesitaba. De día, prueba con los ojos entreabiertos.' ),
				array( '¿Y si no siento nada en una zona?', 'Es normal. Nota que «no sientes nada» y sigue. Con la práctica se perciben más detalles.' ),
			),
		),
		'meditacion-para-dormir'        => array(
			'name'     => 'Meditación para dormir',
			'title'    => 'Meditación para dormir: suelta el día y descansa',
			'seo'      => 'Meditación para dormir guiada (10 minutos): relajación para conciliar el sueño',
			'desc'     => 'Meditación guiada para dormir: respiración lenta, un recorrido por el cuerpo y una visualización para soltar el día. 10 minutos, gratis, con temporizador suave.',
			'icon'     => '☾',
			'theme'    => 'Descanso',
			'duration' => '10 minutos',
			'minutes'  => 10,
			'when'     => 'Ya en la cama, con la luz apagada o muy baja.',
			'short'    => 'Respirar despacio, soltar el día y dejarse llevar.',
			'intro'    => array(
				'Muchas noches no cuesta dormir por el cuerpo, sino por la cabeza: repasamos el día, adelantamos el de mañana. Esta meditación te ayuda a cerrar el día con suavidad y a dejar que el sueño llegue solo.',
				'Si te duermes antes de terminar, perfecto. Puedes elegir en el temporizador que no suene la campana final.',
			),
			'materials' => array( 'Tu cama', 'La pantalla con poco brillo o el móvil boca abajo', '10 minutos' ),
			'prompts'  => array( '¿Qué me rondaba la cabeza antes de dormir?', '¿Qué parte de la meditación me ayudó más?', '¿Qué puedo dejar preparado para mañana y así soltarlo antes?' ),
			'steps'    => array(
				array( 'Ponte cómoda o cómodo', 'Boca arriba o de lado, como sueles dormir. Deja que la cama te sostenga entera o entero.' ),
				array( 'Respira largo', 'Toma aire contando 4 y suéltalo contando 6. Hazlo unas diez veces, sin esfuerzo.' ),
				array( 'Repasa el día y suéltalo', 'Imagina el día como una película que pasa deprisa. No te detengas en nada. Al final, apaga la pantalla.' ),
				array( 'Afloja el cuerpo', 'Con cada exhalación, nota que pesan un poco más los pies, las piernas, la espalda, los brazos y la cabeza.' ),
				array( 'Tu lugar tranquilo', 'Imagina un lugar donde te sientas a salvo: una playa de noche, un bosque, tu habitación de la infancia. Mira sus colores, escucha sus sonidos.' ),
				array( 'Déjate llevar', 'Quédate ahí. Si llega un pensamiento, déjalo pasar como una nube y vuelve a tu lugar.' ),
			),
			'safety'   => 'si duermes mal casi todas las noches durante semanas, habla con tu médico.',
			'faq'      => array(
				array( '¿Puedo usarla todas las noches?', 'Sí. Repetirla cada noche ayuda a que el cuerpo asocie la meditación con el descanso.' ),
				array( '¿Y si me despierto de madrugada?', 'Vuelve a la respiración 4 · 6 sin mirar el reloj. Si pasan veinte minutos y no te duermes, levántate un rato con luz baja.' ),
			),
		),
		'meditacion-para-la-ansiedad'   => array(
			'name'     => 'Meditación para la ansiedad',
			'title'    => 'Meditación para la ansiedad: vuelve al presente en 5 minutos',
			'seo'      => 'Meditación para la ansiedad guiada (5 minutos): técnica 5-4-3-2-1 y respiración',
			'desc'     => 'Meditación corta para momentos de ansiedad o nervios: anclaje con los cinco sentidos (5-4-3-2-1) y respiración lenta. 5 minutos, gratis.',
			'icon'     => '❋',
			'theme'    => 'Calma',
			'duration' => '5 minutos',
			'minutes'  => 5,
			'when'     => 'Cuando notes nervios, el corazón acelerado o la cabeza a mil.',
			'short'    => 'Los cinco sentidos como ancla para volver aquí.',
			'intro'    => array(
				'Cuando la ansiedad sube, la mente se va al futuro: lo que podría pasar. Esta meditación te trae de vuelta al presente usando lo que tienes más cerca: tus sentidos y tu respiración.',
				'Puedes hacerla con los ojos abiertos, en cualquier sitio, incluso en el trabajo o en el transporte.',
			),
			'materials' => array( 'Donde estés', '5 minutos' ),
			'prompts'  => array( '¿Qué noté en el cuerpo cuando empezó la ansiedad?', '¿Qué sentido me ayudó más a volver?', '¿Qué me digo a mí misma o a mí mismo en esos momentos? ¿Qué me gustaría decirme?' ),
			'steps'    => array(
				array( 'Para', 'Deja lo que estés haciendo un momento. Apoya los pies en el suelo y nota el contacto.' ),
				array( 'Respira más lento', 'Toma aire por la nariz contando 4 y suéltalo contando 6. Tres o cuatro veces.' ),
				array( '5 cosas que ves', 'Mira a tu alrededor y nombra en silencio cinco cosas que ves. Fíjate en un detalle de cada una.' ),
				array( '4 cosas que tocas', 'La ropa, la silla, tus manos, el aire. Nota la textura y la temperatura.' ),
				array( '3 cosas que oyes', 'Sonidos lejanos y cercanos. No hace falta que sean agradables, solo escucharlos.' ),
				array( '2 cosas que hueles y 1 que saboreas', 'Puede ser algo muy sutil. Si no notas nada, imagina un olor que te guste.' ),
				array( 'Vuelve a respirar', 'Termina con unas respiraciones lentas. Dite: «Estoy aquí. Ahora mismo estoy a salvo».' ),
			),
			'safety'   => 'si la ansiedad es muy frecuente o muy intensa, te impide hacer tu vida o sientes dolor en el pecho, consulta con tu médico. Si piensas en hacerte daño, en España llama gratis al 024 y en México a la Línea de la Vida (800 911 2000).',
			'faq'      => array(
				array( '¿Sirve para un ataque de pánico?', 'Puede ayudar a pasar el momento, pero si tienes ataques de pánico, busca ayuda profesional: hay tratamientos que funcionan.' ),
				array( '¿Puedo hacerla con los ojos abiertos?', 'Sí. De hecho, esta meditación funciona mejor con los ojos abiertos.' ),
			),
		),
		'meditacion-de-bondad-amorosa'  => array(
			'name'     => 'Meditación de bondad amorosa',
			'title'    => 'Meditación de bondad amorosa: desearte bien a ti y a los demás',
			'seo'      => 'Meditación de bondad amorosa (metta) guiada: frases para cultivar la compasión',
			'desc'     => 'Meditación de bondad amorosa guiada: frases sencillas para desearte bien a ti, a alguien querido y al mundo. 10 minutos, gratis, con temporizador.',
			'icon'     => '♡',
			'theme'    => 'Corazón',
			'duration' => '10 minutos',
			'minutes'  => 10,
			'when'     => 'Cuando te sientas dura o duro contigo, después de un conflicto o como práctica semanal.',
			'short'    => 'Cuatro frases para tratarte con cariño y abrirte a los demás.',
			'intro'    => array(
				'La bondad amorosa es una práctica muy antigua que consiste en repetir buenos deseos, primero para ti y luego, poco a poco, para otras personas. No se trata de sentir algo especial: se trata de entrenar la intención de querer bien.',
				'Si al principio te cuesta desearte bien a ti, empieza por alguien a quien quieras mucho y vuelve a ti después.',
			),
			'materials' => array( 'Un lugar tranquilo', '10 minutos', 'Las cuatro frases (abajo)' ),
			'prompts'  => array( '¿A quién me resultó más fácil desearle bien? ¿Y más difícil?', '¿Qué sentí al decirme las frases a mí?', '¿Qué gesto amable puedo tener hoy con alguien?' ),
			'steps'    => array(
				array( 'Siéntate y respira', 'Cierra los ojos, pon una mano en el pecho si te ayuda y respira con calma unas veces.' ),
				array( 'Las cuatro frases', 'Que esté bien. Que esté en paz. Que me trate con cariño. Que viva con tranquilidad. Puedes cambiarlas por otras que te suenen más tuyas.' ),
				array( 'Para ti', 'Repite las frases despacio, para ti, durante un par de minutos. Si notas resistencia, nótala y sigue.' ),
				array( 'Para alguien querido', 'Piensa en alguien que te haga sonreír y dirige las frases hacia esa persona: que estés bien, que estés en paz…' ),
				array( 'Para alguien neutral', 'Alguien que ves a menudo pero no conoces bien: la panadera, un vecino. Repite las frases para esa persona.' ),
				array( 'Para todos', 'Amplía el deseo a tu ciudad, a tu país y a todos los seres: que todos estén bien, que todos estén en paz.' ),
				array( 'Vuelve a ti', 'Termina repitiendo una vez las frases para ti. Abre los ojos despacio.' ),
			),
			'safety'   => 'no hace falta incluir a personas que te hayan hecho daño. Esta práctica no te obliga a perdonar ni a mantener relaciones que te hieren.',
			'faq'      => array(
				array( '¿Y si no siento nada?', 'Es normal. La práctica es repetir la intención; el sentimiento llega a veces, y a veces no.' ),
				array( '¿Debo incluir a alguien con quien estoy enfadada o enfadado?', 'Solo si quieres y te sientes con fuerzas. Puedes dejarlo para más adelante o no hacerlo nunca.' ),
			),
		),
		'meditacion-caminando'          => array(
			'name'     => 'Meditación caminando',
			'title'    => 'Meditación caminando: atención plena en cada paso',
			'seo'      => 'Meditación caminando: cómo meditar mientras andas, paso a paso',
			'desc'     => 'Aprende a meditar caminando: atención a los pasos, la respiración y lo que te rodea. Ideal si te cuesta estar quieta o quieto. 10 minutos.',
			'icon'     => '❦',
			'theme'    => 'Movimiento',
			'duration' => '10 minutos',
			'minutes'  => 10,
			'when'     => 'Cuando te cueste estar quieta o quieto, en un parque, un pasillo o de camino al trabajo.',
			'short'    => 'Para quien no puede estar quieto: meditar al andar.',
			'intro'    => array(
				'No hace falta estar sentada o sentado para meditar. Caminar despacio, sintiendo cada paso, es una forma de meditación muy antigua y perfecta si la mente o el cuerpo están inquietos.',
				'Elige un recorrido corto y seguro: diez o veinte pasos de ida y vuelta bastan.',
			),
			'materials' => array( 'Un espacio de 10 a 20 pasos, dentro o fuera de casa', 'Calzado cómodo o pies descalzos', '10 minutos' ),
			'prompts'  => array( '¿Qué noté en los pies que normalmente no noto?', '¿Cómo cambió mi ritmo al caminar despacio?', '¿Dónde podría caminar así cada día?' ),
			'steps'    => array(
				array( 'Ponte de pie', 'Los pies separados al ancho de las caderas. Siente el peso del cuerpo sobre las plantas de los pies.' ),
				array( 'Empieza muy despacio', 'Levanta un pie, muévelo hacia delante y apóyalo, notando el talón, la planta y los dedos. Luego el otro.' ),
				array( 'Nombra el movimiento', 'Si te ayuda, di en silencio: «levanto, muevo, apoyo».' ),
				array( 'Une la respiración', 'Si te resulta natural, da un paso al tomar aire y otro al soltarlo.' ),
				array( 'Al dar la vuelta', 'Al final del recorrido, para, respira y gira despacio, notando el giro.' ),
				array( 'Abre los sentidos', 'En los últimos minutos, camina a tu ritmo normal y nota los sonidos, el aire y los colores a tu alrededor.' ),
			),
			'safety'   => 'hazlo en un lugar seguro, sin tráfico. Si tienes problemas de equilibrio, camina cerca de una pared o apóyate.',
			'faq'      => array(
				array( '¿Puedo hacerlo por la calle?', 'Sí, a tu ritmo normal y con los ojos bien abiertos. La versión lenta es mejor en casa o en un parque.' ),
				array( '¿Cuánto tiempo?', 'Diez minutos está bien. Si te gusta, puede ser tu paseo diario.' ),
			),
		),
		'meditacion-de-luna-llena'      => array(
			'name'     => 'Meditación de luna llena',
			'title'    => 'Meditación de luna llena: agradecer y soltar con la luz de la luna',
			'seo'      => 'Meditación de luna llena guiada: visualización para agradecer y soltar',
			'desc'     => 'Meditación guiada de luna llena: una visualización con la luz de la luna para agradecer lo vivido y soltar lo que pesa. 10 minutos, con temporizador.',
			'icon'     => '○',
			'theme'    => 'Luna',
			'duration' => '10 minutos',
			'minutes'  => 10,
			'when'     => 'La noche de luna llena o los dos días cercanos, mejor si puedes ver la luna.',
			'short'    => 'Una visualización para agradecer y soltar.',
			'intro'    => array(
				'La luna llena es, en muchas tradiciones, un momento para mirar lo que ha crecido y agradecerlo, y para soltar lo que ya no hace falta. Esta meditación usa la imagen de su luz como apoyo.',
				'Si puedes, hazla junto a una ventana o al aire libre, mirando la luna antes de cerrar los ojos.',
			),
			'materials' => array( 'Un lugar donde ver la luna (si puedes)', 'Una vela (opcional)', 'Tu cuaderno' ),
			'prompts'  => array( '¿Qué agradezco de este ciclo?', '¿Qué estoy lista o listo para soltar?', '¿Qué imagen o sensación me quedó de la meditación?' ),
			'steps'    => array(
				array( 'Mira la luna', 'Si la ves, mírala unos instantes. Si no, imagínala grande y brillante sobre ti.' ),
				array( 'Respira su luz', 'Cierra los ojos. Al tomar aire, imagina que su luz plateada entra por la coronilla y llena tu cuerpo.' ),
				array( 'Agradece', 'Piensa en tres cosas que han ido bien desde la última luna nueva. Por cada una, di en silencio «gracias».' ),
				array( 'Encuentra lo que pesa', 'Pregúntate qué te sobra ahora: una preocupación, un hábito, un enfado. Nótalo en el cuerpo.' ),
				array( 'Suelta', 'Al soltar el aire, imagina que eso que pesa sale de ti como una sombra y la luz de la luna lo disuelve.' ),
				array( 'Quédate en la luz', 'Respira unos minutos sintiéndote ligera o ligero, envuelta o envuelto en luz. Cuando suene la campana, abre los ojos y escribe.' ),
			),
			'safety'   => 'si usas vela, no la dejes nunca sin vigilar y apágala al terminar.',
			'faq'      => array(
				array( '¿Tiene que ser justo la noche de luna llena?', 'No. La energía simbólica de la luna llena se suele considerar activa uno o dos días antes y después.' ),
				array( '¿Cuándo es la próxima luna llena?', 'Consúltalo en nuestro calendario lunar, con las horas de tu zona.' ),
			),
		),
		'meditacion-de-la-manana'       => array(
			'name'     => 'Meditación de la mañana',
			'title'    => 'Meditación de la mañana: empieza el día con intención',
			'seo'      => 'Meditación de la mañana guiada (5 minutos) para empezar el día con energía e intención',
			'desc'     => 'Meditación corta para la mañana: despertar el cuerpo, respirar y elegir una intención para el día. 5 minutos, gratis, con temporizador y campana.',
			'icon'     => '☼',
			'theme'    => 'Intención',
			'duration' => '5 minutos',
			'minutes'  => 5,
			'when'     => 'Al levantarte, antes de mirar el móvil.',
			'short'    => 'Cinco minutos para elegir cómo quieres vivir hoy.',
			'intro'    => array(
				'Cómo empiezas el día influye en cómo lo vives. Cinco minutos antes de abrir el correo o las redes te ayudan a llegar a tu día en lugar de ser arrastrada o arrastrado por él.',
				'Esta meditación termina con una intención: una palabra o una frase que te acompañe hasta la noche.',
			),
			'materials' => array( 'Un lugar cerca de la luz natural, si puedes', '5 minutos', 'Un vaso de agua para después' ),
			'prompts'  => array( '¿Qué intención elegí hoy?', '¿Cómo me acompañó durante el día?', '¿Qué cambia cuando empiezo el día así?' ),
			'steps'    => array(
				array( 'Estírate', 'Antes de sentarte, estira los brazos hacia arriba y bosteza si te apetece. Despierta el cuerpo.' ),
				array( 'Siéntate y respira', 'Tres respiraciones profundas. Nota cómo está tu energía hoy, sin juzgarla.' ),
				array( 'Agradece algo pequeño', 'Una cama caliente, un día nuevo, alguien que te quiere. Solo una cosa.' ),
				array( 'Imagina tu día', 'Repasa lo que viene hoy. Imagina que lo vives con calma, incluso los momentos difíciles.' ),
				array( 'Elige una intención', 'Una palabra o una frase: «paciencia», «hoy me escucho», «voy paso a paso». Repítela tres veces.' ),
				array( 'Empieza', 'Abre los ojos, bebe agua y llévate tu intención contigo.' ),
			),
			'safety'   => '',
			'faq'      => array(
				array( '¿Y si no tengo tiempo por la mañana?', 'Con tres minutos basta. Puedes hacerla incluso sentada o sentado en la cama.' ),
				array( '¿Qué intención elijo?', 'La que necesites hoy. Si dudas, pregúntate: ¿cómo quiero sentirme esta noche al acostarme?' ),
			),
		),
	);
}

function luna_med_paths() {
	$paths = array( 'meditacion' );
	foreach ( array_keys( luna_med_list() ) as $slug ) {
		$paths[] = 'meditacion/' . $slug;
	}
	return $paths;
}

function luna_med_faq() {
	return array(
		array( '¿Qué es meditar?', 'Entrenar la atención: elegir algo en lo que apoyarla (la respiración, el cuerpo, una frase), darte cuenta cuando se va y volver con amabilidad.' ),
		array( '¿Necesito experiencia?', 'No. Empieza por la meditación para principiantes: cinco minutos con el temporizador de esta página.' ),
		array( '¿Cuál es el mejor momento para meditar?', 'El que puedas repetir cada día. Por la mañana es más fácil crear el hábito; por la noche ayuda a descansar.' ),
		array( '¿La meditación cura la ansiedad o el insomnio?', 'No es un tratamiento. Puede ayudarte a sentirte más tranquila o tranquilo, pero si la ansiedad o el insomnio te impiden hacer tu vida, habla con tu médico o con un profesional de la psicología. Si piensas en hacerte daño, en España puedes llamar gratis al 024, a cualquier hora.' ),
	);
}

function luna_med_route( $path ) {
	$all   = luna_med_list();
	$home  = Luna_Practica::url( 'meditacion' );
	$crumb = array( 'Meditación', $home );
	if ( '' === $path ) {
		return array(
			'title'       => 'Meditación guiada gratis: temporizador y 8 meditaciones paso a paso',
			'description' => 'Meditaciones guiadas gratis: para principiantes, para dormir, para la ansiedad, escaneo corporal, bondad amorosa, luna llena y más. Con temporizador de meditación y campana.',
			'canonical'   => $home,
			'crumbs'      => Luna_Practica::crumbs( array( $crumb ) ),
			'schema'      => array( Luna_Practica::faq_schema( luna_med_faq() ) ),
			'render'      => 'luna_med_render_index',
		);
	}
	if ( ! isset( $all[ $path ] ) ) {
		return null;
	}
	$r = $all[ $path ];
	$u = Luna_Practica::url( 'meditacion/' . $path );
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
					'totalTime'   => 'PT' . (int) $r['minutes'] . 'M',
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
		'render'      => 'luna_med_render_page',
		'slug'        => $path,
	);
}

/** Meditation timer with a soft singing-bowl bell made in the browser (no sound files). */
function luna_med_timer_html( $minutes = 5, $heading = 'Temporizador de meditación' ) {
	$opts = '';
	foreach ( array( 1, 3, 5, 10, 15, 20, 30 ) as $m ) {
		$opts .= '<option value="' . $m . '"' . selected( (int) $minutes, $m, false ) . '>' . $m . ( 1 === $m ? ' minuto' : ' minutos' ) . '</option>';
	}
	return '<section class="lp-section lb-breath lb-med" data-medtimer>'
		. '<span class="lp-stars" aria-hidden="true"></span>'
		. '<div class="lb-breath-stage"><div class="lb-breath-orb lb-med-orb" aria-hidden="true"><span class="lb-breath-ring"></span><span class="lb-breath-core"></span></div>'
		. '<p class="lb-breath-cue lb-med-time" data-med-big aria-hidden="true">' . (int) $minutes . ':00</p>'
		. '<p class="lb-breath-count" data-med-cue aria-live="polite">Pulsa empezar</p>'
		. '<svg class="lb-breath-progress" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48"/><circle class="lb-bp-bar" cx="50" cy="50" r="48" pathLength="100" data-med-bar/></svg></div>'
		. '<div class="lb-breath-timer" role="timer" aria-live="off"><div><span class="lb-bt-num" data-med-left>' . (int) $minutes . ':00</span><span class="lb-bt-lab">restante</span></div>'
		. '<div><span class="lb-bt-num" data-med-elapsed>0:00</span><span class="lb-bt-lab">llevas</span></div>'
		. '<div><span class="lb-bt-num" data-med-bells>0</span><span class="lb-bt-lab">campanas</span></div></div>'
		. '<div class="lb-breath-panel"><h2>' . esc_html( $heading ) . '</h2>'
		. '<p>Elige cuánto tiempo quieres meditar. Una campana suave marca el inicio y el final; si quieres, también puede sonar a intervalos para ayudarte a volver.</p>'
		. '<div class="lb-breath-actions lb-med-opts">'
		. '<label>Duración <select data-med-min>' . $opts . '</select></label>'
		. '<label>Campana intermedia <select data-med-every><option value="0">Ninguna</option><option value="1">Cada minuto</option><option value="2">Cada 2 minutos</option><option value="5">Cada 5 minutos</option></select></label>'
		. '<label>Al final <select data-med-end><option value="3">Tres campanadas</option><option value="1">Una campanada</option><option value="0">Sin sonido (para dormir)</option></select></label>'
		. '</div>'
		. '<div class="lb-breath-actions"><button type="button" class="lp-btn" data-med-go>Empezar</button><button type="button" class="lp-chip" data-med-reset hidden>Reiniciar</button>'
		. '<button type="button" class="lp-chip" data-med-test>Probar campana</button></div>'
		. '<p class="lp-note"><strong>Consejo:</strong> sube un poco el volumen y deja la pantalla encendida; el temporizador intenta que no se apague mientras meditas.</p></div></section>';
}

function luna_med_render_index( $page ) {
	$all  = luna_med_list();
	$base = Luna_Practica::url( 'meditacion' );
	ob_start();
	?>
	<header class="lp-hero lp-hero--ritual">
		<div>
			<p class="lp-kicker">Espiritualidad práctica · Meditación</p>
			<h1>Meditación guiada, a tu ritmo</h1>
			<p class="lp-lead">Un temporizador con campana y ocho meditaciones paso a paso: para empezar, para dormir, para los días de nervios, para el cuerpo y para la luna. De 5 a 10 minutos, gratis y sin registro.</p>
		</div>
		<div class="lp-moon-today lp-datebox">
			<span class="lp-stars" aria-hidden="true"></span>
			<span class="lp-glyph" aria-hidden="true">◌</span>
			<div>
				<p class="lp-kicker">Para empezar</p>
				<p class="lp-moon-name">Cinco minutos</p>
				<p class="lp-muted"><a href="<?php echo esc_url( $base . 'meditacion-para-principiantes/' ); ?>">Tu primera meditación →</a></p>
			</div>
		</div>
	</header>
	<?php echo luna_med_timer_html( 5 ); // phpcs:ignore WordPress.Security.EscapeOutput ?>
	<section class="lp-section">
		<h2>Meditaciones guiadas</h2>
		<p class="lp-muted">Cada una tiene sus pasos, su temporizador y un modo «hazlo conmigo» que te muestra un paso cada vez.</p>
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
		<h2>Cómo empezar a meditar</h2>
		<div class="lp-steps3">
			<div><span>1</span><h3>Poco y cada día</h3><p>Cinco minutos diarios valen más que una hora una vez al mes.</p></div>
			<div><span>2</span><h3>Siempre a la misma hora</h3><p>Únelo a algo que ya haces: después del café, antes de dormir.</p></div>
			<div><span>3</span><h3>Sin juzgarte</h3><p>Distraerte es parte de meditar. Volver es la práctica.</p></div>
		</div>
	</section>
	<?php
	echo luna_pr_faq_html( luna_med_faq() ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo Luna_Shop::promo( 'meditaciones' ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo Luna_Shop::promo( 'bienestar' ); // phpcs:ignore WordPress.Security.EscapeOutput
	echo '<section class="lp-section"><p class="lp-muted">¿Prefieres un ritmo de respiración guiado con animación? Prueba la <a href="' . esc_url( Luna_Practica::url( 'desarrollo-personal/respiracion-consciente' ) ) . '">respiración consciente</a>.</p></section>';
	return ob_get_clean();
}

function luna_med_render_page( $page ) {
	$all  = luna_med_list();
	$r    = $all[ $page['slug'] ];
	$base = Luna_Practica::url( 'meditacion' );
	ob_start();
	?>
	<header class="lp-hero lp-hero--ritual">
		<div>
			<p class="lp-kicker">Meditación · <?php echo esc_html( $r['theme'] ); ?></p>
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

	<dl class="lp-facts">
		<div><dt>Duración</dt><dd><?php echo esc_html( $r['duration'] ); ?></dd></div>
		<div><dt>Cuándo</dt><dd><?php echo esc_html( $r['when'] ); ?></dd></div>
	</dl>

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

	<?php echo luna_med_timer_html( $r['minutes'], 'Medita con el temporizador' ); // phpcs:ignore WordPress.Security.EscapeOutput ?>

	<div class="lp-two">
		<section class="lp-section">
			<h2>Qué necesitas</h2>
			<ul class="lp-checks">
				<?php foreach ( $r['materials'] as $m ) : ?><li><?php echo esc_html( $m ); ?></li><?php endforeach; ?>
			</ul>
		</section>
		<section class="lp-section lp-box">
			<span class="lp-stars" aria-hidden="true"></span>
			<h2>Preguntas para después</h2>
			<ul class="lp-prompts">
				<?php foreach ( $r['prompts'] as $q ) : ?><li><?php echo esc_html( $q ); ?></li><?php endforeach; ?>
			</ul>
		</section>
	</div>

	<?php if ( ! empty( $r['faq'] ) ) { echo luna_pr_faq_html( $r['faq'] ); } // phpcs:ignore WordPress.Security.EscapeOutput ?>
	<?php
	$promo = array(
		'meditacion-para-dormir'       => 'suenos',
		'meditacion-para-la-ansiedad'  => 'calma',
		'meditacion-de-bondad-amorosa' => 'afirmaciones',
		'meditacion-de-luna-llena'     => 'guia',
		'escaneo-corporal'             => 'chakras',
		'meditacion-caminando'         => 'mindfulness',
		'meditacion-de-la-manana'      => 'visualizaciones',
		'meditacion-para-principiantes' => 'bienestar',
	);
	echo Luna_Shop::promo( isset( $promo[ $page['slug'] ] ) ? $promo[ $page['slug'] ] : 'meditaciones' ); // phpcs:ignore WordPress.Security.EscapeOutput
	?>

	<section class="lp-section">
		<h2>Otras meditaciones</h2>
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
