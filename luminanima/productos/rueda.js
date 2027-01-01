// Guía de pago: «La Rueda del Año: 8 celebraciones de la naturaleza» → out/guia-rueda-del-ano.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps } = require('./bookkit');

const NAMES = ['Yule', 'Imbolc', 'Ostara', 'Beltane', 'Litha', 'Lughnasadh', 'Mabon', 'Samhain'];
function wheel(size = 60, halo = false, labels = false) {
  let g = '';
  for (let i = 0; i < 8; i++) {
    const a = (i * 45 - 90) * Math.PI / 180;
    const x = 50 + 40 * Math.cos(a), y = 50 + 40 * Math.sin(a);
    g += `<line x1="50" y1="50" x2="${(50 + 34 * Math.cos(a)).toFixed(1)}" y2="${(50 + 34 * Math.sin(a)).toFixed(1)}" stroke="#d6af5b" stroke-width="${labels ? .35 : .9}" opacity=".7"/>`;
    g += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i % 2 ? 2.2 : 3.4}" fill="${i % 2 ? '#e7cf8f' : '#fff4da'}"/>`;
    if (labels) {
      const lx = 50 + 47.5 * Math.cos(a), ly = 50 + 47.5 * Math.sin(a);
      g += `<text x="${lx.toFixed(1)}" y="${(ly + 1.2).toFixed(1)}" font-family="Literata" font-size="3.6" fill="#2b2140" text-anchor="middle">${NAMES[i]}</text>`;
    }
  }
  return `<svg width="${size}" height="${size}" viewBox="${labels ? '-6 -6 112 112' : '-10 -10 120 120'}" style="display:inline-block">
  <defs><radialGradient id="wh" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient>
  <radialGradient id="ws" r="50%"><stop offset="0" stop-color="#fff8e1"/><stop offset="1" stop-color="#d6af5b"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#wh)"/>' : ''}
  <circle cx="50" cy="50" r="40" fill="none" stroke="#d6af5b" stroke-width="${labels ? .5 : 1.4}"/>
  <circle cx="50" cy="50" r="44" fill="none" stroke="#d6af5b" stroke-width=".5" stroke-dasharray=".1 2.4" stroke-linecap="round"/>
  ${g}<circle cx="50" cy="50" r="9" fill="url(#ws)"/></svg>`;
}

