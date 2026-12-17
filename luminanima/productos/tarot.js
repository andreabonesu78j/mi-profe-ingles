// Producto de pago: «Cuaderno de Tarot para principiantes» → out/cuaderno-tarot-principiantes.pdf
// Card art: Pamela Colman Smith (1909), public domain, with the Luminanima frame (assets/cards, from the plugin).
const fs = require('fs');
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps } = require('./bookkit');

const CARDS = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'lumia-app', 'data', 'cards-live.json'), 'utf8'));
const files = fs.readdirSync(path.join(__dirname, 'assets', 'cards'));
const img = (c) => {
  const f = files.find((x) => x.startsWith(String(c.id).padStart(2, '0') + '-'));
  return 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'assets', 'cards', f)).toString('base64');
};
const BACK = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'assets', 'cards', 'reverso-lumia.jpg')).toString('base64');

// Icon: a card with a star; outline only when it is a big watermark.
function cardIcon(size = 60, halo = false) {
  const big = size >= 400;
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#d6af5b"/></linearGradient>
  <radialGradient id="th" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#th)"/>' : ''}
  <rect x="${big ? 26 : 18}" y="14" width="${big ? 48 : 44}" height="72" rx="5" transform="rotate(-10 50 50)" fill="none" stroke="#d6af5b" stroke-width="${big ? 1.4 : 2}" opacity=".7"/>
  <rect x="${big ? 30 : 32}" y="10" width="${big ? 44 : 44}" height="72" rx="5" ${big ? 'fill="none" stroke="#d6af5b" stroke-width="1.6"' : 'fill="url(#tg)"'}/>
  <path d="M54 30l3.6 8.4 9 .8-6.8 6 2 8.8L54 49.4 46.2 54l2-8.8-6.8-6 9-.8z" fill="${big ? 'none' : '#2b2140'}" stroke="${big ? '#d6af5b' : 'none'}" stroke-width="1.4"/>
  <circle cx="54" cy="68" r="3" fill="${big ? 'none' : '#2b2140'}" stroke="${big ? '#d6af5b' : 'none'}"/></svg>`;
}

const B = book('Cuaderno de Tarot · Luminanima', cardIcon, 2100);
const { page, head, divider } = B;
const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];

const QM = [
  '¿Qué empezaría hoy si no tuviera que tenerlo todo claro?', '¿Qué recursos tengo ya en mis manos y no estoy usando?', '¿Qué sé por dentro aunque todavía no lo diga en voz alta?',
  '¿Qué quiero hacer crecer y cómo puedo cuidarlo?', '¿Qué estructura o límite me daría más tranquilidad?', '¿Qué enseñanza me sostiene y cuál ya no me sirve?',
  '¿Qué elegiría si escuchara de verdad a mis valores?', '¿Hacia dónde quiero avanzar y qué necesito dirigir para llegar?', '¿Dónde puedo usar la suavidad en lugar de la fuerza?',
  '¿Qué respuesta encontraría si me diera un rato de silencio?', '¿Qué está cambiando a mi alrededor y cómo puedo fluir con ello?', '¿Qué decisión sería justa conmigo y con los demás?',
  '¿Qué pasa si miro esta situación desde otro ángulo?', '¿Qué etapa está terminando para dejar sitio a algo nuevo?', '¿Dónde necesito más equilibrio y paciencia?',
  '¿Qué hábito o pensamiento me ata y cómo podría soltarlo?', '¿Qué se está cayendo que en el fondo ya no se sostenía?', '¿Qué me devuelve la esperanza en este momento?',
  '¿Qué miedo o confusión necesita un poco de luz?', '¿Qué me hace sentir viva o vivo y cómo puedo tener más de eso?', '¿Qué me pide despertar o cerrar con honestidad?',
  '¿Qué ciclo puedo celebrar como terminado?',
];
const QS = {
  wands: ['¿Qué idea me enciende ahora mismo?', '¿Qué camino quiero elegir para mi próximo paso?', '¿Qué estoy esperando que llegue y cómo me preparo?', '¿Qué logro merece una pequeña celebración?', '¿En qué conflicto gasto energía que podría usar mejor?', '¿Qué reconocimiento me cuesta aceptar?', '¿Qué quiero defender y qué puedo dejar pasar?', '¿Qué se está moviendo rápido y cómo lo acompaño?', '¿Qué fuerza me queda y dónde necesito descanso?', '¿Qué carga podría soltar o compartir?', '¿Qué me da curiosidad aprender?', '¿A qué quiero lanzarme con entusiasmo y algo de calma?', '¿Cómo puedo brillar sin pedir permiso?', '¿Qué visión quiero liderar en mi vida?'],
  cups: ['¿A qué quiero abrir mi corazón?', '¿Qué relación me pide más cuidado mutuo?', '¿Con quién me apetece celebrar?', '¿Qué ofrecimiento no estoy viendo por estar en otra parte?', '¿Qué sigue en pie aunque algo se haya perdido?', '¿Qué recuerdo bonito me puede acompañar hoy?', '¿Entre qué opciones dudo y cuál es real?', '¿Qué es hora de dejar atrás aunque me dé pena?', '¿Qué deseo se ha cumplido y no he agradecido?', '¿Qué me hace sentir en casa con la gente que quiero?', '¿Qué emoción nueva quiere expresarse?', '¿Qué propuesta del corazón quiero seguir?', '¿Cómo cuido mis emociones sin perderme en ellas?', '¿Cómo mantengo la calma cuando todo se mueve?'],
  swords: ['¿Qué verdad necesito ver con claridad?', '¿Qué decisión estoy aplazando y qué me falta para tomarla?', '¿Qué dolor necesita ser reconocido para empezar a sanar?', '¿Cuándo puedo parar y descansar de verdad?', '¿Qué ganaría si dejo de querer tener la razón?', '¿Hacia qué aguas más tranquilas me estoy moviendo?', '¿Qué estrategia estoy usando y es honesta conmigo?', '¿Qué creencia me hace sentir atrapada o atrapado?', '¿Qué preocupación de la noche se ve más pequeña de día?', '¿Qué ha terminado del todo y qué puede nacer ahora?', '¿Qué quiero entender mejor antes de opinar?', '¿Dónde necesito ir más despacio aunque tenga prisa?', '¿Qué límite claro y amable necesito poner?', '¿Qué decidiría pensando con claridad y justicia?'],
  pentacles: ['¿Qué oportunidad concreta tengo delante?', '¿Cómo equilibro todo lo que llevo entre manos?', '¿Con quién puedo construir algo en equipo?', '¿A qué me agarro por miedo a perderlo?', '¿Qué ayuda está cerca y no estoy pidiendo?', '¿Cómo está el equilibrio entre lo que doy y lo que recibo?', '¿Qué estoy cultivando que necesita paciencia?', '¿Qué habilidad quiero practicar cada día?', '¿Qué he conseguido por mí misma o por mí mismo?', '¿Qué quiero dejar a mi familia o a mi gente?', '¿Qué quiero aprender paso a paso?', '¿Qué constancia me llevaría lejos?', '¿Cómo cuido mi cuerpo, mi casa y mis recursos?', '¿Qué seguridad estoy construyendo para mí?'],
};
const SUITS = [
  ['wands', 'Bastos', 'Fuego', 'Energía, proyectos, pasión, creatividad y ganas de hacer.', 'Cuando salen muchos bastos, la lectura habla de acción: algo quiere moverse.'],
  ['cups', 'Copas', 'Agua', 'Emociones, amor, amistad, intuición y vida interior.', 'Muchas copas: la pregunta es sobre lo que sientes, más que sobre lo que haces.'],
  ['swords', 'Espadas', 'Aire', 'Pensamientos, palabras, decisiones, conflictos y verdad.', 'Muchas espadas: mira cómo estás pensando la situación; a veces el nudo está en la cabeza.'],
  ['pentacles', 'Oros', 'Tierra', 'Cuerpo, trabajo, dinero, hogar y cosas concretas.', 'Muchos oros: la lectura baja a tierra, a lo práctico y al día a día.'],
];
const q = (c) => (c.arcana === 'major' ? QM[c.number] : QS[c.suit][c.number - 1]);

/* ---------- opening ---------- */
const fan = [CARDS[0], CARDS[17], CARDS[19]];
page('dark', `
  <div style="position:relative;height:120mm;margin-top:16mm">
    ${fan.map((c, i) => `<img src="${img(c)}" style="position:absolute;width:52mm;left:${46 + i * 34}mm;top:${i === 1 ? 0 : 8}mm;transform:rotate(${(i - 1) * 10}deg);border-radius:3mm;box-shadow:0 4mm 10mm rgba(0,0,0,.45)">`).join('')}
  </div>
  <div class="center" style="margin-top:4mm">
    <div class="kicker">Cuaderno imprimible · Luminanima</div>
    <h1 style="font-size:42pt">Cuaderno de <em style="font-style:italic">Tarot</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">para principiantes</p>
    <p class="muted" style="font-size:12pt;margin-top:4mm">Las 78 cartas con su imagen, su significado y una pregunta para escribir.<br>Seis tiradas sencillas, un reto de 22 días y hojas para tus lecturas.</p>
  </div>`, 2101);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Un espejo con 78 imágenes</h2>
  <p>El tarot es una baraja de 78 cartas llenas de símbolos. En Luminanima lo usamos como una herramienta de reflexión: cada carta es una imagen que te ayuda a mirar una situación desde otro sitio, a ponerle palabras a lo que sientes y a encontrar tu propia respuesta.</p>
  <p>No necesitas «tener un don» ni memorizar nada. Necesitas curiosidad, un poco de calma y un bolígrafo. Este cuaderno te acompaña desde la primera carta hasta tus primeras lecturas completas.</p>
  <div class="orn">${cardIcon(16)}</div>
  <h3>Cómo usar este cuaderno</h3>
  ${dots(['<b>Parte 1 · Empezar:</b> cómo leer una carta, cómo preguntar y qué hacer con las invertidas.', '<b>Parte 2 · Arcanos Mayores:</b> las 22 cartas de los grandes temas de la vida.', '<b>Parte 3 · Arcanos Menores:</b> los cuatro palos y sus 56 cartas del día a día.', '<b>Parte 4 · Tiradas:</b> seis formas sencillas de colocar las cartas.', '<b>Parte 5 · Práctica:</b> el reto de 22 días, hojas de lectura y una chuleta con las 78 cartas.'])}
  <div class="box gold" style="margin-top:5mm"><b>Con los pies en la tierra:</b> el tarot no predice el futuro ni sustituye a un médico, un abogado, un asesor financiero o un psicólogo. Úsalo para reflexionar, no para tomar decisiones importantes de salud, dinero o leyes. Y evita leer sobre la vida de otras personas sin su permiso: tu lectura habla de ti.</div>
  <p class="muted" style="font-size:8.4pt;margin-top:4mm">Las ilustraciones de las cartas son de Pamela Colman Smith (1909), hoy de dominio público, con el marco de Luminanima.</p>`);

