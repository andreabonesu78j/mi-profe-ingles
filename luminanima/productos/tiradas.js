// Producto de pago: «30 tiradas de tarot» → out/tiradas-tarot.pdf
// Card art: Pamela Colman Smith (1909), public domain, with the Luminanima frame (assets/cards).
const fs = require('fs');
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps } = require('./bookkit');

const CARDS = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'lumia-app', 'data', 'cards-live.json'), 'utf8'));
const files = fs.readdirSync(path.join(__dirname, 'assets', 'cards'));
const card = (slug) => CARDS.find((c) => c.slug === slug);
const img = (c) => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'assets', 'cards', files.find((x) => x.startsWith(String(c.id).padStart(2, '0') + '-')))).toString('base64');

// Icon: three fanned cards; outline only when it is a big watermark.
function fan(size = 60, halo = false) {
  const big = size >= 400;
  const c = (rot, fill) => `<rect x="36" y="16" width="28" height="46" rx="3.5" transform="rotate(${rot} 50 80)" ${big ? 'fill="none" stroke="#d6af5b" stroke-width="1.4"' : `fill="${fill}" stroke="#d6af5b" stroke-width="1.6"`}/>`;
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><radialGradient id="fh" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient>
  <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e9d39a"/></linearGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#fh)"/>' : ''}
  ${c(-24, '#3d3060')}${c(24, '#3d3060')}${c(0, 'url(#fg)')}
  <path d="M50 30l2.6 6 6.4.6-4.8 4.2 1.4 6.2L50 43.8 44.4 47l1.4-6.2-4.8-4.2 6.4-.6z" fill="${big ? 'none' : '#2b2140'}" stroke="${big ? '#d6af5b' : 'none'}" stroke-width="1.2"/></svg>`;
}

// Spread diagram. pos: [gx, gy, rotated?] in card units; s: scale.
const spread = (pos, s = 1) => {
  const W = 14 * s, H = 22.5 * s, GX = 18 * s, GY = 26 * s;
  const xs = pos.map((p) => p[0] * GX), ys = pos.map((p) => p[1] * GY);
  const mx = Math.min(...xs), my = Math.min(...ys);
  const w = Math.max(...xs) - mx + W + 6, h = Math.max(...ys) - my + H + 6;
  return `<div style="position:relative;width:${w}mm;height:${h}mm;margin:2mm auto 3mm">${pos.map(([x, y, r], i) => `<div style="position:absolute;left:${x * GX - mx + 3}mm;top:${y * GY - my + 3}mm;width:${W}mm;height:${H}mm;border-radius:${1.6 * s}mm;background:linear-gradient(160deg,#2b2140,#4a3a73);border:.4mm solid #d6af5b;color:#e2c47c;display:grid;place-items:center;font-family:Literata;font-size:${s < 0.8 ? 10 : 13}pt;${r ? 'transform:rotate(90deg);z-index:2' : ''}">${i + 1}</div>`).join('')}</div>`;
};
const row = (n, y = 0) => Array.from({ length: n }, (_, i) => [i, y]);

// [título, cuándo, posiciones[], significados[], consejo, escala]
const SECTIONS = [
  ['Amor y relaciones', 'Para entender cómo quieres y cómo te quieren.', [
    ['Tú, yo, nosotros', 'Para mirar una relación con cariño y sin juicios.', row(3), ['Lo que aporto yo', 'Lo que aporta la otra persona, tal como la percibo', 'Lo que estamos creando juntos'], 'Esta tirada no lee la mente de nadie: habla de tu mirada. Lo que descubras, convérsalo.'],
    ['Corazón que sana', 'Después de una ruptura o una decepción.', row(4), ['La herida', 'Lo que aprendí', 'Lo que suelto', 'Cómo me cuido ahora'], 'Lee despacio y con una mano en el pecho. No hay prisa para sanar.'],
    ['Amor propio', 'Cuando te tratas con dureza.', [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], ['Cómo me veo', 'Lo que no veo de mí', 'Lo que merezco', 'Cómo me hablo', 'Un gesto de cariño para hoy'], 'Escribe la carta 5 en un papel y llévalo contigo una semana.'],
    ['Abrirme al amor', 'Si quieres encontrar pareja o nuevas amistades.', row(4), ['Lo que busco', 'Lo que me frena', 'Lo que ofrezco', 'Dónde mirar'], 'Si la carta 2 te sorprende, pregúntale: «¿qué me quieres proteger?».'],
    ['Cuando discutimos', 'Para preparar una conversación difícil.', [[0, 0], [1, 0], [2, 0], [0.5, 1], [1.5, 1]], ['El problema', 'Mi parte', 'Su parte, tal como yo la veo', 'Lo que nos une', 'Un paso para hablar'], 'Usa la carta 5 como primera frase de la conversación. Si hay miedo o violencia, la tirada no basta: pide ayuda.'],
    ['Amistad', 'Para cuidar a tus amigas y amigos.', row(3), ['Lo que nos da esta amistad', 'Lo que necesita ahora', 'Cómo cuidarla'], 'Una buena idea: haced la tirada juntos y comparad lo que veis.'],
  ]],
  ['Trabajo y dinero', 'Para tus proyectos, tu vocación y tu relación con el dinero.', [
    ['Nuevo proyecto', 'Antes de lanzarte a algo nuevo.', [[0, 0], [1, 0], [2, 0], [3, 0], [1.5, 1]], ['La idea', 'Mis fortalezas', 'El obstáculo', 'El recurso que tengo', 'El primer paso'], 'Pon fecha al primer paso antes de recoger las cartas.'],
    ['Mi vocación', 'Si no sabes a qué dedicarte o quieres cambiar.', [[1, 0], [0, 1], [2, 1], [1, 2]], ['Lo que me apasiona', 'Lo que se me da bien', 'Lo que el mundo necesita', 'Por lo que me pueden pagar'], 'Busca lo que tienen en común las cuatro cartas: ahí suele estar tu camino.'],
    ['Mi relación con el dinero', 'Para revisar creencias y hábitos.', row(4), ['Lo que creo sobre el dinero', 'Mi hábito', 'Lo que me bloquea', 'Lo que me ayuda'], 'El tarot no es un asesor financiero: úsalo para reflexionar, y para decisiones importantes consulta a un profesional.'],
    ['Antes de una entrevista o un examen', 'La noche antes o esa mañana.', row(3), ['Cómo llego', 'Lo que debo mostrar', 'Lo que me tranquiliza'], 'Saca la carta 3 de la baraja y mírala justo antes de entrar, o hazle una foto.'],
    ['Mi lugar en el equipo', 'Cuando trabajas con otras personas.', row(3), ['Mi papel', 'Lo que aporto', 'Lo que puedo mejorar'], 'Lee la carta 3 como una oportunidad, no como una crítica.'],
  ]],
  ['Decisiones', 'Para cuando no sabes qué camino elegir.', [
    ['Dos caminos', 'Para elegir entre dos opciones.', [[1.5, 0], [0, 1], [0, 2], [0, 3], [3, 1], [3, 2], [3, 3]], ['La situación', 'Camino A: lo que me da', 'Camino A: lo que me cuesta', 'Camino A: adónde me lleva', 'Camino B: lo que me da', 'Camino B: lo que me cuesta', 'Camino B: adónde me lleva'], 'Fíjate en qué columna te alegra más mirar. Tu cuerpo también responde.', 0.8],
    ['A favor, en contra', 'Para una pregunta de sí o no.', row(3), ['A favor', 'En contra', 'Lo que necesito saber'], 'La carta 3 suele ser la más importante: a veces la pregunta era otra.'],
    ['Lo que no veo', 'Cuando sientes que te falta información.', row(3), ['Lo que está a la vista', 'Lo que está oculto', 'Lo que me conviene'], 'Si la carta 2 te inquieta, busca datos reales antes de decidir.'],
    ['Quedarme o irme', 'Ante un trabajo, una casa o una relación.', [[0, 0], [1, 0], [0, 1], [1, 1]], ['Lo que me retiene', 'Lo que me llama', 'Mi miedo', 'El consejo'], 'No decidas el mismo día. Deja pasar una noche y vuelve a mirar las cartas.'],
  ]],
  ['Autoconocimiento', 'Para mirarte por dentro.', [
    ['Luz y sombra', 'Una tirada corta y profunda.', row(2), ['Mi luz', 'Mi sombra'], 'Pregúntate qué regalo esconde tu sombra.'],
    ['Los cuatro elementos', 'Para ver qué área necesita atención.', [[1, 0], [0, 1], [2, 1], [1, 2]], ['Fuego: mi energía y mis ganas', 'Agua: mis emociones', 'Aire: mis pensamientos', 'Tierra: mi cuerpo y lo práctico'], 'La carta que menos te guste señala el elemento que más cuidado pide.'],
    ['Mi niña o mi niño interior', 'Para reconectar con quien fuiste.', row(3), ['Lo que sentía de pequeño o pequeña', 'Lo que necesita hoy', 'Cómo puedo dárselo'], 'Si aparecen recuerdos dolorosos, sé suave contigo y busca acompañamiento si lo necesitas.'],
    ['Los siete chakras', 'Para un repaso de cuerpo y energía.', [[0, 6], [0.9, 5], [0, 4], [0.9, 3], [0, 2], [0.9, 1], [0, 0]], ['Raíz: seguridad', 'Sacro: placer y creatividad', 'Plexo solar: confianza', 'Corazón: amor', 'Garganta: expresión', 'Tercer ojo: intuición', 'Corona: sentido'], 'Lee de abajo arriba, como sube la energía. Es simbolismo, no un diagnóstico de salud.', 0.55],
    ['El espejo', 'Cuando quieres conocerte mejor.', [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], ['Cómo me ven', 'Cómo me veo', 'Quién soy en el fondo', 'Lo que escondo', 'Lo que quiero mostrar'], 'Compara las cartas 1 y 2: ¿qué distancia hay entre ellas?'],
    ['Desbloquear', 'Cuando sientes que no avanzas.', row(3), ['Lo que me bloquea', 'De dónde viene', 'Cómo desbloquearlo'], 'Haz hoy algo pequeño inspirado en la carta 3.'],
  ]],
  ['Ciclos y fechas especiales', 'Para acompañar la luna, las estaciones y tus aniversarios.', [
    ['Luna llena', 'En la noche de luna llena.', [[1, 0], [0, 1], [2, 1], [1, 2]], ['Lo que culmina', 'Lo que suelto', 'Lo que celebro', 'Lo que agradezco'], 'Encaja con el ritual de luna llena de luminanima.com.'],
    ['Mi cumpleaños', 'En tu día o la semana de tu cumpleaños.', [[0, 0], [1, 0], [2, 0], [0.5, 1], [1.5, 1]], ['El año que dejo', 'Lo que aprendí', 'El tema de mi nuevo año', 'Mi reto', 'Mi regalo'], 'Guarda esta página y vuelve a leerla en tu próximo cumpleaños.'],
    ['El año que empieza', 'En Año Nuevo, para los doce meses.', [...Array.from({ length: 12 }, (_, i) => [3 + 3.1 * Math.sin((i * Math.PI) / 6), 2.6 - 2.6 * Math.cos((i * Math.PI) / 6)]), [3, 2.6]], ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre', 'El tema del año (centro)'], 'Haz una foto a la tirada y mira la carta de cada mes al empezarlo.', 0.5],
    ['Mi semana', 'El domingo por la noche.', row(7), ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'], 'Lee cada carta por la mañana de su día, no todas a la vez.', 0.62],
    ['Equinoccio', 'En los equinoccios de marzo o septiembre: equilibrio.', row(3), ['Lo que está en equilibrio', 'Lo que pide equilibrarse', 'Lo que planto para la nueva estación'], 'Hazla al aire libre si puedes, con luz natural.'],
    ['Solsticio', 'En los solsticios de junio o diciembre: luz y oscuridad.', row(3), ['Lo que guarda mi oscuridad', 'Mi luz interior', 'Lo que renace'], 'Enciende una vela, siempre vigilada, mientras lees.'],
    ['Mis ancestros', 'En noviembre o en una fecha familiar.', row(3), ['Lo que heredo', 'Lo que agradezco', 'Lo que elijo transformar'], 'Pon una foto familiar junto a las cartas si te ayuda.'],
  ]],
  ['Las clásicas', 'Dos tiradas tradicionales para lecturas largas.', [
    ['La cruz celta', 'La tirada más conocida, para lecturas profundas.', [[1, 1], [1, 1, true], [1, 2], [0, 1], [1, 0], [2, 1], [3.4, 3], [3.4, 2], [3.4, 1], [3.4, 0]], ['La situación', 'Lo que la cruza: el reto', 'La base, lo que hay debajo', 'El pasado reciente', 'Lo que está por encima: mi objetivo', 'El futuro próximo', 'Yo en esta situación', 'Mi entorno', 'Esperanzas y miedos', 'Hacia dónde va todo'], 'No intentes leerla de golpe. Lee primero la cruz (1 a 6) y luego la columna (7 a 10).', 0.7],
    ['La herradura', 'Para una situación con varias capas.', [[0, 0], [0.6, 1], [1.6, 1.7], [3, 2], [4.4, 1.7], [5.4, 1], [6, 0]], ['El pasado', 'El presente', 'Lo que viene', 'El consejo', 'El entorno', 'Los obstáculos', 'El resultado probable'], 'Recuerda que «resultado» es solo hacia dónde va todo si nada cambia. Tú puedes cambiar.', 0.62],
  ]],
];

const B = book('30 tiradas de tarot · Luminanima', fan, 3900);
const { page, head, divider } = B;
const total = SECTIONS.reduce((a, s) => a + s[2].length, 0);

/* ---------- Apertura ---------- */
const coverCards = ['la-estrella', 'la-luna', 'el-sol'].map(card);
page('dark', `
  <div class="center" style="margin-top:22mm;display:flex;justify-content:center;gap:5mm">${coverCards.map((c, i) => `<img src="${img(c)}" style="width:44mm;border-radius:2mm;box-shadow:0 3mm 6mm rgba(0,0,0,.45);transform:rotate(${(i - 1) * 7}deg) translateY(${i === 1 ? -4 : 3}mm)">`).join('')}</div>
  <div class="center" style="margin-top:14mm">
    <div class="kicker">Guía imprimible · Luminanima</div>
    <h1 style="font-size:46pt">${total} <em style="font-style:italic">tiradas de tarot</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">Para el amor, el trabajo, las decisiones y las fechas especiales</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Cada tirada con su esquema, el sentido de cada posición,<br>un consejo para leerla y espacio para escribir</p>
  </div>`, 3901);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Una buena pregunta, una buena tirada</h2>
  <p>Cuando ya conoces un poco las cartas, lo que más cambia una lectura es la <b>tirada</b>: el lugar que ocupa cada carta y la pregunta que responde. Aquí tienes ${total} tiradas para los temas que más nos importan, desde una tirada de dos cartas hasta la cruz celta.</p>
  <p>Funcionan con cualquier baraja de tarot. Si aún estás aprendiendo los significados, tienes las 78 cartas gratis en luminanima.com y en nuestro <b>Cuaderno de Tarot para principiantes</b>.</p>
  <p>Usamos el tarot para <b>reflexionar</b>, no para adivinar el futuro ni tomar decisiones médicas, legales o económicas. Las cartas te ayudan a ver tu situación desde otro ángulo; la decisión siempre es tuya.</p>
  <div class="orn">${fan(16)}</div>
  <h3>Qué encontrarás</h3>
  ${dots(SECTIONS.map(([t, d, list]) => `<b>${t}</b> (${list.length} tiradas): ${d.charAt(0).toLowerCase() + d.slice(1)}`))}
  <div class="box gold" style="margin-top:4mm"><b>Con respeto:</b> no uses el tarot para vigilar a otra persona ni para decidir por ella. Si te preocupa alguien, la mejor tirada es una conversación.</div>`);

