<?php
defined( 'ABSPATH' ) || exit;

/**
 * Rituales de luna: the words. Each ritual is a short, practical routine with things people already have at home.
 * 'phase' links a ritual to a moon phase (0 new, 1 first quarter, 2 full, 3 last quarter); null = any day.
 */
function luna_rituales() {
	return array(
		'luna-nueva'       => array(
			'promo_key' => 'vision', // intentions + one sheet per new moon in the kit
			'phase'    => 0,
			'name'     => 'Luna nueva',
			'title'    => 'Ritual de luna nueva: sembrar tus intenciones',
			'seo'      => 'Ritual de luna nueva: cómo hacerlo en casa paso a paso',
			'desc'     => 'Ritual de luna nueva sencillo para escribir tus intenciones: materiales que ya tienes en casa, pasos, preguntas para el diario y la fecha de la próxima luna nueva.',
			'short'    => 'Un rato tranquilo para elegir qué quieres hacer crecer este mes y escribirlo.',
			'theme'    => 'Empezar',
			'duration' => '15–20 minutos',
			'when'     => 'El día de la luna nueva o los dos días siguientes, por la tarde o por la noche.',
			'intro'    => array(
				'La luna nueva es el momento en que la luna no se ve en el cielo: el ciclo vuelve a empezar. Muchas tradiciones lo usan para sembrar, para empezar proyectos y para poner nombre a lo que deseamos.',
				'No hace falta creer en nada para que este ritual te sirva. Es una excusa bonita para parar una vez al mes, mirar tu vida con calma y decidir hacia dónde quieres ir.',
			),
			'materials' => array( 'Papel y bolígrafo (o tu cuaderno)', 'Una vela o una luz suave', 'Un vaso de agua', 'Opcional: una planta, una semilla o una piedra que te guste' ),
			'steps'    => array(
				array( 'Prepara el espacio', 'Busca un rincón donde nadie te interrumpa. Apaga notificaciones, baja la luz y enciende la vela. Pon el vaso de agua cerca.' ),
				array( 'Respira y llega', 'Siéntate cómoda o cómodo. Respira hondo cinco veces, soltando el aire despacio por la boca. Nota los pies en el suelo.' ),
				array( 'Mira el mes que acaba', 'Escribe en dos o tres líneas cómo ha sido tu último mes: qué te ha dado energía y qué te la ha quitado.' ),
				array( 'Escribe tus intenciones', 'Escribe tres intenciones en presente, como si ya estuvieran pasando: «Me acuesto antes de medianoche», «Pido ayuda cuando la necesito». Mejor concretas que enormes.' ),
				array( 'Elige un primer paso', 'Debajo de cada intención, anota una acción pequeña que puedas hacer esta semana.' ),
				array( 'Cierra el ritual', 'Lee tus intenciones en voz alta, bebe el agua despacio y apaga la vela. Guarda el papel en un lugar donde lo veas (o en tu cuaderno).' ),
			),
			'prompts'  => array( '¿Qué quiero que crezca en mi vida este mes?', '¿Qué necesito para sentirme en paz cada día?', '¿Qué estoy lista o listo para empezar, aunque me dé un poco de miedo?' ),
			'tips'     => array( 'Si no sabes qué escribir, empieza por cómo quieres sentirte, no por lo que quieres conseguir.', 'Tres intenciones son suficientes. Si escribes diez, ninguna tendrá espacio.', 'Vuelve a leerlas en el cuarto creciente para ver cómo van.' ),
		),
		'cuarto-creciente' => array(
			'promo_key' => 'cristales', // candle and stone for the growing moon
			'phase'    => 1,
			'name'     => 'Cuarto creciente',
			'title'    => 'Ritual de cuarto creciente: dar el primer paso',
			'seo'      => 'Ritual de cuarto creciente: pasar a la acción con tus intenciones',
			'desc'     => 'Ritual corto para el cuarto creciente: revisa tus intenciones de luna nueva, elige una acción y date impulso. Pasos sencillos y fecha del próximo cuarto creciente.',
			'short'    => 'Revisar tus intenciones y pasar a la acción con un paso pequeño y concreto.',
			'theme'    => 'Actuar',
			'duration' => '10 minutos',
			'when'     => 'El día del cuarto creciente, mejor por la mañana.',
			'intro'    => array(
				'Una semana después de la luna nueva, la luna se ve medio iluminada y sigue creciendo. Es un buen momento para pasar de la idea a la acción.',
				'Este ritual es corto y práctico: revisas lo que escribiste en la luna nueva y eliges qué vas a hacer hoy para acercarte.',
			),
			'materials' => array( 'Las intenciones que escribiste en la luna nueva', 'Un bolígrafo', 'Opcional: tu música favorita para moverte' ),
			'steps'    => array(
				array( 'Activa el cuerpo', 'Ponte de pie, estira los brazos hacia arriba y sacude las manos y los hombros durante un minuto. Si te apetece, pon una canción y muévete.' ),
				array( 'Relee tus intenciones', 'Lee despacio lo que escribiste en la luna nueva. Marca la intención que más te importa ahora mismo.' ),
				array( 'Mira los obstáculos', 'Escribe qué te está frenando: falta de tiempo, miedo, cansancio… Ponerle nombre ya le quita fuerza.' ),
				array( 'Elige una acción para hoy', 'Escribe una sola cosa que puedas hacer hoy, aunque sea pequeña: una llamada, un correo, diez minutos de algo.' ),
				array( 'Hazla', 'Si puedes, hazla ahora mismo. Si no, ponle hora en tu agenda antes de cerrar el ritual.' ),
			),
			'prompts'  => array( '¿Qué me está frenando de verdad?', '¿Cuál es el paso más pequeño que puedo dar hoy?', '¿A quién podría pedir ayuda?' ),
			'tips'     => array( 'Si ves que una intención ya no te encaja, cámbiala. Las intenciones son tuyas, no un contrato.', 'Celebra el paso aunque sea mínimo: el impulso viene de hacer, no de pensar.' ),
		),
		'luna-llena'       => array(
			'promo_key' => 'tarot', // a full moon reading fits the tarot workbook
			'phase'    => 2,
			'name'     => 'Luna llena',
			'title'    => 'Ritual de luna llena: agradecer y soltar',
			'seo'      => 'Ritual de luna llena para soltar y agradecer, paso a paso',
			'desc'     => 'Ritual de luna llena fácil de hacer en casa: gratitud, escribir lo que quieres soltar y agua de luna. Materiales, pasos, preguntas y la fecha de la próxima luna llena.',
			'short'    => 'Celebrar lo que ya tienes y soltar lo que te pesa, con papel, agua y un poco de luz.',
			'theme'    => 'Agradecer y soltar',
			'duration' => '20–30 minutos',
			'when'     => 'La noche de la luna llena, o la anterior o la siguiente.',
			'intro'    => array(
				'En la luna llena la luna está completamente iluminada: es el punto más alto del ciclo. Tradicionalmente es un momento para celebrar lo conseguido y para soltar lo que ya no necesitas.',
				'Este ritual tiene dos partes: primero agradeces, después escribes lo que quieres dejar ir. Al terminar, muchas personas sienten más ligereza y más claridad.',
			),
			'materials' => array( 'Dos hojas de papel y un bolígrafo', 'Una vela', 'Un tarro o vaso de cristal con agua (para el agua de luna)', 'Opcional: una manta y una infusión' ),
			'steps'    => array(
				array( 'Mira la luna', 'Si puedes, sal al balcón o mírala desde la ventana unos minutos. Si está nublado, no pasa nada: sabes que está ahí.' ),
				array( 'Prepara el agua de luna', 'Deja el tarro con agua junto a la ventana, donde le llegue la luz de la luna esta noche. Mañana puedes usarla para regar tus plantas o lavarte la cara como gesto de cuidado.' ),
				array( 'Agradece', 'En la primera hoja, escribe diez cosas que agradeces de este mes: grandes o pequeñas. Léelas despacio.' ),
				array( 'Escribe lo que sueltas', 'En la segunda hoja, escribe lo que quieres dejar ir: un hábito, una preocupación, una culpa, una relación que ya no te hace bien.' ),
				array( 'Suelta', 'Rompe la segunda hoja en trozos pequeños, despacio, y tírala a la basura o entiérrala en una maceta. Mientras lo haces, di: «Te suelto. Gracias por lo que me enseñaste».' ),
				array( 'Cierra el ritual', 'Respira hondo tres veces, apaga la vela y guarda la lista de gratitud.' ),
			),
			'prompts'  => array( '¿Qué ha florecido este mes, aunque sea pequeño?', '¿Qué cargo que ya no es mío?', '¿De qué me siento orgullosa u orgulloso?' ),
			'tips'     => array( 'Si vives con más gente, puedes hacer la parte de gratitud en grupo: cada uno dice tres cosas.', 'No hace falta quemar el papel: romperlo funciona igual y es más seguro dentro de casa.' ),
			'safety'   => 'Nunca dejes una vela encendida sin vigilancia y no quemes papeles dentro de casa.',
		),
		'cuarto-menguante' => array(
			'promo_key' => 'suenos', // rest and letting go: the dream diary
			'phase'    => 3,
			'name'     => 'Cuarto menguante',
			'title'    => 'Ritual de cuarto menguante: ordenar y descansar',
			'seo'      => 'Ritual de cuarto menguante: limpiar, ordenar y descansar',
			'desc'     => 'Ritual de cuarto menguante para ordenar tu casa y tu cabeza: limpieza de un espacio, lista de pendientes y descanso. Pasos sencillos y fecha del próximo cuarto menguante.',
			'short'    => 'Limpiar un rincón, cerrar pendientes y darte permiso para descansar.',
			'theme'    => 'Ordenar',
			'duration' => '20–30 minutos',
			'when'     => 'El día del cuarto menguante o en los días siguientes, antes de la luna nueva.',
			'intro'    => array(
				'Después de la luna llena, la luz de la luna va disminuyendo. Es la parte del ciclo pensada para recoger, limpiar y descansar antes de volver a empezar.',
				'Este ritual es muy práctico: ordenas un espacio pequeño de tu casa y también un poco tu cabeza.',
			),
			'materials' => array( 'Una bolsa o caja para lo que ya no usas', 'Un trapo y algo para limpiar', 'Papel y bolígrafo', 'Opcional: una infusión y tu ropa más cómoda' ),
			'steps'    => array(
				array( 'Elige un solo rincón', 'Un cajón, la mesilla de noche, el bolso, el escritorio. Solo uno: el objetivo es terminarlo.' ),
				array( 'Vacía y limpia', 'Sácalo todo, limpia la superficie y vuelve a poner solo lo que usas o te gusta. Lo demás, a la bolsa para donar, reciclar o tirar.' ),
				array( 'Vacía la cabeza', 'Escribe todos los pendientes que te rondan, sin orden. Luego marca tres que de verdad importan esta semana y tacha lo que puedes dejar ir.' ),
				array( 'Cierra un pendiente', 'Haz ahora uno de esos pendientes que se resuelven en menos de cinco minutos.' ),
				array( 'Descansa', 'Prepárate una infusión, ponte cómoda o cómodo y date quince minutos sin pantalla. Descansar también es parte del ciclo.' ),
			),
			'prompts'  => array( '¿Qué puedo dejar de hacer este mes?', '¿Qué espacio de mi casa me pide orden?', '¿Cómo descanso de verdad?' ),
			'tips'     => array( 'Mejor un cajón terminado que una habitación a medias.', 'Lleva la bolsa de donaciones al coche o a la entrada hoy mismo, para que salga de casa.' ),
		),
		'intencion'        => array(
			'promo_key' => 'habitos', // small daily steps for the intention
			'phase'    => null,
			'name'     => 'Ritual de intención',
			'title'    => 'Ritual de intención de 5 minutos (para cualquier día)',
			'seo'      => 'Ritual de intención diaria de 5 minutos: cómo hacerlo',
			'desc'     => 'Un ritual de intención de cinco minutos para empezar el día con calma, en cualquier fase de la luna. Pasos sencillos, sin materiales especiales.',
			'short'    => 'Cinco minutos por la mañana para decidir cómo quieres vivir el día.',
			'theme'    => 'Cada día',
			'duration' => '5 minutos',
			'when'     => 'Cualquier día, mejor por la mañana antes de mirar el móvil.',
			'intro'    => array(
				'No necesitas esperar a una fase concreta de la luna. Una intención diaria es un pequeño ritual que te ayuda a empezar el día con más calma y a recordarte lo que te importa.',
			),
			'materials' => array( 'Una taza de algo caliente (agua, té, café)', 'Opcional: un pósit o tu cuaderno' ),
			'steps'    => array(
				array( 'Sostén la taza', 'Antes de mirar el móvil, sostén la taza con las dos manos y nota su calor.' ),
				array( 'Respira tres veces', 'Inhala por la nariz contando cuatro y suelta el aire contando seis, tres veces.' ),
				array( 'Pregúntate', '«¿Cómo quiero sentirme hoy?». Elige una palabra: calma, valentía, paciencia, alegría…' ),
				array( 'Concreta', 'Piensa en un momento del día en que vas a necesitar esa palabra.' ),
				array( 'Anótala', 'Escribe la palabra en un pósit y déjalo donde lo veas, o repítela antes de salir de casa.' ),
			),
			'prompts'  => array( '¿Cómo quiero sentirme hoy?', '¿Qué es lo único que de verdad importa hoy?' ),
			'tips'     => array( 'Combínalo con tu carta del día: saca una carta y elige la palabra a partir de lo que te sugiere.' ),
		),
		'solsticio-de-invierno' => array(
			'phase'    => null,
			'group'    => 'ano',
			'icon'     => '☀',
			'promo'    => 'anonuevo',
			'datebox'  => 'luna_rit_dates_solsticio',
			'name'     => 'Solsticio y Espíritu de la Navidad',
			'title'    => 'Ritual del 21 de diciembre: solsticio de invierno y Espíritu de la Navidad',
			'seo'      => 'Ritual del 21 de diciembre: solsticio de invierno y Espíritu de la Navidad',
			'desc'     => 'Ritual sencillo para la noche del 21 de diciembre: solsticio de invierno y Espíritu de la Navidad. Hora exacta del solsticio, carta de agradecimiento y deseos, pasos y versión para el hemisferio sur.',
			'short'    => 'La noche más larga del año: agradecer lo vivido, ordenar la casa y escribir tus deseos.',
			'theme'    => 'Cerrar el año',
			'duration' => '30–40 minutos',
			'when'     => 'La noche del 21 de diciembre (o la del 22, según el año y tu país). No hace falta hacerlo a la hora exacta del solsticio.',
			'intro'    => array(
				'El solsticio de invierno es el día con menos horas de luz del año en el hemisferio norte. A partir de esa noche, los días empiezan a alargarse poco a poco. Por eso, desde hace miles de años, muchas culturas lo celebran como el regreso de la luz.',
				'En muchos países de Latinoamérica esa misma noche se celebra el «Espíritu de la Navidad»: se limpia la casa, se enciende una vela y se escribe una carta para agradecer el año y pedir deseos para el siguiente. Este ritual junta las dos ideas en algo sencillo que puedes hacer en casa.',
			),
			'materials' => array( 'Papel bonito y un bolígrafo', 'Una vela blanca o dorada', 'Un sobre', 'Opcional: una rama de pino, canela en rama o una naranja con clavos de olor para perfumar la casa' ),
			'steps'    => array(
				array( 'Ordena un rincón', 'Durante el día, ordena y limpia aunque sea un rincón de la casa: la entrada, tu mesa o la mesita de noche. Abre las ventanas un rato para que entre aire nuevo.' ),
				array( 'Apaga las luces', 'Por la noche, apaga las luces y quédate un minuto a oscuras. Es la noche más larga del año: nota el silencio y la calma.' ),
				array( 'Enciende la luz', 'Enciende la vela despacio. Si quieres, di en voz alta: «Doy la bienvenida a la luz que vuelve».' ),
				array( 'Escribe lo que agradeces', 'En la primera parte de la carta, escribe al menos diez cosas del año que agradeces: personas, momentos, aprendizajes, también los difíciles.' ),
				array( 'Escribe tus deseos', 'En la segunda parte, escribe tres deseos para el año que viene. Que sean para ti y en positivo. Si quieres, añade uno para alguien que quieres.' ),
				array( 'Guarda la carta', 'Dobla la carta, métela en el sobre y escribe la fecha. Guárdala en un lugar especial y ábrela el próximo 21 de diciembre para ver cómo ha ido el año.' ),
				array( 'Comparte la luz', 'Antes de apagar la vela, envía un mensaje bonito a alguien a quien hace tiempo que no le dices lo que significa para ti.' ),
			),
			'prompts'  => array( '¿Qué me ha enseñado este año?', '¿Qué momento del año quiero recordar siempre?', '¿Qué luz quiero llevar al año que empieza?' ),
			'sections' => array(
				array(
					'Las tradiciones de esta noche',
					array(
						array( 'Yule y el regreso del sol', 'En el norte de Europa, el solsticio de invierno se celebraba con fuego, ramas verdes y comida compartida para recibir el regreso del sol. Muchas costumbres de Navidad, como el árbol o las coronas de ramas, vienen de ahí.' ),
						array( 'El Espíritu de la Navidad', 'Es una tradición popular moderna, muy extendida en Venezuela, Colombia, México y otros países. Se limpia la casa, se pone la mesa con fruta, se enciende una vela y se escribe una carta con agradecimientos y deseos. No tiene un origen antiguo único, pero millones de personas la celebran cada año.' ),
						array( 'En el hemisferio sur', 'En Argentina, Chile, Uruguay o Perú, el 21 de diciembre es el solsticio de verano: el día más largo del año. Puedes hacer este mismo ritual al aire libre, al atardecer, agradeciendo la luz en su punto más alto. Tu solsticio de invierno llega el 20 o 21 de junio.' ),
					),
				),
			),
			'tips'     => array( 'Si vives con más personas, haced la carta juntos y leed en voz alta solo lo que cada uno quiera compartir.', 'Para los deseos, piensa en cómo quieres sentirte el año que viene, no solo en lo que quieres tener.', 'Si no puedes el 21, hazlo cualquier noche entre el 21 y el 24 de diciembre.' ),
			'faq'      => array(
				array( '¿A qué hora es el solsticio de invierno?', 'El momento exacto cambia cada año. Arriba tienes la hora del próximo solsticio, calculada para tu zona horaria. No hace falta hacer el ritual a esa hora: cualquier momento de esa noche está bien.' ),
				array( '¿El Espíritu de la Navidad es el 21 o el 22 de diciembre?', 'Se celebra la noche del solsticio. Según el año y tu país, el solsticio cae el 21 o el 22 de diciembre. Lo más habitual es celebrarlo el 21 por la noche.' ),
				array( '¿Tengo que quemar la carta?', 'No. En algunas versiones se quema, pero te proponemos guardarla para leerla dentro de un año. Si prefieres soltarla, rómpela en trozos pequeños o entiérrala en una maceta.' ),
			),
		),
		'ano-nuevo'            => array(
			'phase'    => null,
			'group'    => 'ano',
			'icon'     => '✧',
			'promo'    => 'anonuevo',
			'datebox'  => 'luna_rit_dates_anonuevo',
			'name'     => 'Año Nuevo',
			'title'    => 'Rituales de Año Nuevo: cerrar el año y empezar con intención',
			'seo'      => 'Rituales de Año Nuevo: qué hacer el 31 de diciembre paso a paso',
			'desc'     => 'Rituales de Año Nuevo sencillos para el 31 de diciembre: cerrar el año, soltar lo que pesa y elegir 12 intenciones con las 12 uvas. Tradiciones de España y Latinoamérica explicadas.',
			'short'    => 'Cerrar el año con gratitud, soltar lo que pesa y elegir doce intenciones, una por uva.',
			'theme'    => 'Empezar el año',
			'duration' => '30 minutos (más las uvas)',
			'when'     => 'La tarde o la noche del 31 de diciembre, antes de la cena. Las 12 intenciones, con las campanadas.',
			'intro'    => array(
				'El cambio de año es el ritual más compartido del mundo: millones de personas a la vez cuentan los segundos, comen uvas, se abrazan y piden deseos. Es un momento perfecto para cerrar una etapa con conciencia.',
				'Este ritual tiene tres partes: mirar atrás con gratitud, soltar lo que no quieres llevarte y elegir doce intenciones para el año nuevo. Al final te contamos las tradiciones más conocidas de España y Latinoamérica.',
			),
			'materials' => array( 'Dos hojas de papel y un bolígrafo', 'Una vela', '12 uvas (o 12 trozos de cualquier fruta)', 'Un vaso de agua' ),
			'steps'    => array(
				array( 'Repasa tu año mes a mes', 'En la primera hoja, escribe los doce meses del año y, al lado de cada uno, un recuerdo: algo bonito, algo que aprendiste o algo que superaste. Te sorprenderá todo lo que ha pasado.' ),
				array( 'Agradece', 'Lee la lista y subraya los tres momentos por los que más gratitud sientes. Di «gracias» en voz alta por cada uno.' ),
				array( 'Escribe lo que sueltas', 'En la otra hoja, escribe lo que no quieres llevarte al año nuevo: un hábito, una preocupación, una forma de hablarte. Escribe solo sobre ti, no sobre otras personas.' ),
				array( 'Suéltalo', 'Rompe esa hoja en trozos muy pequeños y tíralos a la basura, o al reciclaje. Lava tus manos con agua fría como gesto de cierre.' ),
				array( 'Prepara tus 12 intenciones', 'Escribe doce intenciones cortas para el año nuevo, una por mes o una por área de tu vida: salud, casa, amor, trabajo, descanso, amistad… Que sean en positivo y en presente.' ),
				array( 'Con las campanadas', 'Ten las uvas preparadas. Con cada campanada o cada segundo de la cuenta atrás, come una uva y piensa en una de tus intenciones. Si no te da tiempo, no pasa nada: lo importante es la intención, no la velocidad.' ),
				array( 'El primer gesto del año', 'Después de los abrazos, bebe un vaso de agua despacio y elige cuál será lo primero que harás el 1 de enero para empezar a cumplir una de tus intenciones.' ),
			),
			'prompts'  => array( '¿Qué ha sido lo mejor de este año?', '¿Qué aprendí de lo que fue difícil?', '¿Quién quiero ser al final del año que empieza?', '¿Qué quiero hacer más y qué quiero hacer menos?' ),
			'sections' => array(
				array(
					'Tradiciones de Año Nuevo en España y Latinoamérica',
					array(
						array( 'Las 12 uvas', 'Nacieron en España a principios del siglo XX y hoy se comen en casi toda Latinoamérica: una uva por cada campanada de medianoche, un deseo por cada mes del año.' ),
						array( 'Las lentejas', 'En México, Argentina, Chile e Italia se comen o se regalan lentejas en Nochevieja como símbolo de abundancia, porque se parecen a pequeñas monedas. Es un plato rico y nutritivo para empezar el año.' ),
						array( 'La maleta', 'En Colombia, Venezuela y otros países hay quien da una vuelta a la manzana con una maleta a medianoche para pedir viajes en el año nuevo.' ),
						array( 'Ropa de color', 'Amarillo para la alegría y la abundancia en buena parte de Latinoamérica, rojo para el amor en España e Italia, blanco para la paz en Brasil. Elige el color de tu intención principal.' ),
						array( 'Barrer hacia fuera', 'Limpiar la casa el 31 y barrer desde dentro hacia la puerta es un gesto de muchos países para «sacar» lo viejo. Es, además, una forma estupenda de empezar el año con la casa en orden.' ),
						array( 'El año viejo', 'En Ecuador, Colombia y otros lugares se hace un muñeco que representa el año que termina y se quema a medianoche. Si quieres algo parecido en casa, escribe el año en un papel y rómpelo: el fuego, mejor dejarlo a los profesionales.' ),
					),
				),
			),
			'safety'   => 'nunca dejes una vela encendida sin vigilancia, y si haces algo con fuego, que sea en un recipiente de metal, lejos de cortinas, y con agua a mano. Las uvas, mejor sin pepitas y cortadas por la mitad para niños pequeños.',
			'tips'     => array( 'Si pasas la Nochevieja con mucha gente, haz las dos primeras partes por la tarde, en calma, y deja solo las uvas para la medianoche.', 'Guarda tus 12 intenciones en la cartera o en el móvil. Cada día 1 del mes, lee la que toca.', 'Si este año ha sido muy difícil, no hace falta forzar la gratitud. A veces basta con agradecer haber llegado hasta aquí.' ),
			'faq'      => array(
				array( '¿Qué ritual de Año Nuevo es mejor?', 'El que tenga sentido para ti. Las tradiciones son formas de celebrar el cambio de etapa; lo importante es detenerte a mirar el año que termina y elegir conscientemente cómo quieres empezar el siguiente.' ),
				array( '¿Los rituales de Año Nuevo funcionan?', 'No prometemos resultados mágicos. Lo que sí sabemos es que escribir lo que quieres y elegir un primer paso concreto te ayuda a recordarlo y a actuar. Ese es el poder real del ritual.' ),
				array( '¿Puedo hacer el ritual otro día?', 'Sí. Puedes hacerlo cualquier día entre el 21 de diciembre y el 6 de enero, o en tu cumpleaños, que también es tu año nuevo personal.' ),
			),
		),
		'ritual-de-la-canela'  => array(
			'phase'    => null,
			'group'    => 'ano',
			'icon'     => '❋',
			'promo'    => 'anonuevo',
			'datebox'  => 'luna_rit_dates_canela',
			'promo_key' => 'dia1',
			'name'     => 'Ritual de la canela',
			'title'    => 'Ritual de la canela del día 1: abrir el mes con intención',
			'seo'      => 'Ritual de la canela el día 1: cómo hacerlo y fechas de 2027',
			'desc'     => 'Cómo hacer el ritual de soplar canela el primer día de cada mes, paso a paso, con la frase, los cuidados y todas las fechas. Una forma bonita de empezar el mes con intención.',
			'short'    => 'Soplar canela en la puerta el día 1 para empezar el mes con una intención clara.',
			'theme'    => 'Cada mes',
			'duration' => '5 minutos',
			'when'     => 'El primer día de cada mes, por la mañana. Si se te olvida, hazlo cuando te acuerdes, ese mismo día.',
			'intro'    => array(
				'El ritual de la canela se ha hecho muy popular en los últimos años: el día 1 de cada mes, se sopla un poco de canela en polvo desde la puerta de casa hacia dentro. La tradición dice que así «entra» la prosperidad en el hogar.',
				'Nosotros lo vemos como un gesto sencillo y con un olor precioso para abrir cada mes con una intención clara: qué quieres que entre en tu casa y en tu vida estos treinta días. La abundancia no viene de la canela, pero sí de tener claro hacia dónde vas.',
			),
			'materials' => array( 'Una cucharadita de canela en polvo', 'La puerta de tu casa (o la ventana, si vives en un piso con escalera compartida)', 'Opcional: una rama de canela' ),
			'steps'    => array(
				array( 'Elige tu intención del mes', 'Antes de empezar, piensa qué quieres que entre en tu vida este mes: calma, trabajo, ideas nuevas, buenas noticias, tiempo para ti. Una sola cosa.' ),
				array( 'Pon la canela en tu mano', 'Pon una pizca de canela en la palma de tu mano derecha. No hace falta mucha: una cucharadita es suficiente.' ),
				array( 'Colócate en la puerta', 'Abre la puerta de casa y quédate en el umbral, mirando hacia dentro.' ),
				array( 'Di tu intención', 'Di en voz alta o en silencio una frase sencilla, por ejemplo: «Cuando esta canela sople, la abundancia entrará. Este mes doy la bienvenida a…» y completa con tu intención.' ),
				array( 'Sopla', 'Sopla la canela suavemente hacia el interior de tu casa.' ),
				array( 'Déjala reposar', 'Deja la canela en el suelo hasta el final del día, o hasta el día siguiente, y después bárrela o pasa la aspiradora. Mientras, cierra la puerta y empieza tu mes.' ),
			),
			'prompts'  => array( '¿Qué quiero que entre en mi vida este mes?', '¿Qué puedo hacer yo esta semana para abrirle la puerta?', '¿Qué cosas buenas entraron el mes pasado?' ),
			'safety'   => 'no soples la canela cerca de la cara de nadie ni de tus mascotas: el polvo irrita los ojos y la nariz. Si vives en un edificio, sopla hacia el interior de tu casa, nunca hacia la escalera de tus vecinos. Alternativa sin polvo: deja una rama de canela en un vasito junto a la puerta y cámbiala cada mes.',
			'tips'     => array( 'Apunta tu intención del mes en el calendario, junto al día 1, y repásala el último día del mes.', 'Si compartes casa, podéis hacerlo juntos: cada persona dice su intención antes de soplar.', 'Combínalo con la luna nueva más cercana: el día 1 abre el mes y la luna nueva te ayuda a concretar.' ),
			'faq'      => array(
				array( '¿Funciona el ritual de la canela?', 'No hay pruebas de que la canela atraiga dinero. Lo que sí hace este ritual es que, cada mes, te pares a pensar qué quieres y empieces el mes con esa idea en mente. En Luminanima lo proponemos así: como un gesto de intención, no como magia.' ),
				array( '¿Canela en polvo o en rama?', 'La tradición usa canela en polvo para soplarla. Si tienes mascotas, niños pequeños o alergias, usa una rama de canela en un vasito junto a la puerta: el gesto y la intención son los mismos.' ),
				array( '¿Qué pasa si se me olvida el día 1?', 'Nada. Hazlo cuando te acuerdes. El ritual es una ayuda para ti, no una norma.' ),
				array( '¿Desde fuera o desde dentro de la puerta?', 'Hay versiones de las dos maneras. Lo más común es ponerse en el umbral y soplar hacia dentro, para «invitar» a entrar lo que deseas.' ),
			),
		),
		'limpieza-energetica-de-la-casa' => array(
			'phase'    => null,
			'group'    => 'limpieza',
			'icon'     => '⌂',
			'promo'    => 'anonuevo',
			'promo_key' => 'hogar',
			'datebox'  => 'luna_rit_dates_limpieza',
			'name'     => 'Limpieza energética de la casa',
			'title'    => 'Limpieza energética de la casa: ritual sencillo paso a paso',
			'seo'      => 'Limpieza energética de la casa: cómo hacerla paso a paso (sin complicaciones)',
			'desc'     => 'Cómo hacer una limpieza energética de la casa de forma sencilla y segura: ventilar, ordenar, limpiar con intención, sal, plantas y sonido. Pasos, materiales y consejos para cada estancia.',
			'short'    => 'Ventilar, ordenar y limpiar con intención para que tu casa vuelva a sentirse ligera.',
			'theme'    => 'Tu hogar',
			'duration' => '1–2 horas (o por partes)',
			'when'     => 'Cuando tu casa se sienta pesada, después de una mala racha, antes de empezar el año o al mudarte. En la fase menguante de la luna es un momento clásico para soltar.',
			'intro'    => array(
				'¿Alguna vez has entrado en casa y la has sentido pesada, cargada o desordenada aunque estuviera limpia? Una limpieza energética es una forma de cuidar tu hogar con intención: abrir, airear, soltar lo que sobra y llenarlo de algo bonito.',
				'Te proponemos una versión sencilla y segura, con cosas que ya tienes en casa. Lo más poderoso no es ningún objeto especial: es la combinación de aire fresco, orden, limpieza y la intención con la que lo haces.',
			),
			'materials' => array( 'Bolsas para tirar, reciclar y regalar', 'Un cubo con agua tibia, un paño y un poco de vinagre o limón', 'Un cuenco pequeño con sal gruesa', 'Música que te guste o una campanita', 'Opcional: una planta, flores o una rama de romero o eucalipto' ),
			'steps'    => array(
				array( 'Pon tu intención', 'Antes de empezar, quédate un momento en la entrada y di qué quieres para tu casa: «Que mi casa sea un lugar de calma, alegría y descanso».' ),
				array( 'Abre todas las ventanas', 'Deja que corra el aire al menos quince minutos. Abre también armarios y cajones si puedes.' ),
				array( 'Suelta lo que sobra', 'Recorre la casa con las bolsas: tira lo roto, recicla lo que no sirve y aparta para regalar lo que ya no usas. No hace falta hacerlo todo hoy: elige una habitación.' ),
				array( 'Limpia de dentro hacia fuera', 'Con el agua tibia y el limón o vinagre, limpia superficies, pomos y la puerta de entrada. Barre o aspira desde el fondo de la casa hacia la puerta.' ),
				array( 'Sonido', 'Pasa por cada habitación dando palmadas en las esquinas, tocando una campanita o con tu música favorita a buen volumen. Es una forma alegre de «mover» el ambiente.' ),
				array( 'Sal en las esquinas', 'Pon el cuenco de sal gruesa en la habitación que sientas más cargada y déjalo una noche. Al día siguiente, tira la sal al fregadero con agua.' ),
				array( 'Llena el espacio', 'Termina con algo vivo y bonito: una planta, flores, una rama de romero en la entrada o una vela encendida mientras cenas. Da las gracias a tu casa.' ),
			),
			'prompts'  => array( '¿Qué habitación me pide más atención?', '¿Qué objeto guardo por obligación y no por cariño?', '¿Cómo quiero sentirme al entrar en casa?' ),
			'sections' => array(
				array(
					'Habitación por habitación',
					array(
						array( 'La entrada', 'Es lo primero que ves al llegar. Despeja zapatos, llaves y papeles, limpia el felpudo y pon algo que te dé la bienvenida.' ),
						array( 'El dormitorio', 'Sábanas limpias, nada debajo de la cama y el móvil lejos de la almohada. Es el lugar donde más descansas: que respire.' ),
						array( 'La cocina', 'Vacía la nevera de lo caducado y limpia los fogones. Una cocina ordenada invita a cuidarte mejor.' ),
						array( 'El salón', 'Retira lo que se ha ido acumulando en mesas y sofás. Abre las cortinas y deja que entre la luz.' ),
						array( 'Tu rincón de trabajo', 'Archiva papeles, vacía la papelera y limpia la pantalla. La claridad del espacio ayuda a la claridad de ideas.' ),
						array( 'El móvil', 'También es un espacio que habitas cada día. Borra capturas viejas y apps que no usas, y silencia grupos que te quitan energía.' ),
					),
				),
			),
			'safety'   => 'si usas incienso, salvia o velas, hazlo con las ventanas abiertas, lejos de cortinas y sin dejarlos encendidos sin vigilancia. El humo puede molestar a mascotas, bebés y personas con asma: en ese caso, usa solo aire, sonido y limpieza. No mezcles vinagre o limón con lejía.',
			'tips'     => array( 'Si no tienes tiempo, haz una versión de diez minutos: abre las ventanas, ordena la entrada y pon música.', 'Repite la limpieza cada cambio de estación, o cada mes en el cuarto menguante.', 'Si compartes casa, proponlo como plan juntos: cada persona elige una habitación.' ),
			'faq'      => array(
				array( '¿Cómo saber si mi casa necesita una limpieza energética?', 'Si te cuesta descansar en casa, si notas que evitas alguna habitación, si ha habido discusiones, enfermedad o una mala racha, o simplemente si la sientes pesada, es buen momento.' ),
				array( '¿Hace falta usar salvia o incienso?', 'No. Son tradiciones de algunas culturas, pero el aire fresco, el orden y la limpieza son lo esencial. Si las usas, hazlo con ventilación y cuidado.' ),
				array( '¿Qué hago con la sal después?', 'Tírala al fregadero con agua abundante o a la basura. No la uses para cocinar.' ),
				array( '¿Cada cuánto hacerla?', 'Una limpieza a fondo al cambiar de estación o de año, y una versión corta cada mes es más que suficiente.' ),
			),
		),
		'bano-de-sal' => array(
			'phase'    => null,
			'group'    => 'limpieza',
			'icon'     => '◈',
			'promo'    => 'anonuevo',
			'promo_key' => 'personal',
			'datebox'  => 'luna_rit_dates_bano',
			'name'     => 'Baño de sal',
			'title'    => 'Baño de sal: limpieza energética paso a paso',
			'seo'      => 'Baño de sal para limpieza energética: para qué sirve y cómo hacerlo',
			'desc'     => 'Cómo hacer un baño de sal de limpieza energética en bañera, en la ducha o solo para los pies: materiales, pasos, cuándo hacerlo y precauciones importantes.',
			'short'    => 'El ritual clásico para soltar el cansancio y las malas rachas, en bañera, ducha o baño de pies.',
			'theme'    => 'Tu cuerpo',
			'duration' => '20 minutos',
			'when'     => 'Después de un día pesado, de una discusión o de estar con mucha gente. Tradicionalmente, en luna llena o en la fase menguante, las fases de soltar.',
			'intro'    => array(
				'La sal se usa desde hace siglos en muchas culturas para limpiar y proteger: en el Mediterráneo se echaba en el umbral, en Latinoamérica se usa en baños y limpias. El baño de sal es la forma más sencilla de hacer una limpieza energética personal.',
				'Es, sobre todo, un ritual de autocuidado: un rato de agua caliente, silencio e intención para soltar lo que llevas encima. Aquí tienes la versión clásica y dos alternativas si no tienes bañera.',
			),
			'materials' => array( 'Un puñado de sal gruesa o sal de Epsom (unos 200 g para la bañera)', 'Opcional: el zumo de un limón o unas ramas de romero', 'Una vela segura o luz suave', 'Una toalla y ropa limpias' ),
			'steps'    => array(
				array( 'Prepara el baño', 'Limpia la bañera, baja la luz y deja el móvil fuera. Llena con agua agradable, no ardiendo (36–38 °C).' ),
				array( 'Disuelve la sal', 'Echa la sal con el grifo abierto y remueve con la mano hasta que se disuelva. Añade el limón o el romero si quieres.' ),
				array( 'Di tu intención', 'Antes de entrar, di en voz baja qué quieres soltar: «Suelto el cansancio de esta semana. Recibo calma».' ),
				array( 'Suelta', 'Entra despacio y moja nuca y hombros con las manos. Con cada exhalación, imagina que lo que te pesa se disuelve en el agua como la sal.' ),
				array( 'Quédate', 'Diez o quince minutos, respirando despacio. Si te mareas o te agobias, sal antes.' ),
				array( 'Vacía y aclara', 'Quita el tapón antes de salir y mira cómo se va el agua. Después, aclárate con agua limpia en la ducha, bebe un vaso de agua y abrígate.' ),
			),
			'prompts'  => array( '¿Qué quiero soltar hoy?', '¿Cómo me siento antes y después del baño?', '¿Qué gesto de cuidado me regalo esta semana?' ),
			'sections' => array(
				array(
					'Si no tienes bañera',
					array(
						array( 'En la ducha', 'Mezcla una cucharada de sal fina con un poco de gel o aceite y frótala suavemente por brazos, piernas y espalda, sin tocar la cara ni heridas. Aclara de arriba abajo imaginando que el agua se lo lleva todo.' ),
						array( 'Baño de pies', 'Un barreño con agua templada y dos cucharadas de sal gruesa. Quince minutos sentada o sentado, respirando hacia los pies. Ideal en el sofá al final del día.' ),
						array( 'Agua de sal en las manos', 'Un cuenco con agua y una pizca de sal: lávate las manos y las muñecas despacio, sécalas y sacúdelas. Para cuando no tienes tiempo.' ),
					),
				),
			),
			'safety'   => 'no lo hagas si tienes heridas abiertas, eccema en brote o piel muy irritada. Si estás embarazada, tienes la tensión alta, problemas de corazón o de riñón, consulta antes con tu médico. Agua templada, máximo 20 minutos y levántate despacio. No añadas vinagre ni aceites esenciales sin diluir. Las velas, siempre vigiladas y lejos de toallas.',
			'tips'     => array( 'La sal de Epsom (sulfato de magnesio) es la más agradable para la piel; la sal gruesa de cocina también vale.', 'Después del baño, evita pantallas y planes exigentes durante una hora.', 'Combínalo con la limpieza de la casa: primero la casa, después tú.' ),
			'faq'      => array(
				array( '¿Para qué sirve un baño de sal?', 'Tradicionalmente, para limpiar el cansancio y la «mala energía» después de días difíciles. A nivel práctico, es un momento de calma y agua caliente que ayuda a relajarte. No cura enfermedades ni sustituye ayuda médica.' ),
				array( '¿Qué sal se usa?', 'Sal gruesa de cocina, sal marina o sal de Epsom. Evita sales con colorantes o perfumes fuertes si tienes la piel sensible.' ),
				array( '¿Cada cuánto puedo hacerlo?', 'Una vez por semana como mucho es suficiente. Muchas personas lo hacen en cada luna llena.' ),
				array( '¿Se puede hacer con ruda?', 'No lo recomendamos: la ruda irrita la piel y puede causar quemaduras con el sol, y está contraindicada en el embarazo. El romero, la lavanda o la manzanilla son alternativas más suaves.' ),
			),
		),
		'rueda-del-ano' => array(
			'phase'     => null,
			'group'     => 'naturaleza',
			'icon'      => '✺',
			'promo'     => 'anonuevo',
			'promo_key' => 'rueda',
			'datebox'   => 'luna_rit_dates_rueda',
			'name'      => 'La Rueda del Año',
			'title'     => 'La Rueda del Año: las 8 celebraciones de la naturaleza',
			'seo'       => 'La Rueda del Año: fechas 2027, significado y cómo celebrarla (también en el hemisferio sur)',
			'desc'      => 'Qué es la Rueda del Año, las fechas de sus 8 celebraciones (Imbolc, Ostara, Beltane, Litha, Lughnasadh, Mabon, Samhain y Yule) en ambos hemisferios y un gesto sencillo para cada una.',
			'short'     => 'Ocho fiestas de las estaciones, con sus fechas en el norte y en el sur, y un gesto sencillo para cada una.',
			'theme'     => 'Las estaciones',
			'duration'  => 'Todo el año',
			'when'      => 'Ocho veces al año: en los solsticios, los equinoccios y los cuatro días que quedan a medio camino entre ellos.',
			'intro'     => array(
				'La Rueda del Año es una forma de vivir el calendario al ritmo de la naturaleza. Reúne ocho celebraciones: los dos solsticios, los dos equinoccios y cuatro fiestas de origen celta y europeo que caen a mitad de camino entre ellos.',
				'No hace falta pertenecer a ninguna tradición para disfrutarla. Puedes tomarla como una invitación a parar cada seis semanas, mirar por la ventana y preguntarte qué está naciendo, creciendo o terminando en tu vida, igual que en el campo.',
			),
			'materials' => array( 'Un calendario o tu agenda', 'Un cuaderno para anotar cada celebración', 'Elementos de la estación: hojas, flores, frutas, ramas, piedras', 'Una vela segura o una lámpara cálida' ),
			'steps'     => array(
				array( 'Apunta las ocho fechas', 'Escríbelas en tu agenda para todo el año, en tu hemisferio (las tienes más abajo).' ),
				array( 'Sal a mirar', 'En cada fecha, da un paseo y fíjate en la luz, los árboles, la temperatura y los olores. Anota tres cosas que veas.' ),
				array( 'Haz un pequeño altar de estación', 'Una bandeja o un rincón con lo que traigas del paseo. Cámbialo en cada celebración.' ),
				array( 'Pregúntate', 'Cada fiesta tiene su pregunta: ¿qué siembro?, ¿qué celebro?, ¿qué recojo?, ¿qué suelto? Escribe tu respuesta.' ),
				array( 'Comparte algo', 'Una comida de temporada con alguien querido es la forma más antigua de celebrar.' ),
			),
			'prompts'   => array( '¿En qué estación de mi vida estoy ahora?', '¿Qué quiero sembrar este año?', '¿Qué cosecha quiero celebrar?' ),
			'sections'  => array(
				array(
					'Las ocho celebraciones (hemisferio norte)',
					array(
						array( 'Imbolc · 1 de febrero', 'La luz vuelve poco a poco. Fiesta de las velas, la limpieza y los primeros brotes. Pregunta: ¿qué quiero despertar?' ),
						array( 'Ostara · equinoccio de marzo', 'Día y noche iguales. Semillas, huevos y flores. Pregunta: ¿qué siembro?' ),
						array( 'Beltane · 1 de mayo', 'La primavera en su esplendor. Flores, fuego al aire libre y alegría. Es la noche de las hadas en el folclore.' ),
						array( 'Litha · solsticio de junio', 'El día más largo. En España coincide con la noche de San Juan: hierbas, agua y deseos.' ),
						array( 'Lughnasadh · 1 de agosto', 'La primera cosecha, el pan y el trigo. Pregunta: ¿qué estoy recogiendo de lo que sembré?' ),
						array( 'Mabon · equinoccio de septiembre', 'Otra vez el equilibrio. Gratitud por la cosecha y preparación para el otoño.' ),
						array( 'Samhain · 31 de octubre', 'El fin del año celta. Recordar a quienes ya no están y soltar lo que ha terminado.' ),
						array( 'Yule · solsticio de diciembre', 'La noche más larga y el regreso de la luz. Velas, ramas verdes y descanso.' ),
					),
				),
				array(
					'Si vives en el hemisferio sur',
					array(
						array( 'Las estaciones van al revés', 'En Argentina, Chile, Uruguay o Australia la rueda se desplaza seis meses: Samhain se celebra el 1 de mayo y Beltane el 31 de octubre.' ),
						array( 'Yule en junio', 'El solsticio de junio es la noche más larga del año en el sur: es tu Yule. Litha llega en diciembre, con el verano.' ),
						array( 'Sigue a tu cielo', 'Lo importante no es la fecha de un libro, sino lo que ves por la ventana. Celebra lo que tu tierra está viviendo.' ),
					),
				),
			),
			'safety'    => 'las velas, siempre vigiladas y lejos de cortinas; las hogueras, solo al aire libre, en lugares permitidos y con agua cerca. Si recoges plantas en el campo, toma poco, nunca especies protegidas, y no comas nada que no conozcas con total seguridad.',
			'tips'      => array( 'Empieza solo con los solsticios y los equinoccios: son cuatro y caen solos en el calendario.', 'Haz una foto del mismo árbol en cada celebración: al final del año tendrás tu propia rueda.', 'Con niños, el altar de estación es un juego precioso para aprender las estaciones.' ),
			'faq'       => array(
				array( '¿La Rueda del Año es una religión?', 'Es un calendario de fiestas de las estaciones que hoy celebran personas de muchas creencias, también sin ninguna. Las fiestas tienen raíces en tradiciones celtas, germánicas y populares europeas; la rueda tal como se conoce hoy se popularizó en el siglo XX.' ),
				array( '¿Cuáles son las fechas de 2027?', 'Imbolc el 1 de febrero, Ostara el 20 de marzo, Beltane el 1 de mayo, Litha el 21 de junio, Lughnasadh el 1 de agosto, Mabon el 23 de septiembre, Samhain el 31 de octubre y Yule el 22 de diciembre (en España). En el hemisferio sur, desplaza seis meses.' ),
				array( '¿Tengo que celebrar las ocho?', 'No. Elige las que te inspiren. Muchas personas empiezan por los solsticios y equinoccios.' ),
			),
		),
		'beltane' => array(
			'phase'     => null,
			'group'     => 'naturaleza',
			'icon'      => '❀',
			'promo'     => 'anonuevo',
			'promo_key' => 'hadas',
			'datebox'   => 'luna_rit_dates_beltane',
			'name'      => 'Beltane',
			'title'     => 'Beltane: ritual de flores para el 1 de mayo',
			'seo'       => 'Beltane: qué es, cuándo es y un ritual sencillo de flores para el 1 de mayo',
			'desc'      => 'Qué es Beltane, la fiesta del 1 de mayo, su folclore de flores, fuego y hadas, y un ritual sencillo y seguro para celebrar la primavera en casa o al aire libre.',
			'short'     => 'Flores, alegría y el folclore de las hadas para celebrar la primavera en plenitud.',
			'theme'     => 'La primavera',
			'duration'  => '30–60 minutos',
			'when'      => 'La noche del 30 de abril y el día 1 de mayo (en el hemisferio sur, el 31 de octubre).',
			'intro'     => array(
				'Beltane es la fiesta celta que abre la mitad luminosa del año. En Irlanda y Escocia se encendían hogueras, se adornaban las casas con flores y se celebraba la fertilidad de la tierra. En España su eco está en las mayas y los mayos, y en muchas tradiciones europeas la víspera del 1 de mayo era la noche en que las hadas andaban sueltas.',
				'Este ritual celebra la vida que florece, también la tuya: lo que te da alegría, lo que quieres que crezca y la belleza que tienes alrededor.',
			),
			'materials' => array( 'Flores de temporada (del jardín, del mercado o recogidas con respeto)', 'Una cinta o un cordel', 'Una vela segura o, si estás al aire libre, una pequeña hoguera permitida', 'Papel y bolígrafo', 'Opcional: pan, miel y fruta para compartir' ),
			'steps'     => array(
				array( 'Recoge flores', 'Por la mañana, recoge o compra unas flores. Si estás en el campo, toma pocas y solo de lugares donde abunden.' ),
				array( 'Teje una corona o un ramillete', 'Con la cinta, haz una corona, un ramillete para la puerta o un pequeño jarrón. Mientras lo haces, piensa en lo que te da alegría.' ),
				array( 'Escribe lo que quieres que florezca', 'Tres cosas que quieres ver crecer en los próximos meses: un proyecto, una relación, un hábito, tu creatividad.' ),
				array( 'Enciende la luz', 'Al atardecer, enciende la vela (o la hoguera permitida, al aire libre) y lee en voz alta lo que escribiste.' ),
				array( 'Una ofrenda a la tierra', 'Deja unas flores, un poco de pan o agua en el jardín, en una maceta o al pie de un árbol: en el folclore, era el regalo para las hadas. Hoy, un gracias a la naturaleza.' ),
				array( 'Celebra', 'Comparte pan, miel y fruta, pon música, baila. Beltane es alegría.' ),
			),
			'prompts'   => array( '¿Qué me hace sentir viva o vivo?', '¿Qué quiero ver florecer este verano?', '¿Qué belleza tengo cerca y no miro?' ),
			'sections'  => array(
				array(
					'Tradiciones de Beltane',
					array(
						array( 'Las hogueras', 'En Irlanda se pasaba el ganado entre dos fuegos para protegerlo. Hoy, una vela en la mesa guarda el mismo símbolo de luz.' ),
						array( 'El rocío de mayo', 'Lavarse la cara con el rocío de la mañana del 1 de mayo traía belleza, según la tradición británica. Un paseo descalzo por la hierba húmeda es un gesto precioso.' ),
						array( 'El árbol de mayo', 'En muchos pueblos de Europa, también en España, se planta un mayo: un tronco adornado con cintas alrededor del que se baila.' ),
						array( 'Las hadas', 'La víspera de mayo era una noche de puertas abiertas entre mundos. Se dejaban flores y leche para los seres del bosque: un relato bonito sobre el respeto a la naturaleza.' ),
					),
				),
			),
			'safety'    => 'el fuego, solo al aire libre, en lugares permitidos, sin viento y con agua cerca; en casa, una vela vigilada o una vela LED. No recojas flores protegidas ni en parques naturales. Ofrendas solo biodegradables: flores, pan sin sal o agua, nunca purpurina ni plástico.',
			'tips'      => array( 'Si no tienes jardín, una maceta de flores en la ventana es tu altar de Beltane.', 'Con niños, hacer coronas de flores es la mejor forma de celebrar.', 'Guarda una flor de tu corona entre las páginas de un libro.' ),
			'faq'       => array(
				array( '¿Cuándo es Beltane?', 'En el hemisferio norte, la noche del 30 de abril al 1 de mayo. En el hemisferio sur, del 31 de octubre al 1 de noviembre.' ),
				array( '¿Qué tiene que ver Beltane con las hadas?', 'En el folclore celta y europeo, la víspera de mayo (como la de San Juan) era una noche en la que el mundo de las hadas estaba más cerca. Lo contamos como folclore y como una invitación a cuidar la naturaleza.' ),
				array( '¿Puedo celebrarlo sin fuego?', 'Claro. Flores, agua, música y una comida compartida son suficientes.' ),
			),
		),
		'noche-de-san-juan' => array(
			'phase'     => null,
			'group'     => 'naturaleza',
			'icon'      => '✹',
			'promo'     => 'anonuevo',
			'promo_key' => 'hadas',
			'datebox'   => 'luna_rit_dates_sanjuan',
			'name'      => 'Noche de San Juan',
			'title'     => 'Noche de San Juan: ritual de los deseos, las hierbas y el agua',
			'seo'       => 'Rituales de la noche de San Juan 2027: deseos, hierbas y agua de San Juan, paso a paso',
			'desc'      => 'Los rituales de la noche de San Juan explicados paso a paso: los deseos escritos, el agua de las siete hierbas, el folclore de las xanas y las mouras, y cómo hacerlo con seguridad.',
			'short'     => 'Deseos escritos, el agua de las hierbas y el folclore de las xanas en la noche más mágica del año.',
			'theme'     => 'El verano',
			'duration'  => 'La noche del 23 al 24 de junio',
			'when'      => 'La noche del 23 de junio, víspera de San Juan, muy cerca del solsticio de verano.',
			'intro'     => array(
				'La noche de San Juan es la fiesta más mágica del calendario popular español: hogueras en las playas y las plazas, saltos sobre el fuego, baños de medianoche y ramos de hierbas. Muy cerca del solsticio, celebra la noche más corta y el triunfo de la luz.',
				'En el folclore del norte de España, es la noche en que las xanas asturianas peinan sus cabellos de oro junto a las fuentes y las mouras gallegas aparecen en los castros. Te proponemos un ritual sencillo para vivirla en casa o con tu gente.',
			),
			'materials' => array( 'Siete hierbas o flores (romero, lavanda, hinojo, hierbabuena, rosas, hipérico o las que tengas)', 'Un cuenco grande con agua', 'Papel y bolígrafo', 'Un recipiente metálico y un lugar al aire libre (si vas a quemar los papeles)' ),
			'steps'     => array(
				array( 'Recoge las hierbas', 'Por la tarde, recoge o compra siete hierbas o flores. Si las recoges en el campo, toma poco y de plantas que conozcas bien.' ),
				array( 'Prepara el agua de San Juan', 'Al anochecer, pon las hierbas en el cuenco con agua y déjalo fuera toda la noche, en un balcón o una ventana, «al sereno».' ),
				array( 'Escribe lo que dejas atrás', 'En un papel, escribe lo que quieres soltar de esta primera mitad del año.' ),
				array( 'Escribe tus deseos', 'En otro papel, escribe tus deseos para el verano: tradicionalmente son tres o siete.' ),
				array( 'Suelta', 'Al aire libre y en un lugar permitido, quema el papel de lo que sueltas en el recipiente metálico (o rómpelo y tíralo). Guarda el de los deseos.' ),
				array( 'Al despertar', 'El 24 por la mañana, lávate la cara y las manos con el agua de las hierbas. Después, devuelve las hierbas a la tierra.' ),
			),
			'prompts'   => array( '¿Qué dejo atrás de esta mitad del año?', '¿Qué deseo para el verano?', '¿Qué me da luz?' ),
			'sections'  => array(
				array(
					'Tradiciones de San Juan',
					array(
						array( 'La hoguera', 'Se salta tres veces sobre el fuego para dejar atrás lo malo. Hazlo solo en hogueras organizadas y pequeñas.' ),
						array( 'Las siete olas', 'En la costa, saltar siete olas a medianoche trae buena suerte para todo el año.' ),
						array( 'El ramo de San Juan', 'En Galicia se prepara la cacharela y el agua de San Xoán con flores de siete tipos para lavarse la cara al amanecer.' ),
						array( 'Las xanas y las mouras', 'Hadas del agua del folclore asturiano y gallego. La noche de San Juan se dejan ver junto a las fuentes: el relato invita a cuidar el agua y los lugares antiguos.' ),
					),
				),
			),
			'safety'    => 'nada de fuego dentro de casa. Quema los papeles solo al aire libre, en un recipiente metálico, en un lugar permitido y con agua cerca, o mejor rómpelos y tíralos. El agua de San Juan es solo para la piel: no se bebe. Haz antes una prueba en el brazo si tienes la piel sensible, y no uses ruda, que irrita con el sol. En el mar, cuidado con las olas por la noche.',
			'tips'      => array( 'Si vives en el hemisferio sur, el 24 de junio es pleno invierno: puedes celebrar San Juan como una noche de luz en la oscuridad.', 'Guarda el papel de los deseos y léelo en Año Nuevo.', 'Pon unas flores en una fuente o un río solo si son flores sueltas y biodegradables.' ),
			'faq'       => array(
				array( '¿Cuándo es la noche de San Juan?', 'La noche del 23 al 24 de junio. Coincide casi con el solsticio de verano del hemisferio norte.' ),
				array( '¿Qué hierbas se usan?', 'Depende de la región: romero, hinojo, hierba de San Juan (hipérico), saúco, rosas, malva, lavanda o hierbabuena. Usa siete que tengas a mano.' ),
				array( '¿Es obligatorio quemar los deseos?', 'No. Puedes guardarlos, enterrarlos en una maceta o romperlos. Lo importante es escribirlos.' ),
			),
		),
		'altar-de-hadas' => array(
			'phase'     => null,
			'group'     => 'naturaleza',
			'icon'      => '✿',
			'promo'     => 'anonuevo',
			'promo_key' => 'hadas',
			'datebox'   => 'luna_rit_dates_hadas',
			'name'      => 'Altar de hadas',
			'title'     => 'Cómo hacer un altar o jardín de hadas paso a paso',
			'seo'       => 'Cómo hacer un altar de hadas (o un jardín de hadas) en casa: ideas y pasos',
			'desc'      => 'Ideas para hacer un altar o un pequeño jardín de hadas en una maceta o un rincón de casa: materiales naturales, ofrendas biodegradables, plantas seguras y el folclore de las hadas.',
			'short'     => 'Un rincón de musgo, flores y piedras para jugar con la imaginación y cuidar la naturaleza.',
			'theme'     => 'La imaginación',
			'duration'  => '1–2 horas',
			'when'      => 'En primavera, en Beltane o en la noche de San Juan, o cualquier tarde en que te apetezca crear algo bonito.',
			'intro'     => array(
				'En el folclore europeo, las hadas viven en los bosques, las fuentes y los jardines, y premian a quien cuida la naturaleza. Hacer un altar o un pequeño jardín de hadas es una manualidad preciosa para hacer en familia o a solas, y una forma de llenar de magia un rincón de casa.',
				'No necesitas creer en las hadas: basta con disfrutar de crear algo con las manos, mirar la naturaleza con atención y dejar volar la imaginación.',
			),
			'materials' => array( 'Una maceta ancha, una bandeja o una caja de madera', 'Tierra y musgo (de vivero, no arrancado del bosque)', 'Plantas pequeñas seguras: tomillo, musgo, suculentas, violetas, margaritas', 'Piedras, piñas, ramitas, conchas', 'Opcional: una casita o una puerta en miniatura, una luz LED pequeña' ),
			'steps'     => array(
				array( 'Elige el lugar', 'Un rincón con luz cerca de una ventana, un balcón o un trozo de jardín.' ),
				array( 'Prepara la base', 'Llena la maceta o bandeja con tierra y crea un paisaje: una colina, un camino de piedras, un claro.' ),
				array( 'Planta', 'Coloca las plantas pequeñas y el musgo. Deja un espacio abierto en el centro.' ),
				array( 'Construye', 'Añade la puerta en miniatura, un banco de ramitas, un camino de piedrecitas o un estanque con una tapa de agua.' ),
				array( 'Una ofrenda', 'En el claro, deja una flor, una gota de miel en una concha o un poco de agua. Son los regalos tradicionales de los cuentos.' ),
				array( 'Una intención', 'Escribe en un papelito muy pequeño un deseo bonito para tu casa y escóndelo bajo una piedra.' ),
			),
			'prompts'   => array( '¿Qué rincón de la naturaleza me hace sentir en un cuento?', '¿Qué me pedirían las hadas que cuidara?', '¿Qué historia vive en mi jardín?' ),
			'sections'  => array(
				array(
					'Hadas del folclore',
					array(
						array( 'Xanas (Asturias)', 'Hadas del agua de cabellos largos que viven en fuentes y cuevas.' ),
						array( 'Mouras (Galicia)', 'Guardianas de tesoros en los castros y las piedras antiguas.' ),
						array( 'Lamias (País Vasco)', 'Seres de los ríos que peinan su cabello con peines de oro.' ),
						array( 'Aos sí (Irlanda)', 'El pueblo de las colinas, que vive bajo los túmulos y sale en Beltane y Samhain.' ),
						array( 'Elfos (Escandinavia)', 'Seres de la luz de los bosques nórdicos, que bailan en los prados al amanecer.' ),
						array( 'Duendes y trasgos', 'Los traviesos de la casa en toda la península: esconden cosas y ayudan a quien los trata bien.' ),
					),
				),
			),
			'safety'    => 'evita plantas tóxicas si hay niños o mascotas: dedalera, adelfa, lirio del valle, hiedra y potus. No arranques musgo ni piedras de espacios naturales: compra el musgo en un vivero. Si usas luz, que sea LED y no una vela. Ofrendas solo biodegradables, nunca purpurina, plástico ni comida que atraiga plagas dentro de casa.',
			'tips'      => array( 'Cambia los detalles con cada estación: flores en primavera, conchas en verano, hojas y piñas en otoño, ramas verdes en invierno.', 'Con niños, escribid juntos una carta a las hadas y dejadla en el altar.', 'Un tarro de cristal con musgo y una luz LED es un jardín de hadas en miniatura para la mesilla.' ),
			'faq'       => array(
				array( '¿Qué se pone en un altar de hadas?', 'Elementos naturales (musgo, flores, piedras, piñas, conchas), algo de agua, una ofrenda pequeña y, si quieres, una casita o puerta en miniatura.' ),
				array( '¿Qué ofrendas se dejan a las hadas?', 'En los cuentos, leche, miel, pan, flores y agua limpia. Dentro de casa, mejor flores y agua; fuera, nada que pueda dañar a los animales.' ),
				array( '¿Es algo religioso?', 'No. Las hadas son parte del folclore y de los cuentos de muchos pueblos. Aquí lo tomamos como un juego de imaginación y de cuidado de la naturaleza.' ),
			),
		),
	);
}