B.toc([
  ['Parte 1 · Empezar', ''], ['Cómo leer una carta', 'Cinco pasos'], ['Buenas preguntas', ''], ['Cartas invertidas', ''],
  ['Parte 2 · Arcanos Mayores', ''], ['El viaje del Loco', ''], ['Las 22 cartas', 'Del 0 al XXI'],
  ['Parte 3 · Arcanos Menores', ''], ['Los cuatro palos', ''], ['Números y figuras', ''], ['Las 56 cartas', 'Bastos · Copas · Espadas · Oros'],
  ['Parte 4 · Tiradas', ''], ['Seis tiradas sencillas', 'De 1 a 5 cartas'],
  ['Parte 5 · Práctica', ''], ['Reto de 22 días', ''], ['Mis lecturas', 'Ocho hojas'], ['Chuleta de las 78 cartas', ''],
]);

/* ---------- 1. Empezar ---------- */
divider('Parte 1', 'Empezar', 'Una carta, una pregunta y un rato para ti.');
page('light', `
  ${head('Lo básico', 'Cómo leer una carta', 'Sirve igual para una carta que para diez.')}
  ${steps([
    ['Prepara el momento', 'Busca un sitio tranquilo. Respira tres veces y piensa en tu pregunta. Puedes encender una vela si te ayuda a centrarte.'],
    ['Baraja a tu manera', 'Mezcla hasta que sientas que ya está. Corta el mazo en tres montones con la mano izquierda y vuelve a juntarlos, o simplemente saca la carta que te llame.'],
    ['Mira antes de leer', 'Antes de buscar el significado, observa la imagen: colores, personajes, gestos, qué te llama la atención. Escribe tu primera impresión.'],
    ['Busca el significado', 'Lee las palabras clave y el texto de la carta en este cuaderno. ¿Qué parte encaja con tu situación?'],
    ['Escribe tu respuesta', 'Responde a la pregunta de la carta con tus palabras. La lectura no está en el libro: está en lo que tú descubres.'],
  ])}
  <div class="box" style="margin-top:5mm"><b>Truco para empezar:</b> durante la primera semana, saca solo una carta al día por la mañana y vuelve a mirarla por la noche. ¿Cómo se ha reflejado en tu día? Así se aprende de verdad.</div>
  <h3>Cuida tu baraja</h3>
  <p>Guárdala en una bolsa de tela o una caja, en un sitio que te guste. No hace falta ningún ritual especial: lo que la hace tuya es usarla.</p>`);
