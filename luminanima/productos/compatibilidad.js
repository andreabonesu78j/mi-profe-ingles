// Producto de pago: «Compatibilidad entre signos» → out/compatibilidad-signos.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps } = require('./bookkit');
const { SIGNS, EL, g, wheel } = require('./astrokit');
const C = require('./compat-data');

const DIST = [
  ['Mismo signo', 'Os reconocéis al instante: compartís forma de ser, virtudes y también defectos.'],
  ['Signos vecinos', 'Muy distintos aunque estéis al lado: uno aprende del otro lo que le falta.'],
  ['Sextil (a dos signos)', 'Elementos que se ayudan: amistad, complicidad y conversación fácil.'],
  ['Cuadratura (a tres signos)', 'Tensión que mueve: mucha química y roces que, bien llevados, os hacen crecer.'],
  ['Trígono (a cuatro signos)', 'Mismo elemento: armonía natural, os entendéis sin explicaros.'],
  ['Quincuncio (a cinco signos)', 'Una relación de ajustes: os atrae lo desconocido y necesitáis paciencia.'],
  ['Oposición (signos opuestos)', 'Los polos se atraen: os completáis y os reflejáis el uno en el otro.'],
];
const PLAN = {
  'Fuego-Fuego': 'una escapada improvisada, un deporte nuevo o un concierto donde gastar energía juntos.',
  'Tierra-Tierra': 'cocinar algo especial sin prisa, un mercado de productores o una tarde de spa en casa.',
  'Aire-Aire': 'una exposición, un curso juntos o una cena larga con conversación sin móviles.',
  'Agua-Agua': 'una noche de película y mantas, un paseo junto al mar o un río, o escribiros cartas.',
  'Aire-Fuego': 'un viaje a una ciudad que no conozcáis, un juego de mesa con risa o un plan de última hora.',
  'Agua-Tierra': 'cuidar plantas o un huerto, una comida casera o un fin de semana en una casa rural.',
  'Fuego-Tierra': 'una ruta de senderismo con buena comida al final, o un proyecto manual para casa.',
  'Agua-Aire': 'un taller de arte, un lugar con música en directo o una noche de preguntas profundas.',
  'Agua-Fuego': 'un baile, un baño en el mar o una cena a la luz de las velas con música que os emocione.',
  'Aire-Tierra': 'una visita a un museo y luego un buen restaurante, o planificar juntos un sueño concreto.',
};
const plan = (a, b) => PLAN[[a.element, b.element].sort().join('-')];
const dist = (a, b) => { const d = Math.abs(a - b); return Math.min(d, 12 - d); };

const PAIRS = [];
SIGNS.forEach((a, i) => SIGNS.forEach((b, j) => { if (j >= i) PAIRS.push([a, b, C[`${a.slug}-${b.slug}`]]); }));
if (PAIRS.some((p) => !p[2])) throw new Error('missing pair text');

const B = book('Compatibilidad entre signos · Luminanima', wheel, 7300);
const { page, head, divider } = B;
const G = (s, size) => `<span style="font-family:'DejaVu Sans',sans-serif;font-size:${size}pt;color:${EL[s.element]};line-height:1">${s.glyph}\uFE0E</span>`;