let pg = 6;
const tocItems = [['Cómo usar esta guía', 'pág. 4'], ['Una lectura de ejemplo', 'pág. 5']];
SECTIONS.forEach(([t, , list]) => { pg++; tocItems.push([t, `págs. ${pg + 1}-${pg + list.length}`]); pg += list.length; });
tocItems.push(['Mis lecturas', `pág. ${pg + 2}`]);
B.toc(tocItems);

page('light', `
  ${head('Antes de empezar', 'Cómo usar esta guía', 'Cinco pasos que sirven para todas las tiradas.')}
  ${steps([['Elige la tirada ', 'según tu pregunta. Si dudas, empieza por una de tres cartas.'], ['Prepara el momento. ', 'Un lugar tranquilo, la baraja en las manos y tres respiraciones.'], ['Baraja pensando en tu pregunta ', 'y corta el mazo con la mano izquierda, como manda la tradición, o como te salga.'], ['Coloca las cartas en orden, ', 'siguiendo los números del esquema, boca abajo. Dales la vuelta una a una.'], ['Lee primero la imagen, luego el significado. ', '¿Qué ves? ¿Qué sientes? Después, une cada carta con el sentido de su posición.']])}
  <h3>Para leer mejor</h3>
  ${dots(['<b>Mira el conjunto:</b> ¿hay muchos Arcanos Mayores? Es un tema importante. ¿Muchas copas? Emociones. ¿Muchas espadas? Pensamientos o conflictos.', '<b>Busca la historia:</b> lee las cartas en voz alta como si contaras un cuento.', '<b>Las invertidas</b> puedes leerlas como energía bloqueada o interior, o darles la vuelta: las dos formas valen.', '<b>Escribe siempre.</b> Lo que hoy no entiendes, dentro de un mes puede tener todo el sentido.'])}
  <div class="box gold"><b>Una regla de oro:</b> no repitas la misma pregunta varias veces seguidas buscando otra respuesta. Si no te gusta lo que salió, pregúntate por qué.</div>`);