/** Traditional names of each month's full moon (of North American folk origin, widely used in Spanish too). */
function luna_full_moon_names() {
	return array( 1 => 'Luna del Lobo', 'Luna de Nieve', 'Luna de Gusano', 'Luna Rosa', 'Luna de las Flores', 'Luna de Fresa', 'Luna del Ciervo', 'Luna del Esturión', 'Luna de la Cosecha', 'Luna del Cazador', 'Luna del Castor', 'Luna Fría' );
}

function luna_rituales_faq() {
	return array(
		array( '¿Qué es un ritual de luna?', 'Es una pequeña rutina que haces en un momento concreto del ciclo de la luna para pararte, reflexionar y elegir cómo quieres seguir. Lo importante no es el ritual en sí, sino el tiempo que te dedicas.' ),
		array( '¿Necesito materiales especiales?', 'No. Con papel, un bolígrafo, una vela y un vaso de agua puedes hacer todos los rituales de esta página. Si quieres añadir piedras, plantas o incienso, perfecto, pero no hace falta.' ),
		array( '¿Qué pasa si no puedo hacerlo justo ese día?', 'Nada. Puedes hacerlo el día anterior o en los dos o tres días siguientes. La luna no se enfada, y tú tampoco deberías.' ),
		array( '¿Los rituales cambian lo que va a pasar?', 'En Luminanima no prometemos resultados mágicos. Los rituales son herramientas para conocerte, ordenar tus ideas y darte un momento de calma. Lo que cambia es cómo miras tu vida.' ),
	);
}