const S = [
  { n: 'Imbolc', when: '1 de febrero', south: '1 de agosto', sub: 'La luz que vuelve', q: '¿Qué quiero despertar?',
    intro: 'A mitad de camino entre el solsticio de invierno y el equinoccio de primavera, los días ya se notan más largos. En Irlanda era la fiesta de Brigid, protectora del fuego del hogar, la poesía y los manantiales; en el calendario cristiano coincide con la Candelaria del 2 de febrero, cuando se bendecían las velas.',
    folk: ['Se hacían cruces de Brigid con juncos y se colgaban en la puerta para proteger la casa.', 'Se dejaba una tira de tela fuera la víspera para que Brigid la bendijera.', 'En España, la Candelaria anunciaba el tiempo: «Si la Candelaria plora, el invierno ya está fora».'],
    corr: 'Blanco y amarillo pálido · velas, leche, semillas, campanillas de invierno · limpieza y planes',
    rit: [['Limpia un rincón', 'Ordena y limpia un espacio pequeño de casa: un cajón, la mesa, la entrada. Imbolc es la limpieza antes de la primavera.'], ['Enciende velas', 'Al anochecer, enciende una o varias velas seguras en la mesa y apaga las demás luces.'], ['Elige tus semillas', 'Escribe tres ideas, proyectos o hábitos que quieres despertar este año.'], ['Planta una semilla de verdad', 'En una maceta, planta una semilla (albahaca, girasol, lentejas) y ponle el nombre de uno de tus proyectos.'], ['Un vaso de leche o infusión caliente', 'Brinda por la luz que vuelve.']],
    craft: 'Haz una cruz de Brigid con cuatro tiras de papel o paja y cuélgala en la puerta.' },
  { n: 'Ostara', when: 'equinoccio de marzo (20 de marzo de 2027)', south: 'equinoccio de septiembre', sub: 'Sembrar en equilibrio',
    q: '¿Qué siembro?',
    intro: 'El día y la noche duran lo mismo y, desde ahora, la luz gana. Su nombre moderno viene de una diosa germánica de la primavera mencionada por el monje Beda. Los huevos decorados, las liebres y las semillas son sus símbolos, igual que en la Pascua.',
    folk: ['Decorar huevos es una tradición de primavera en media Europa, de Ucrania a Cataluña (la mona de Pascua).', 'La liebre, que aparece en los campos al amanecer, era símbolo de fertilidad y de luna.', 'En muchas casas se abrían las ventanas por primera vez para airear el invierno.'],
    corr: 'Verde claro, amarillo, lila · huevos, semillas, narcisos, violetas · nuevos comienzos y equilibrio',
    rit: [['Pasea y busca brotes', 'Da un paseo y busca tres señales de primavera: un brote, una flor, un pájaro.'], ['Equilibra', 'En una hoja divide dos columnas: lo que da energía a tu vida y lo que la quita. Busca un pequeño cambio para equilibrar.'], ['Decora un huevo', 'Pinta un huevo (o recórtalo en papel) con un símbolo de lo que quieres que nazca.'], ['Siembra', 'Planta semillas o trasplanta la de Imbolc. Riega diciendo tu intención en voz alta.'], ['Comida de primavera', 'Prepara algo con huevos, hierbas frescas o flores comestibles y compártelo.']],
    craft: 'Haz un pequeño nido con ramitas y pon dentro tus huevos decorados.' },
  { n: 'Beltane', when: '1 de mayo (víspera: 30 de abril)', south: '31 de octubre – 1 de noviembre', sub: 'Flores, fuego y alegría',
    q: '¿Qué me hace sentir viva o vivo?',
    intro: 'Beltane abría la mitad luminosa del año celta. Se encendían hogueras en las colinas, se pasaba el ganado entre dos fuegos y las casas se adornaban con flores amarillas. En España su eco son las mayas y los mayos. En el folclore, la víspera de mayo era una noche de hadas.',
    folk: ['Lavarse la cara con el rocío del 1 de mayo traía belleza.', 'Se bailaba alrededor del árbol de mayo, adornado con cintas de colores.', 'Se dejaban flores y leche en la puerta para los seres del bosque.'],
    corr: 'Verde, rosa, rojo · flores, cintas, miel, espino · alegría, amor, creatividad',
    rit: [['Recoge flores', 'Compra o recoge flores con respeto: pocas y donde abunden.'], ['Haz una corona o ramillete', 'Mientras lo tejes, piensa en lo que te da alegría.'], ['Escribe lo que quieres que florezca', 'Tres deseos para el verano.'], ['Luz', 'Una vela vigilada en casa o una hoguera permitida al aire libre. Lee tus deseos en voz alta.'], ['Ofrenda', 'Deja flores o agua al pie de un árbol: el gracias a la tierra que el folclore dedicaba a las hadas.']],
    craft: 'Teje una corona de flores con alambre fino o una cinta, y guarda una flor entre las páginas de un libro.' },
  { n: 'Litha', when: 'solsticio de junio (21 de junio de 2027) y San Juan (23 de junio)', south: 'solsticio de diciembre', sub: 'El día más largo',
    q: '¿Qué me da luz?',
    intro: 'El sol alcanza su punto más alto y la noche es la más corta del año. En España la fiesta se vive en la noche de San Juan: hogueras, baños a medianoche, hierbas y deseos. Es la noche de las xanas en Asturias y de las mouras en Galicia.',
    folk: ['Saltar la hoguera tres veces para dejar atrás lo malo.', 'Saltar siete olas a medianoche en la costa.', 'El agua de San Juan: siete hierbas al sereno para lavarse la cara al amanecer.'],
    corr: 'Dorado, naranja, azul · hipérico, romero, hinojo, rosas · plenitud, gratitud, energía',
    rit: [['Siete hierbas', 'Recoge o compra siete hierbas o flores y ponlas en un cuenco con agua al anochecer.'], ['Al sereno', 'Deja el cuenco fuera toda la noche, en un balcón o una ventana.'], ['Suelta y desea', 'En un papel, lo que dejas atrás de esta mitad del año; en otro, tus deseos para el verano.'], ['Suelta con seguridad', 'Rompe el primer papel o quémalo solo al aire libre, en un recipiente metálico y en un lugar permitido.'], ['Al amanecer', 'Lávate la cara con el agua de las hierbas (solo por fuera) y devuelve las hierbas a la tierra.']],
    craft: 'Haz un ramo de San Juan atado con hilo rojo y cuélgalo seco en la cocina todo el año.' },
  { n: 'Lughnasadh', when: '1 de agosto', south: '1 de febrero', sub: 'La primera cosecha',
    q: '¿Qué estoy recogiendo de lo que sembré?',
    intro: 'Dedicada al dios irlandés Lugh, celebra el primer trigo segado. En Inglaterra se llamó Lammas, «la misa del pan». Es momento de agradecer los frutos, de reconocer el esfuerzo y de empezar a guardar para el invierno.',
    folk: ['Se horneaba el primer pan con el trigo nuevo y se compartía.', 'Se hacían muñecas con las últimas espigas, que se guardaban hasta la primavera.', 'Había ferias, juegos y concursos: era una fiesta de comunidad.'],
    corr: 'Dorado, marrón, amarillo · pan, trigo, moras, girasoles · gratitud, esfuerzo, abundancia',
    rit: [['Hornea o compra pan', 'Un pan sencillo, si puedes hecho en casa. Mientras lo amasas, piensa en lo que has trabajado este año.'], ['Haz inventario', 'Escribe tres logros de este año, grandes o pequeños.'], ['Comparte', 'Parte el pan con alguien y dile algo que agradeces de su ayuda.'], ['Guarda una parte', 'Lleva unas migas al jardín para los pájaros.'], ['Planifica la cosecha', 'Elige un proyecto al que quieres dar el último empujón antes del otoño.']],
    craft: 'Haz una pequeña muñeca o un lazo con espigas secas o rafia para la cocina.' },
  { n: 'Mabon', when: 'equinoccio de septiembre (23 de septiembre de 2027)', south: 'equinoccio de marzo', sub: 'Gratitud y equilibrio',
    q: '¿Qué agradezco y qué guardo?',
    intro: 'De nuevo el día y la noche se igualan, y ahora la oscuridad empieza a ganar. Es la segunda cosecha, la de la fruta y el vino. El nombre moderno se tomó de un personaje de la mitología galesa. Es la fiesta de dar gracias, ordenar y prepararse para el otoño.',
    folk: ['Las vendimias y las fiestas de la cosecha llenan los pueblos de Europa en estas semanas.', 'Se hacían conservas, mermeladas y se secaban hierbas para el invierno.', 'Se decoraban las casas con manzanas, calabazas y hojas.'],
    corr: 'Granate, ocre, naranja · manzanas, uvas, calabazas, hojas · gratitud, equilibrio, preparación',
    rit: [['Mesa de cosecha', 'Prepara la mesa con fruta de temporada, hojas y una vela.'], ['Lista de gratitud', 'Escribe diez cosas que agradeces de este año.'], ['Equilibra la casa', 'Cambia la ropa de temporada y regala lo que no has usado.'], ['Corta una manzana', 'Córtala por la mitad en horizontal: dentro aparece una estrella. Cómela pensando en lo que ha madurado en ti.'], ['Prepara el refugio', 'Elige un hábito de cuidado para el otoño: leer, caminar, acostarte antes.']],
    craft: 'Haz una mermelada o unas hierbas secas en tarro, con una etiqueta bonita.' },
  { n: 'Samhain', when: '31 de octubre', south: '30 de abril – 1 de mayo', sub: 'Recordar y soltar',
    q: '¿Qué ha terminado y a quién recuerdo?',
    intro: 'Samhain marcaba el final del año celta y el comienzo del invierno. Se creía que esa noche el velo entre mundos era más fino. De ella vienen muchas costumbres de Halloween; en España convive con Todos los Santos y las castañadas, magostos y el Día de Difuntos.',
    folk: ['Se encendían hogueras y se apagaban los fuegos de las casas para volver a encenderlos con el fuego común.', 'Se dejaba un plato o una vela para los antepasados.', 'En Galicia y Asturias se celebra el magosto: castañas asadas con la familia.'],
    corr: 'Negro, naranja, morado · castañas, calabazas, velas, fotos · memoria, cierre, descanso',
    rit: [['Un rincón de memoria', 'Pon fotos o recuerdos de las personas que quieres recordar, con una vela vigilada.'], ['Cuéntalas', 'Escribe o di en voz alta una historia bonita de cada una.'], ['Suelta lo terminado', 'Escribe lo que ha terminado este año: etapas, relaciones, costumbres. Rompe el papel con gratitud.'], ['Castañas o sopa', 'Prepara una comida de otoño y compártela.'], ['Descansa', 'Acuéstate temprano: empieza la mitad oscura, la del descanso.']],
    craft: 'Talla o pinta una calabaza con un símbolo de protección para la entrada (con luz LED).' },
  { n: 'Yule', when: 'solsticio de diciembre (22 de diciembre de 2027 en España)', south: 'solsticio de junio', sub: 'El regreso del sol',
    q: '¿Qué luz quiero llevar al nuevo año?',
    intro: 'La noche más larga del año. Desde aquí, el sol renace. Los pueblos germánicos y nórdicos celebraban Yule con un tronco que ardía durante días, ramas verdes y banquetes; muchas costumbres de Navidad vienen de ahí, como el árbol, el muérdago y el tronco de chocolate.',
    folk: ['El tronco de Yule ardía en la chimenea y sus cenizas protegían la casa todo el año.', 'Se colgaban ramas de abeto, acebo y hiedra, plantas que siguen verdes en invierno.', 'En Cataluña, el Tió es un tronco al que se «alimenta» durante el Adviento.'],
    corr: 'Rojo, verde, dorado · abeto, acebo, naranjas, canela · descanso, esperanza, renacer',
    rit: [['Apaga las luces', 'Al anochecer del solsticio, apaga las luces y quédate un momento a oscuras.'], ['Enciende una vela', 'Enciende una sola vela: es el sol que vuelve.'], ['Repasa el año', 'Escribe lo mejor del año y lo que aprendiste de lo difícil.'], ['Tu luz para el año nuevo', 'Escribe una palabra que quieres que te acompañe.'], ['Ramas verdes', 'Decora la casa con ramas, naranjas con clavo y piñas.']],
    craft: 'Haz naranjas secas en el horno (en rodajas, a baja temperatura) para una guirnalda.' },
];