const ex = [['el-ermitano', 'Lo que me bloquea', 'El Ermitaño habla de aislamiento: quizá llevo tiempo dándole vueltas sola o solo, sin pedir opinión.'], ['cinco-de-copas', 'De dónde viene', 'El Cinco de Copas mira lo que se perdió y no ve las dos copas que siguen en pie: un proyecto anterior que salió mal y todavía pesa.'], ['la-estrella', 'Cómo desbloquearlo', 'La Estrella trae esperanza y calma. Volver a confiar, compartir mi idea con alguien de confianza y darme tiempo.']].map(([s, p, t]) => [card(s), p, t]);
page('light', `
  ${head('Ejemplo', 'Una lectura de ejemplo', 'Tirada «Desbloquear», para la pregunta: «¿Por qué no termino de lanzar mi proyecto?»')}
  <div style="display:flex;justify-content:center;gap:8mm;margin:4mm 0 5mm">${ex.map(([c, p], i) => `<div style="text-align:center;width:40mm"><img src="${img(c)}" style="width:36mm;border-radius:1.6mm;box-shadow:0 1.5mm 3mm rgba(43,33,64,.3)"><div class="kicker" style="margin:2mm 0 0">${i + 1} · ${esc(p)}</div><div style="font-family:Literata;font-size:11pt">${esc(c.name)}</div></div>`).join('')}</div>
  ${ex.map(([c, p, t], i) => `<p style="margin:2mm 0"><b>${i + 1}. ${esc(p)}.</b> ${esc(t)}</p>`).join('')}
  <div class="box gold"><b>La historia completa:</b> me he encerrado con mi proyecto porque todavía me duele lo que salió mal la otra vez. La salida es volver a confiar y abrirme: esta semana se lo enseño a una amiga.</div>
  <p class="muted" style="font-size:8.6pt">Ilustraciones de Pamela Colman Smith (1909), dominio público.</p>
  <h3>Ahora tú: mi primera pregunta</h3>${lines(4, 'tight')}`);