/* ---------- date boxes for the rituals of the year ---------- */

/** A date at local noon in the site's time zone (so it shows the same day in every Spanish-speaking country). */
function luna_rit_noon( $y, $m, $d ) {
	$dt = new DateTime( sprintf( '%04d-%02d-%02d 12:00:00', $y, $m, $d ), wp_timezone() );
	return $dt->getTimestamp();
}

function luna_rit_dates_solsticio() {
	$now = time();
	$y   = (int) wp_date( 'Y' );
	$dec = Luna_Moon::season( $y, 3 );
	if ( $dec < $now - 2 * DAY_IN_SECONDS ) {
		$dec = Luna_Moon::season( $y + 1, 3 );
	}
	$jun = Luna_Moon::season( (int) gmdate( 'Y', $dec ) + 1, 1 );
	return array(
		'kicker' => $dec < $now ? 'El solsticio de diciembre fue' : 'Próximo solsticio de diciembre',
		'main'   => array( $dec, 'datetime' ),
		'rows'   => array( array( 'Solsticio de junio (invierno en el sur)', $jun, 'datetime' ) ),
	);
}

function luna_rit_dates_anonuevo() {
	$now  = time();
	$y    = (int) wp_date( 'Y' );
	$y    = ( (int) wp_date( 'n' ) === 1 && (int) wp_date( 'j' ) <= 6 ) ? $y - 1 : $y;
	$rows = array();
	$jan1 = luna_rit_noon( $y + 1, 1, 1 );
	foreach ( Luna_Moon::upcoming( $jan1 - 12 * HOUR_IN_SECONDS, 8 ) as $p ) {
		if ( 0 === $p['phase'] && ! isset( $nm ) ) {
			$nm     = $p['ts'];
			$rows[] = array( 'Primera luna nueva de ' . ( $y + 1 ), $p['ts'], 'datetime' );
		}
		if ( 2 === $p['phase'] && ! isset( $fm ) ) {
			$fm     = $p['ts'];
			$rows[] = array( 'Primera luna llena (Luna del Lobo)', $p['ts'], 'datetime' );
		}
	}
	return array(
		'kicker' => 'Nochevieja',
		'main'   => array( luna_rit_noon( $y, 12, 31 ), 'weekday' ),
		'rows'   => $rows,
	);
}