const FOOD = {"Imbolc": "Crema de puerros, pan con mantequilla y leche caliente con miel.", "Ostara": "Tortilla de hierbas frescas, ensalada de brotes y bizcocho de limón.", "Beltane": "Pan con miel, fresas y una limonada con flores comestibles.", "Litha": "Ensalada de verano, sardinas o verduras a la brasa y fruta fresca.", "Lughnasadh": "Pan casero, moras, mazorcas y una ensalada de trigo o cuscús.", "Mabon": "Manzanas asadas con canela, uvas, nueces y queso.", "Samhain": "Castañas asadas, crema de calabaza y boniatos al horno.", "Yule": "Naranjas, frutos secos, sopa caliente y un bizcocho de especias."};
const WALK = {"Imbolc": "Busca los primeros brotes y fíjate en a qué hora anochece.", "Ostara": "Busca flores, pájaros haciendo nidos y árboles con hojas nuevas.", "Beltane": "Busca prados en flor, abejas y el olor a hierba húmeda por la mañana.", "Litha": "Mira el atardecer más tardío del año y escucha los sonidos de la noche.", "Lughnasadh": "Busca campos segados, frutas maduras y el calor de la tarde.", "Mabon": "Fíjate en los primeros colores del otoño y en las bellotas y frutos.", "Samhain": "Recoge hojas caídas, busca setas (¡solo para mirar!) y siente el frío.", "Yule": "Busca árboles de hoja perenne y observa lo pronto que oscurece."};