page('light', `
  ${head('Preguntar bien', 'Buenas preguntas', 'Una buena pregunta abre la lectura; una mala la cierra.')}
  <p>El tarot responde mejor a preguntas abiertas, que empiezan por <b>qué</b>, <b>cómo</b> o <b>para qué</b>, y que hablan de ti. Evita las preguntas de sí o no y las de fechas exactas.</p>
  <table style="width:100%;border-collapse:collapse;margin-top:4mm;font-size:10pt">
    <tr><th style="text-align:left;padding:2.5mm;background:#f6ecd5;border-radius:2mm">En lugar de…</th><th style="text-align:left;padding:2.5mm;background:#efe8f8">Prueba con…</th></tr>
    ${[
    ['¿Me va a llamar?', '¿Qué necesito entender de esta relación?'],
    ['¿Conseguiré el trabajo?', '¿Cómo puedo prepararme mejor para esta entrevista?'],
    ['¿Qué piensa de mí?', '¿Qué me hace sentir insegura o inseguro en esta relación?'],
    ['¿Cuándo encontraré pareja?', '¿Qué puedo hacer para abrirme al amor?'],
    ['¿Me irá bien este año?', '¿En qué quiero poner mi energía este año?'],
    ['¿Debo dejarlo todo?', '¿Qué me ayudaría a decidir con calma?'],
  ].map(([a, b]) => `<tr><td style="padding:2.6mm;border-bottom:.2mm solid #e8dfc8;color:#8a7f92">${esc(a)}</td><td style="padding:2.6mm;border-bottom:.2mm solid #e8dfc8">${esc(b)}</td></tr>`).join('')}
  </table>
  <h3>Mis preguntas para empezar</h3>${lines(6, 'tight')}`);