function luna_rit_dates_canela() {
	$y    = (int) wp_date( 'Y' );
	$m    = (int) wp_date( 'n' );
	$d    = (int) wp_date( 'j' );
	$rows = array();
	if ( 1 !== $d ) {
		$m++;
	}
	for ( $i = 0; $i < 4; $i++, $m++ ) {
		if ( $m > 12 ) {
			$m = 1;
			$y++;
		}
		$rows[] = array( '', luna_rit_noon( $y, $m, 1 ), 'weekday' );
	}
	$first = array_shift( $rows );
	return array(
		'kicker' => 1 === $d ? 'Hoy es día 1' : 'Próximo día 1',
		'main'   => array( $first[1], 'weekday' ),
		'rows'   => array_map(
			function ( $r ) {
				$r[0] = '';
				return $r;
			},
			$rows
		),
	);
}

/** Next last quarters: the classic moment to clean and let go. */
function luna_rit_dates_bano() {
	$f = array();
	foreach ( Luna_Moon::upcoming( time(), 10 ) as $p ) {
		if ( 2 === $p['phase'] ) {
			$f[] = $p['ts'];
		}
	}
	return array(
		'kicker' => 'Próxima luna llena',
		'main'   => array( $f[0], 'datetime' ),
		'rows'   => isset( $f[1] ) ? array( array( 'La siguiente', $f[1], 'datetime' ) ) : array(),
	);
}