page('dark', `
  <div class="center" style="margin-top:26mm">${wheel(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Guía del amor · Luminanima</div>
    <h1 style="font-size:42pt">Compatibilidad <em style="font-style:italic">entre signos</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">Las 78 parejas del zodiaco</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Lo que os une, vuestro reto y la clave para entenderos,<br>con páginas para escribir sobre vuestra relación</p>
  </div>`, 7301);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>No hay parejas imposibles</h2>
  <p>En esta guía encontrarás las 78 combinaciones posibles entre los doce signos: qué os atrae, dónde soléis chocar y qué os ayuda a entenderos. Sirve para el amor, pero también para la amistad, la familia y el trabajo.</p>
  <p>La compatibilidad astrológica es un lenguaje para conoceros mejor, no un veredicto. Dos personas de signos «difíciles» pueden construir una relación preciosa, y dos signos «ideales» pueden no entenderse. Lo que más cuenta es el respeto, la comunicación y lo que elegís construir juntos.</p>
  <div class="orn">${wheel(16)}</div>
  ${steps([
    ['Busca vuestra pareja de signos', 'Usa el índice de la página siguiente.'],
    ['Lee también vuestras Lunas y Venus', 'La Luna habla de lo que necesitáis emocionalmente y Venus de cómo amáis. Calculad vuestras cartas gratis en luminanima.com.'],
    ['Escribid juntos', 'Al final tenéis páginas para hablar de vuestra relación.'],
  ])}
  <div class="box gold" style="margin-top:4mm"><b>Importante:</b> ninguna combinación justifica una relación que te hace daño. Si sientes miedo, control o falta de respeto, busca apoyo: tu bienestar es lo primero.</div>`);

page('light', `
  ${head('Las claves', 'Índice de parejas', 'Busca la fila de un signo y la columna del otro: el número es la página.')}
  <table style="width:100%;border-collapse:collapse;font-size:9pt;text-align:center;margin-top:3mm">
    <tr><td></td>${SIGNS.map((s) => `<td style="padding:1.2mm 0">${G(s, 13)}</td>`).join('')}</tr>
    ${SIGNS.map((a, i) => `<tr style="border-top:.2mm solid #e8dfc8"><td style="text-align:left;padding:1.6mm 0;white-space:nowrap">${G(a, 11)} ${a.name}</td>${SIGNS.map((b, j) => `<td style="padding:1.6mm 0">__P_${Math.min(i, j)}_${Math.max(i, j)}__</td>`).join('')}</tr>`).join('')}
  </table>
  <h3>La distancia entre vuestros signos</h3>
  <div style="font-size:9.6pt">${dots(DIST.map(([a, b]) => `<b>${a}</b>: ${b}`))}</div>`);

page('light', `
  ${head('Las claves', 'Los elementos en el amor', 'Cada elemento ama a su manera.')}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-top:3mm">
    ${[['Fuego', 'Aries, Leo, Sagitario', 'Ama con entusiasmo y pasión. Necesita admiración, aventura y libertad. Demuestra su amor con planes y energía.'],
      ['Tierra', 'Tauro, Virgo, Capricornio', 'Ama con hechos y constancia. Necesita seguridad, lealtad y tiempo. Demuestra su amor cuidando y resolviendo.'],
      ['Aire', 'Géminis, Libra, Acuario', 'Ama con palabras e ideas. Necesita conversación, espacio y complicidad. Demuestra su amor compartiendo su mundo.'],
      ['Agua', 'Cáncer, Escorpio, Piscis', 'Ama con el corazón entero. Necesita intimidad, ternura y confianza. Demuestra su amor intuyendo lo que sientes.']].map(([n, s, t]) => `<div class="box" style="border-top:1.4mm solid ${EL[n]}"><h3 style="margin:0 0 1mm;color:${EL[n]}">${n}</h3><div class="kicker" style="margin:0 0 2mm">${s}</div><p style="font-size:10pt;margin:0">${t}</p></div>`).join('')}
  </div>
  ${dots([
    '<b>Fuego + Aire</b>: chispa y conversación. <b>Tierra + Agua</b>: ternura y estabilidad.',
    '<b>Fuego + Tierra</b>: impulso y constancia; paciencia mutua. <b>Aire + Agua</b>: mente y corazón; sentirse comprendidos.',
    '<b>Fuego + Agua</b>: vapor, mucha intensidad. <b>Tierra + Aire</b>: ideas que se construyen.',
  ])}
  <h3>¿Cómo amo yo? ¿Cómo ama la persona que quiero?</h3>${lines(5, 'tight')}`);

divider('Las 78 parejas', 'Signo con signo', 'Lo que os une, vuestro reto y la clave para entenderos.');

const pageOf = {};
for (let k = 0; k < PAIRS.length; k += 3) {
  const chunk = PAIRS.slice(k, k + 3);
  const pnum = B.count() + 1;
  chunk.forEach(([a, b]) => { pageOf[`${SIGNS.indexOf(a)}_${SIGNS.indexOf(b)}`] = pnum; });
  page('light', chunk.map(([a, b, t]) => {
    const d = dist(SIGNS.indexOf(a), SIGNS.indexOf(b));
    return `<div style="margin-bottom:7mm;padding-bottom:6mm;border-bottom:.2mm solid #e8dfc8">
      <div style="display:flex;align-items:center;gap:3mm">${G(a, 22)}<span style="font-family:Literata;font-size:17pt">${a.name} <span class="muted">y</span> ${b.name}</span>${a !== b ? G(b, 22) : ''}
      <span class="kicker" style="margin:0 0 0 auto">${DIST[d][0]}</span></div>
      <p style="font-size:11pt;margin:2.5mm 0 1.4mm"><b>Lo que os une.</b> ${esc(t[0])}</p>
      <p style="font-size:11pt;margin:0 0 1.4mm"><b>Vuestro reto.</b> ${esc(t[1])}</p>
      <p style="font-size:11pt;margin:0 0 1.4mm">${'<b>Un plan para vosotros:</b> ' + plan(a, b)}</p>
      <p style="font-size:11.6pt;margin:0;font-family:Literata;font-style:italic;color:#8a6a2a">La clave: ${esc(t[2])}</p>
      <p class="muted" style="font-size:8.6pt;margin:2.5mm 0 0">Mis notas sobre una persona de este signo:</p>${lines(2, 'tight')}</div>`;
  }).join(''));
}
// fill the index numbers
B.P.forEach((html, i) => { B.P[i] = html.replace(/__P_(\d+)_(\d+)__/g, (_, x, y) => pageOf[`${x}_${y}`] || ''); });

divider('Vuestra relación', 'Escribid juntos', 'Unas páginas para conoceros mejor, a solas o en pareja.');

page('light', `
  ${head('Vuestra relación', 'Nuestras cartas', 'Rellenad lo que sepáis. Si no conocéis la Luna o Venus, calculadlas gratis en luminanima.com.')}
  <table style="width:100%;border-collapse:collapse;font-size:10pt;margin-top:3mm">
    <tr style="color:#8a6a2a;font-size:8pt;text-transform:uppercase;letter-spacing:.08em"><td></td><td>Yo</td><td>Tú</td></tr>
    ${['Sol', 'Luna', 'Ascendente', 'Venus', 'Marte'].map((x) => `<tr style="border-top:.2mm solid #d9cba8"><td style="height:11mm;width:30%"><b>${x}</b></td><td></td><td></td></tr>`).join('')}
  </table>
  ${['Lo que más admiro de ti', 'Lo que me hace sentir querida o querido', 'Cuando discutimos, yo suelo…'].map((q) => `<h3 style="margin:4mm 0 0">${q}</h3>${lines(3, 'tight')}`).join('')}`);

page('light', `
  ${head('Vuestra relación', 'Nuestros acuerdos', 'Escribid juntos lo que queréis cuidar.')}
  ${['Lo que nos une', 'Nuestro reto como pareja', 'Cómo queremos resolver los desacuerdos', 'Algo que queremos vivir juntos este año', 'Nuestra frase de pareja'].map((q) => `<h3 style="margin:4mm 0 0">${q}</h3>${lines(3, 'tight')}`).join('')}`);

B.closing('El amor<br><em>se construye</em>', 'Calculad gratis vuestras cartas natales, con Luna, Venus y ascendente, en');
L.toPdf(L.doc('Compatibilidad entre signos', B.P), path.join(__dirname, 'out', 'compatibilidad-signos.pdf')).then(() => console.log('compat pages', B.count()));