page('light', `
  ${head('Al revés', 'Cartas invertidas', 'Cuando una carta sale boca abajo.')}
  <p>Algunas personas leen las cartas invertidas con un significado distinto y otras no. Las dos formas son válidas. Si eres principiante, puedes empezar sin invertidas y añadirlas cuando conozcas bien las cartas.</p>
  <p>Cuando sí las leas, no pienses que una carta invertida es «mala». Suele indicar que la energía de la carta está bloqueada, va más despacio, se vive por dentro o necesita atención.</p>
  ${steps([
    ['Bloqueada', 'Lo que la carta trae está costando salir. Ejemplo: El Sol invertido, alegría que no te permites.'],
    ['Interior', 'Se vive dentro más que fuera. Ejemplo: Tres de Copas invertido, ganas de celebrar a solas.'],
    ['En exceso o en defecto', 'Demasiado o demasiado poco de la carta. Ejemplo: El Emperador invertido, rigidez o falta de orden.'],
  ])}
  <div class="box" style="margin-top:5mm"><b>En este cuaderno</b> cada carta trae su significado al derecho y una nota sobre su sentido invertido. Úsala solo si te sirve.</div>
  <h3>¿Leeré invertidas? Mi decisión</h3>${lines(3, 'tight')}`);

/* ---------- 2. Arcanos Mayores ---------- */
divider('Parte 2', 'Arcanos Mayores', 'Veintidós cartas para los grandes temas de la vida.');
const majors = CARDS.filter((c) => c.arcana === 'major');
const journey = [
  ['Primer tramo · Aprender (0–VII)', 'El Loco empieza el viaje con lo puesto. Aprende a usar sus herramientas (El Mago), a escuchar su intuición (La Sacerdotisa), a cuidar y crear (La Emperatriz), a poner orden (El Emperador), a aprender de otros (El Hierofante), a elegir (Los Enamorados) y a avanzar con decisión (El Carro).'],
  ['Segundo tramo · Mirar dentro (VIII–XIV)', 'Descubre la fuerza tranquila (La Fuerza), el silencio (El Ermitaño), los cambios que no controla (La Rueda), la justicia (La Justicia), otra forma de ver (El Colgado), los finales (La Muerte) y el equilibrio (La Templanza).'],
  ['Tercer tramo · Transformarse (XV–XXI)', 'Se encuentra con lo que le ata (El Diablo), con lo que se derrumba (La Torre) y, después, con la esperanza (La Estrella), los miedos de la noche (La Luna), la alegría (El Sol), el despertar (El Juicio) y, por fin, la plenitud (El Mundo). Y vuelta a empezar.'],
];
page('light', `
  ${head('Una historia', 'El viaje del Loco', 'Una forma fácil de recordar los Arcanos Mayores.')}
  <p>Los 22 Arcanos Mayores se pueden leer como una historia: la del Loco, que sale de casa sin saber a dónde va y, carta a carta, aprende algo nuevo. Cada carta es una etapa que todas las personas vivimos alguna vez.</p>
  ${journey.map(([t, x]) => `<div class="box"><b style="font-family:Literata;font-size:12pt">${t}</b><p style="margin:2mm 0 0">${x}</p></div>`).join('')}
  <h3>¿En qué etapa del viaje me siento ahora?</h3>${lines(4, 'tight')}`);