/** The eight festivals of the Wheel of the Year in $year (northern hemisphere), as [name, ts]. */
function luna_rit_sabbats( $year ) {
	return array(
		array( 'Imbolc', luna_rit_noon( $year, 2, 1 ) ),
		array( 'Ostara', Luna_Moon::season( $year, 0 ) ),
		array( 'Beltane', luna_rit_noon( $year, 5, 1 ) ),
		array( 'Litha', Luna_Moon::season( $year, 1 ) ),
		array( 'Lughnasadh', luna_rit_noon( $year, 8, 1 ) ),
		array( 'Mabon', Luna_Moon::season( $year, 2 ) ),
		array( 'Samhain', luna_rit_noon( $year, 10, 31 ) ),
		array( 'Yule', Luna_Moon::season( $year, 3 ) ),
	);
}

function luna_rit_dates_rueda() {
	$now  = time() - DAY_IN_SECONDS;
	$y    = (int) wp_date( 'Y' );
	$next = array();
	foreach ( array_merge( luna_rit_sabbats( $y ), luna_rit_sabbats( $y + 1 ) ) as $s ) {
		if ( $s[1] > $now ) {
			$next[] = $s;
		}
	}
	return array(
		'kicker' => 'Próxima celebración: ' . $next[0][0],
		'main'   => array( $next[0][1], 'weekday' ),
		'rows'   => array( array( $next[1][0], $next[1][1], 'weekday' ), array( $next[2][0], $next[2][1], 'weekday' ) ),
	);
}

