<?php
defined( 'ABSPATH' ) || exit;

/**
 * Rituales de luna: the words. Each ritual is a short, practical routine with things people already have at home.
 * 'phase' links a ritual to a moon phase (0 new, 1 first quarter, 2 full, 3 last quarter); null = any day.
 */
function luna_rituales() {
	return array(
		'luna-nueva'       => array(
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