const majorBlock = (c) => `
  <div style="display:flex;gap:6mm;align-items:flex-start;padding:5mm 0;border-bottom:.2mm solid #e8dfc8">
    <img src="${img(c)}" style="width:52mm;border-radius:2mm;box-shadow:0 1.5mm 4mm rgba(43,33,64,.25)">
    <div style="flex:1">
      <div class="kicker" style="margin:0">Arcano ${ROMAN[c.number]}</div>
      <div style="font-family:Literata;font-size:17pt;line-height:1.1">${esc(c.name)}</div>
      <p style="font-size:8.8pt;margin:1.5mm 0;color:#8a6a2a"><b>Claves:</b> ${esc(c.kw_up)}</p>
      <p style="font-size:9.4pt;margin:1mm 0;line-height:1.45">${esc(c.up)}</p>
      <p style="font-size:8.6pt;margin:1mm 0;line-height:1.4" class="muted"><b>Invertida:</b> ${esc(c.rev)}</p>
      <p style="font-family:Literata;font-style:italic;font-size:10.4pt;color:#5b4a7a;margin:2mm 0 1mm">${esc(q(c))}</p>
      ${lines(3, 'tight')}
    </div>
  </div>`;
for (let i = 0; i < majors.length; i += 2) {
  page('light', `${head('Arcanos Mayores', `${ROMAN[majors[i].number]} · ${ROMAN[majors[i + 1].number]}`, '')}${majorBlock(majors[i])}${majorBlock(majors[i + 1])}`);
}