const B = book('La Rueda del Año · Luminanima', (s, h) => wheel(s, h), 700);
const { page, head, divider } = B;

page('dark', `
  <div class="center" style="margin-top:28mm">${wheel(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Guía práctica · Luminanima</div>
    <h1 style="font-size:44pt">La Rueda <em style="font-style:italic">del Año</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">8 celebraciones de la naturaleza</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Un ritual sencillo para cada estación,<br>con fechas 2027 para los dos hemisferios</p>
  </div>`, 701);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Vivir al ritmo de las estaciones</h2>
  <p>Durante miles de años, las personas ordenaron su vida mirando el cielo y el campo: cuándo sembrar, cuándo recoger, cuándo encender fuegos y cuándo descansar. La Rueda del Año recoge ocho de esas fiestas: los dos solsticios, los dos equinoccios y cuatro celebraciones celtas que quedan a medio camino.</p>
  <p>Esta guía te propone vivir cada una con un ritual sencillo, una manualidad y una pregunta para tu cuaderno. No hace falta pertenecer a ninguna tradición: basta con querer parar cada seis semanas y mirar qué está naciendo, creciendo o terminando en tu vida.</p>
  <div class="orn">${wheel(16)}</div>
  <h3>Cómo usar esta guía</h3>
  ${dots(['<b>Apunta las fechas</b> de tu hemisferio en el calendario del final.', '<b>Lee el capítulo</b> unos días antes de cada fiesta y prepara lo que necesites.', '<b>Haz el ritual</b> a tu manera: puedes acortarlo, cambiarlo o hacerlo en familia.', '<b>Escribe</b> en las páginas de cada fiesta. Al final del año tendrás tu propia rueda.'])}
  <div class="box gold" style="margin-top:5mm"><b>Una nota honesta:</b> la Rueda del Año tal como la conocemos se popularizó en el siglo XX, uniendo fiestas de distintas épocas y lugares. Aquí la contamos con sus raíces históricas y populares, y la vivimos como una forma bonita de conectar con la naturaleza, sin dogmas.</div>`);

B.toc([
  ['Parte 1 · La rueda', ''], ['Qué es la Rueda del Año', ''], ['La rueda en los dos hemisferios', 'Diagrama'],
  ['Parte 2 · Las ocho fiestas', ''], ...S.map((s) => [s.n + ' · ' + s.sub, s.when.split(' (')[0]]),
  ['Hojas y calendario', ''], ['Mi altar de estación', 'Hoja'], ['Mi rueda del año', 'Hoja'], ['Calendario 2027', 'Norte y sur'],
]);

divider('Parte 1', 'La rueda', 'Ocho puertas al año: cuatro marcadas por el sol y cuatro por la tierra.');

page('light', `
  ${head('Lo esencial', 'Qué es la Rueda del Año', '')}
  <div class="two"><div>
    <h3 style="margin-top:0">Las fiestas del sol</h3>
    <p style="font-size:10.2pt">Los <b>solsticios</b> (el día más largo y el más corto) y los <b>equinoccios</b> (día y noche iguales) los marca la posición del sol. Cambian un poco de fecha cada año. Se llaman Yule, Ostara, Litha y Mabon.</p>
    <h3>Las fiestas de la tierra</h3>
    <p style="font-size:10.2pt">Entre ellos, cuatro fiestas celtas marcaban el ritmo del campo y del ganado: <b>Imbolc</b>, <b>Beltane</b>, <b>Lughnasadh</b> y <b>Samhain</b>. Caen siempre el mismo día.</p>
  </div><div>
    <h3 style="margin-top:0">Las dos mitades</h3>
    <p style="font-size:10.2pt">De Yule a Litha, la luz crece: es la mitad de sembrar y crecer. De Litha a Yule, la luz mengua: es la mitad de recoger, agradecer y descansar.</p>
    <h3>Una pregunta por fiesta</h3>
    ${dots(S.map((s) => `<b>${s.n}:</b> ${esc(s.q)}`))}
  </div></div>
  <div class="box gold" style="margin-top:4mm"><b>La clave:</b> no importa hacerlo perfecto ni el día exacto. Los antiguos celebraban cuando el campo estaba listo. Celebra cuando tu vida esté lista.</div>`);

page('light', `
  <div class="kicker">Diagrama</div><h2>La rueda en los dos hemisferios</h2>
  <p class="muted" style="font-size:9.6pt">En el hemisferio sur (Argentina, Chile, Uruguay, Australia…) las estaciones van al revés y la rueda se desplaza seis meses.</p>
  <div class="center" style="margin:4mm 0">${wheel(380, false, true)}</div>
  <table><thead><tr><th>Fiesta</th><th>Hemisferio norte</th><th>Hemisferio sur</th></tr></thead><tbody>
  ${S.map((s) => `<tr><td style="font-family:Literata;font-size:11pt">${s.n}</td><td>${esc(s.when.split(' (')[0])}</td><td>${esc(s.south)}</td></tr>`).join('')}</tbody></table>`);

divider('Parte 2', 'Las ocho fiestas', 'Para cada una: su historia, su folclore, un ritual sencillo, una manualidad y tu página de cuaderno.');

S.forEach((s, i) => {
  page('light', `
    ${head(`Fiesta ${i + 1} de 8 · ${esc(s.when)}`, `${s.n}: ${esc(s.sub.toLowerCase())}`, `Hemisferio sur: ${esc(s.south)}`)}
    <p style="font-size:10.4pt">${esc(s.intro)}</p>
    <h3>Folclore y tradiciones</h3>${dots(s.folk.map(esc))}
    <div class="box" style="font-size:9.6pt"><b>Colores, plantas y temas:</b> ${esc(s.corr)}</div>
    <div class="two" style="margin-top:1mm"><div><h3 style="margin-top:0">Manualidad</h3><p style="font-size:10pt">${esc(s.craft)}</p></div>
    <div><h3 style="margin-top:0">En la mesa</h3><p style="font-size:10pt">${esc(FOOD[s.n])}</p></div></div>
    <h3>Un paseo de ${s.n}</h3><p style="font-size:10pt">${esc(WALK[s.n])}</p>
    <p class="muted" style="font-size:9.2pt;margin:2mm 0 0">Lo que vi, olí y escuché:</p>${lines(4, 'tight')}
    <p class="center" style="font-family:Literata;font-style:italic;font-size:14pt;color:#6b4f9a;margin-top:3mm">«${esc(s.q)}»</p>`);
  page('light', `
    ${head(s.n, 'El ritual', '30–60 minutos · adáptalo a tu tiempo y a tu casa')}
    ${steps(s.rit)}
    <h3 style="margin-top:1mm">Mi ${s.n} · fecha: ____________</h3>
    <p class="muted" style="font-size:9.4pt">${esc(s.q)}</p>${lines(10, 'tight')}`);
});

page('light', `
  <div class="kicker">Hoja</div><h2>Mi altar de estación</h2>
  <p class="muted">Un rincón que cambias en cada fiesta. Dibuja o apunta lo que pondrás.</p>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-top:3mm">
  ${['Invierno · Yule e Imbolc', 'Primavera · Ostara y Beltane', 'Verano · Litha y Lughnasadh', 'Otoño · Mabon y Samhain'].map((t) => `<div style="border:.35mm solid #d6af5b;border-radius:3mm;background:#fff;padding:4mm;height:96mm"><div class="kicker" style="margin:0">${t}</div>${lines(8, 'tight')}</div>`).join('')}
  </div>`);

const seg = Array.from({ length: 8 }, (_, i) => {
  const a = (i * 45 - 90 - 22.5) * Math.PI / 180, b = (i * 45 - 90 + 22.5) * Math.PI / 180;
  const p = (r, t) => `${(100 + r * Math.cos(t)).toFixed(1)},${(100 + r * Math.sin(t)).toFixed(1)}`;
  const m = (i * 45 - 90) * Math.PI / 180;
  return `<path d="M${p(28, a)} L${p(92, a)} A92,92 0 0,1 ${p(92, b)} L${p(28, b)} A28,28 0 0,0 ${p(28, a)}Z" fill="none" stroke="#d6af5b" stroke-width=".5"/><text x="${(100 + 82 * Math.cos(m)).toFixed(1)}" y="${(101 + 82 * Math.sin(m)).toFixed(1)}" font-family="Literata" font-size="6" text-anchor="middle" fill="#8a6a1f">${NAMES[i]}</text>`;
}).join('');
page('light', `
  <div class="kicker">Hoja</div><h2>Mi rueda del año</h2>
  <p class="muted">En cada porción, escribe una palabra o dibuja algo que resuma cómo viviste esa fiesta. Al final del año, mírala entera.</p>
  <div class="center" style="margin-top:4mm"><svg width="600" height="600" viewBox="0 0 200 200">${seg}<circle cx="100" cy="100" r="22" fill="none" stroke="#d6af5b" stroke-width=".5"/><text x="100" y="102" font-family="Literata" font-size="7" text-anchor="middle" fill="#2b2140">2027</text></svg></div>`);

page('light', `
  <div class="kicker">Calendario</div><h2>Calendario 2027</h2>
  <p class="muted" style="font-size:9.4pt">Horas de los solsticios y equinoccios en España peninsular (en Argentina, entre 4 y 5 horas menos; en la Ciudad de México, entre 7 y 8 horas menos).</p>
  <table><thead><tr><th>Fiesta</th><th>Hemisferio norte</th><th>Hemisferio sur</th><th style="width:12mm">✓</th></tr></thead><tbody>
  ${[['Imbolc', 'lun 1 feb', 'Lughnasadh'], ['Ostara', 'sáb 20 mar, 21:24', 'Mabon'], ['Beltane', 'sáb 1 may (víspera 30 abr)', 'Samhain'], ['Litha', 'lun 21 jun, 16:10', 'Yule'], ['San Juan', 'mié 23 jun (noche)', '—'], ['Lughnasadh', 'dom 1 ago', 'Imbolc'], ['Mabon', 'jue 23 sep, 08:01', 'Ostara'], ['Samhain', 'dom 31 oct', 'Beltane'], ['Yule', 'mié 22 dic, 03:42', 'Litha']]
    .map(([a, b, c]) => `<tr style="height:10mm"><td style="font-family:Literata;font-size:11pt">${a}</td><td>${b}</td><td class="muted">${c === '—' ? '—' : 'ese día se celebra ' + c}</td><td>☐</td></tr>`).join('')}</tbody></table>
  <h3>Mis planes</h3>${lines(5, 'tight')}`);

B.closing('Que cada estación<br><em>te encuentre presente</em>', 'Vuelve a esta guía seis semanas antes de cada fiesta. Para rituales de luna gratuitos, tu carta del día y el calendario lunar, visita');
L.toPdf(L.doc('La Rueda del Año', B.P), path.join(__dirname, 'out', 'guia-rueda-del-ano.pdf')).then(() => console.log('rueda pages', B.count()));