/** Next occurrence (noon, site time) of month/day; within a day after it still counts. */
function luna_rit_next_md( $m, $d ) {
	$y  = (int) wp_date( 'Y' );
	$ts = luna_rit_noon( $y, $m, $d );
	return $ts < time() - DAY_IN_SECONDS ? luna_rit_noon( $y + 1, $m, $d ) : $ts;
}

function luna_rit_dates_beltane() {
	$b = luna_rit_next_md( 5, 1 );
	return array(
		'kicker' => 'Próximo Beltane',
		'main'   => array( $b, 'weekday' ),
		'rows'   => array( array( 'Víspera (noche de Walpurgis)', $b - DAY_IN_SECONDS, 'weekday' ), array( 'En el hemisferio sur', luna_rit_next_md( 10, 31 ), 'weekday' ) ),
	);
}

function luna_rit_dates_sanjuan() {
	$j = luna_rit_next_md( 6, 23 );
	return array(
		'kicker' => 'Próxima noche de San Juan',
		'main'   => array( $j, 'weekday' ),
		'rows'   => array( array( 'Solsticio de junio', Luna_Moon::season( (int) gmdate( 'Y', $j ), 1 ), 'datetime' ) ),
	);
}

function luna_rit_dates_hadas() {
	$b = luna_rit_next_md( 5, 1 );
	$j = luna_rit_next_md( 6, 23 );
	return array(
		'kicker' => 'Noches de hadas en el folclore',
		'main'   => array( min( $b, $j ), 'weekday' ),
		'rows'   => array( array( $b < $j ? 'Noche de San Juan' : 'Beltane', max( $b, $j ), 'weekday' ) ),
	);
}

function luna_rit_dates_limpieza() {
	$q = array();
	foreach ( Luna_Moon::upcoming( time(), 10 ) as $p ) {
		if ( 3 === $p['phase'] ) {
			$q[] = $p['ts'];
		}
	}
	return array(
		'kicker' => 'Próximo cuarto menguante',
		'main'   => array( $q[0], 'datetime' ),
		'rows'   => isset( $q[1] ) ? array( array( 'El siguiente', $q[1], 'datetime' ) ) : array(),
	);
}