/* ---------- 3. Arcanos Menores ---------- */
divider('Parte 3', 'Arcanos Menores', 'Cincuenta y seis cartas para el día a día.');
page('light', `
  ${head('Los palos', 'Los cuatro palos', 'Cada palo es un elemento y un área de la vida.')}
  <p>Los Arcanos Menores son como una baraja española con cuatro figuras: del As al Diez y luego Sota, Caballo, Reina y Rey. Si sabes de qué habla cada palo y qué significa cada número, ya puedes leer casi cualquier carta.</p>
  ${SUITS.map(([k, n, el, area, tip]) => {
    const ace = CARDS.find((c) => c.suit === k && c.number === 1);
    return `<div class="box" style="display:flex;gap:5mm;align-items:center"><img src="${img(ace)}" style="width:20mm;border-radius:1.5mm"><div><b style="font-family:Literata;font-size:14pt">${n}</b> <span class="muted">· ${el}</span><p style="margin:1mm 0 0;font-size:9.8pt">${area}</p><p class="muted" style="margin:1mm 0 0;font-size:8.8pt">${tip}</p></div></div>`;
  }).join('')}`);
const NUMS = [
  ['As', 'El comienzo, la semilla, una oportunidad.'], ['Dos', 'Elección, pareja, equilibrio entre dos cosas.'], ['Tres', 'Crecimiento, primeros frutos, grupo.'],
  ['Cuatro', 'Estabilidad, base, a veces quedarse quieto.'], ['Cinco', 'Desafío, pérdida o conflicto que hace crecer.'], ['Seis', 'Armonía, ayuda, volver a encontrar el camino.'],
  ['Siete', 'Prueba, duda, mirar hacia dentro.'], ['Ocho', 'Movimiento, esfuerzo, cambio.'], ['Nueve', 'Casi al final: logro o cansancio.'], ['Diez', 'Fin de ciclo: plenitud o carga máxima.'],
];
const COURT = [['Sota', 'Aprende, recibe noticias, empieza con curiosidad.'], ['Caballo', 'Actúa, se mueve, a veces con prisa.'], ['Reina', 'Cuida y domina el palo desde dentro.'], ['Rey', 'Dirige y domina el palo hacia fuera.']];
page('light', `
  ${head('La clave', 'Números y figuras', 'Une el palo con el número y tendrás el sentido de la carta.')}
  <div class="two"><div>${NUMS.slice(0, 5).map(([n, t]) => `<p style="margin:0 0 2.6mm"><b style="font-family:Literata;font-size:12pt;color:#8a6a2a">${n}</b><br><span style="font-size:9.6pt">${t}</span></p>`).join('')}</div>
  <div>${NUMS.slice(5).map(([n, t]) => `<p style="margin:0 0 2.6mm"><b style="font-family:Literata;font-size:12pt;color:#8a6a2a">${n}</b><br><span style="font-size:9.6pt">${t}</span></p>`).join('')}</div></div>
  <h3>Las figuras: personas o actitudes</h3>
  ${COURT.map(([n, t]) => `<p style="margin:0 0 2mm"><b>${n}:</b> ${t}</p>`).join('')}
  <div class="box gold" style="margin-top:4mm"><b>Ejemplo:</b> Cinco (desafío) + Copas (emociones) = una pena o decepción. Ocho (movimiento) + Bastos (energía) = las cosas se aceleran. Prueba tú: Tres + Oros =</div>
  ${lines(2, 'tight')}`);

const minorBlock = (c) => `
  <div style="display:flex;gap:5mm;align-items:flex-start;padding:2.6mm 0;border-bottom:.2mm solid #e8dfc8">
    <img src="${img(c)}" style="width:30mm;border-radius:1.6mm;box-shadow:0 1mm 3mm rgba(43,33,64,.22)">
    <div style="flex:1">
      <div style="font-family:Literata;font-size:12.4pt;line-height:1.1">${esc(c.name)}</div>
      <p style="font-size:8.4pt;margin:1mm 0;color:#8a6a2a">${esc(c.kw_up)}</p>
      <p style="font-size:9pt;margin:0;line-height:1.4">${esc(c.up)}</p>
      <p style="font-size:8.2pt;margin:1mm 0 0" class="muted"><b>Invertida:</b> ${esc(c.kw_rev)}</p>
      <p style="font-family:Literata;font-style:italic;font-size:9.4pt;color:#5b4a7a;margin:1.4mm 0 0">${esc(q(c))}</p>
      ${lines(1, 'tight')}
    </div>
  </div>`;