/* ---------- Tiradas ---------- */
let num = 0;
SECTIONS.forEach(([title, sub, list], si) => {
  divider(`Parte ${si + 1}`, title, sub);
  list.forEach(([t, when, pos, mean, tip, sc]) => {
    num++;
    const n = pos.length;
    const many = n >= 7;
    const ys = pos.map((q) => q[1]);
    const tall = Math.max(...ys) - Math.min(...ys) >= 2;
    sc = sc || (tall ? 0.8 : 1);
    page('light', `
      ${head(`Tirada ${num} · ${n} carta${n > 1 ? 's' : ''}`, t, when)}
      ${spread(pos, sc)}
      <div style="${many ? 'columns:2;column-gap:8mm;' : ''}font-size:9.8pt">${mean.map((m, i) => `<div style="break-inside:avoid;margin-bottom:${many ? 1.4 : 2}mm"><b>${i + 1}.</b> ${esc(m)}${many ? '' : lines(n <= 3 ? 3 : n === 4 ? 2 : 1, 'tight')}</div>`).join('')}</div>
      <div class="box gold" style="font-size:9.4pt;margin-top:3mm"><b>Consejo:</b> ${esc(tip)}</div>
      ${many ? `<h3>Mi lectura</h3>${lines(n >= 10 ? 7 : Math.max(...ys) - Math.min(...ys) >= 3 ? 5 : 10, 'tight')}` : `<h3>La historia que cuentan juntas</h3>${lines(n <= 2 ? 8 : n <= 3 ? 4 : tall ? 4 : 3, 'tight')}`}`);
  });
});

for (let p = 0; p < 2; p++) {
  page('light', `
    ${head('Registro', 'Mis lecturas', 'Una fila por lectura. Vuelve a ellas pasado un tiempo.')}
    <table style="font-size:8.8pt;margin-top:2mm">
      <tr style="background:#f6ecd5"><th style="padding:1.8mm;width:18mm">Fecha</th><th style="padding:1.8mm;width:30mm">Tirada</th><th style="padding:1.8mm;width:46mm">Pregunta y cartas</th><th style="padding:1.8mm">Lo que entendí · lo que pasó</th></tr>
      ${('<tr style="height:21mm">' + '<td style="border-bottom:.2mm solid #e8dfc8;border-left:.2mm solid #f0e8d4"></td>'.repeat(4) + '</tr>').repeat(10)}
    </table>`);
}

B.closing('Cada tirada,<br><em>una conversación contigo.</em>', 'Saca tu carta del día gratis, prueba la app Lumia Tarot y descubre más guías en');
L.toPdf(L.doc('30 tiradas de tarot', B.P), path.join(__dirname, 'out', 'tiradas-tarot.pdf')).then(() => console.log('tir pages', B.count(), 'spreads', total));