for (const [k, n, el] of SUITS) {
  const suit = CARDS.filter((c) => c.suit === k);
  for (let i = 0; i < 14; i += 4) {
    const chunk = suit.slice(i, i + 4);
    page('light', `${head(`Palo de ${n} · ${el}`, n, '')}
      <div style="margin-top:1mm">${chunk.map(minorBlock).join('')}</div>
      ${chunk.length < 4 ? `<h3>Lo que me enseña el palo de ${n}</h3>${lines(8, 'tight')}` : ''}`);
  }
}

/* ---------- 4. Tiradas ---------- */
divider('Parte 4', 'Tiradas', 'Seis formas sencillas de colocar las cartas.');
const W = 15;
const H = 24;
const spreadSvg = (pos) => {
  const xs = pos.map((p) => p[0]);
  const ys = pos.map((p) => p[1]);
  const w = Math.max(...xs) + W + 4;
  const h = Math.max(...ys) + H + 4;
  return `<div style="position:relative;width:${w}mm;height:${h}mm;margin:3mm auto">${pos.map(([x, y, n, r]) => `<div style="position:absolute;left:${x}mm;top:${y}mm;width:${W}mm;height:${H}mm;border-radius:1.6mm;background:linear-gradient(160deg,#2b2140,#4a3a73);border:.4mm solid #d6af5b;color:#e2c47c;display:grid;place-items:center;font-family:Literata;font-size:14pt;${r ? 'transform:rotate(90deg)' : ''}">${n}</div>`).join('')}</div>`;
};
const SPREADS = [
  ['La carta del día', '1 carta', 'Para empezar cada mañana.', [[0, 0, 1]], ['¿Qué energía me acompaña hoy?']],
  ['Pasado · presente · camino', '3 cartas', 'La más usada. Para entender de dónde vienes y hacia dónde vas.', [[0, 0, 1], [19, 0, 2], [38, 0, 3]], ['Lo que dejo atrás', 'Lo que vivo ahora', 'Hacia dónde puedo ir']],
  ['Mente · corazón · cuerpo', '3 cartas', 'Para revisar cómo estás por dentro.', [[0, 0, 1], [19, 0, 2], [38, 0, 3]], ['Lo que pienso', 'Lo que siento', 'Lo que necesita mi cuerpo']],
  ['Situación · obstáculo · consejo', '3 cartas', 'Para una situación concreta que te preocupa.', [[0, 0, 1], [19, 0, 2], [38, 0, 3]], ['Lo que está pasando', 'Lo que lo hace difícil', 'Lo que me puede ayudar']],
  ['La cruz sencilla', '5 cartas', 'Para mirar un tema con más detalle.', [[19, 0, 3], [0, 27, 1], [19, 27, 2], [38, 27, 4], [19, 54, 5]], ['El tema', 'Lo que lo influye', 'Lo que está por encima, lo consciente', 'Lo que puedo hacer', 'Lo que está en la base, lo que no veo']],
  ['Luna nueva', '4 cartas', 'Para empezar un ciclo con intención. Encaja con el ritual de luna nueva.', [[0, 0, 1], [19, 0, 2], [38, 0, 3], [57, 0, 4]], ['Lo que siembro', 'Lo que necesito soltar', 'Mi aliado', 'Mi primer paso']],
];
for (let i = 0; i < SPREADS.length; i += 2) {
  page('light', `${head('Tiradas', i === 0 ? 'Para empezar' : i === 2 ? 'Para entender' : 'Para profundizar', '')}
  ${SPREADS.slice(i, i + 2).map(([t, n, d, pos, mean]) => `<div class="box" style="margin-top:4mm">
    <div style="display:flex;align-items:baseline;gap:3mm"><b style="font-family:Literata;font-size:15pt">${t}</b><span class="muted" style="font-size:9pt">${n}</span></div>
    <p style="margin:1mm 0 0;font-size:9.6pt">${d}</p>
    ${spreadSvg(pos)}
    <ol style="margin:2mm 0 0;padding-left:6mm;font-size:9.4pt;line-height:1.6">${mean.map((m) => `<li>${esc(m)}</li>`).join('')}</ol></div>`).join('')}`);
}

/* ---------- 5. Práctica ---------- */
divider('Parte 5', 'Práctica', 'Se aprende sacando cartas y escribiendo.');
for (let part = 0; part < 2; part++) {
  page('light', `${head('Reto', `22 días, una carta al día${part ? ' (II)' : ''}`, part ? '' : 'Saca una carta cada mañana, escribe una palabra clave y, por la noche, cómo apareció en tu día.')}
  <table style="width:100%;border-collapse:collapse;font-size:8.6pt;margin-top:2mm">
    <tr style="background:#f6ecd5"><th style="padding:1.8mm;width:9mm">Día</th><th style="padding:1.8mm;width:20mm">Fecha</th><th style="padding:1.8mm;width:38mm">Carta</th><th style="padding:1.8mm;width:30mm">Palabra</th><th style="padding:1.8mm">Cómo apareció en mi día</th></tr>
    ${Array.from({ length: 11 }, (_, k) => `<tr style="height:${part ? 18.4 : 17.2}mm"><td style="border-bottom:.2mm solid #e8dfc8;text-align:center;font-family:Literata;font-size:12pt;color:#8a6a2a">${part * 11 + k + 1}</td>${'<td style="border-bottom:.2mm solid #e8dfc8;border-left:.2mm solid #f0e8d4"></td>'.repeat(4)}</tr>`).join('')}
  </table>`);
}
for (let k = 0; k < 8; k++) {
  page('light', `${head('Mis lecturas', `Lectura ${k + 1}`, '')}
  <div style="display:flex;gap:6mm;font-size:9.4pt"><div style="flex:1">Fecha: ____________</div><div style="flex:1">Luna: ○ nueva ○ creciente ○ llena ○ menguante</div></div>
  <h3 style="margin-top:4mm">Mi pregunta</h3>${lines(2, 'tight')}
  <h3>Tirada que uso</h3>${lines(1, 'tight')}
  <div style="display:flex;gap:4mm;margin:4mm 0">${[1, 2, 3, 4, 5].map((n) => `<div style="flex:1"><div style="height:34mm;border:.3mm dashed #d6af5b;border-radius:2mm;display:grid;place-items:center;color:#d6af5b;font-family:Literata;font-size:16pt">${n}</div><div style="border-bottom:.2mm solid #d9cfb4;height:6mm"></div></div>`).join('')}</div>
  <h3>Primera impresión al ver las cartas</h3>${lines(3, 'tight')}
  <h3>Lo que me dicen juntas</h3>${lines(4, 'tight')}
  <h3>Una semana después</h3>${lines(3, 'tight')}`);
}
const cheat = (list) => `<table style="width:100%;border-collapse:collapse;font-size:7.5pt">${list.map((c) => `<tr><td style="padding:.9mm 1.5mm;border-bottom:.15mm solid #ece3cc;white-space:nowrap;font-weight:600">${esc(c.name)}</td><td style="padding:.9mm 1.5mm;border-bottom:.15mm solid #ece3cc;color:#5d5568">${esc(c.kw_up.split(',').slice(0, 3).join(','))}</td></tr>`).join('')}</table>`;
page('light', `${head('Chuleta', 'Las 78 cartas (I)', 'Tres palabras clave por carta, para tenerla a mano mientras practicas.')}
  <div class="two" style="gap:5mm"><div><div class="kicker">Arcanos Mayores</div>${cheat(majors)}</div><div><div class="kicker">Bastos</div>${cheat(CARDS.filter((c) => c.suit === 'wands'))}</div></div>`);
page('light', `${head('Chuleta', 'Las 78 cartas (II)', '')}
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4mm">${SUITS.slice(1).map(([k, n]) => `<div><div class="kicker">${n}</div>${cheat(CARDS.filter((c) => c.suit === k)).replace(/font-size:7.5pt/, 'font-size:6.9pt')}</div>`).join('')}</div>`);

B.closing('Cada carta,<br><em>una conversación contigo.</em>', 'Sigue practicando gratis con la carta del día y la app Lumia Tarot. Más tiradas, rituales y prácticas en');
L.toPdf(L.doc('Cuaderno de Tarot', B.P), path.join(__dirname, 'out', 'cuaderno-tarot-principiantes.pdf')).then(() => console.log('tarot pages', B.count()));
