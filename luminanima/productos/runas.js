// Producto de pago: «Las runas: guía para principiantes» → out/guia-runas.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps } = require('./bookkit');
const { RUNES, AETTIR, SPREADS } = require('./runas-data');

const glyph = (segs, size, color = '#2b2140', sw = 1.6) => `<svg width="${size * 10 / 16}" height="${size}" viewBox="-1.5 -1.5 13 19" style="display:inline-block;vertical-align:middle"><g stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" fill="none">${segs.map(([a, b, c, d]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`).join('')}</g></svg>`;
// A rune painted on a smooth stone.
const stone = (segs, w = 30, dark = true) => `<div style="flex:0 0 ${w}mm;width:${w}mm;height:${w * 1.18}mm;border-radius:46% 54% 50% 50% / 55% 50% 50% 45%;background:${dark ? 'radial-gradient(circle at 35% 28%,#5a4a82,#2b2140 70%)' : 'radial-gradient(circle at 35% 28%,#fffaf0,#e9dcc0 75%)'};display:flex;align-items:center;justify-content:center;box-shadow:inset 0 -1.2mm 2mm rgba(0,0,0,.25),0 1.2mm 2.4mm rgba(43,33,64,.25)">${glyph(segs, w * 2.1, dark ? '#e2c47c' : '#2b2140', 1.4)}</div>`;

// Icon: a stone with Ansuz on it; outline only when big.
function icon(size = 60, halo = false) {
  const big = size >= 400;
  const segs = RUNES[3][1];
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><radialGradient id="rh" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient>
  <radialGradient id="rs" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#6b5a96"/><stop offset="1" stop-color="#2b2140"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#rh)"/>' : ''}
  <path d="M50 8c22 0 38 16 38 40s-14 46-38 46S12 72 12 48 28 8 50 8z" fill="${big ? 'none' : 'url(#rs)'}" stroke="#d6af5b" stroke-width="${big ? 1.4 : 2.4}"/>
  <g transform="translate(36 24) scale(3)" stroke="${big ? '#d6af5b' : '#f3e2b0'}" stroke-width="${big ? 0.5 : 0.9}" stroke-linecap="round" fill="none">${segs.map(([a, b, c, d]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`).join('')}</g></svg>`;
}

const B = book('Las runas · Luminanima', icon, 3600);
const { page, head, divider } = B;

/* ---------- Apertura ---------- */
page('dark', `
  <div class="center" style="margin-top:22mm">${icon(220, true)}</div>
  <div class="center" style="margin-top:10mm">
    <div class="kicker">Guía imprimible · Luminanima</div>
    <h1 style="font-size:46pt">Las <em style="font-style:italic">runas</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">Guía para principiantes</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Las 24 runas del futhark antiguo, cómo hacer tus propias piedras,<br>cuatro tiradas y un diario para tus consultas</p>
    <div style="display:flex;justify-content:center;gap:5mm;margin-top:9mm;flex-wrap:wrap;max-width:150mm;margin-left:auto;margin-right:auto">${RUNES.slice(0, 8).map((r) => glyph(r[1], 30, '#e2c47c', 1.2)).join('')}</div>
  </div>`, 3601);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Letras que se convirtieron en símbolos</h2>
  <p>Las runas fueron el alfabeto de los pueblos germánicos y nórdicos. El más antiguo, el <b>futhark antiguo</b>, tiene 24 signos y se usó aproximadamente entre los siglos II y VIII. Su nombre viene de sus seis primeras letras: F, U, TH, A, R, K.</p>
  <p>Cada runa tenía un nombre con significado (ganado, sol, hielo, hogar…). A partir de esos nombres y de los antiguos poemas rúnicos, se ha desarrollado una forma moderna de usarlas para <b>reflexionar</b>: sacas una piedra, lees su mensaje y te preguntas qué te dice.</p>
  <p>Así las usamos en esta guía: como un espejo para pensar, no como un oráculo que decide por ti. No las uses para tomar decisiones médicas, legales ni económicas.</p>
  <div class="box"><b>Con respeto por su historia.</b> En el siglo XX algunas runas fueron apropiadas por movimientos de odio. Nosotros las usamos desde su origen cultural y poético, y rechazamos cualquier uso que excluya o desprecie a otras personas.</div>
  <div class="orn">${icon(16)}</div>
  <h3>Qué encontrarás</h3>
  ${dots(['<b>Primeros pasos:</b> las 24 runas de un vistazo, cómo hacer tus propias piedras y cómo consultar.', '<b>Parte 1 · Las 24 runas</b>, en sus tres familias, con su mensaje, su lado en sombra y una pregunta.', '<b>Parte 2 · Cuatro tiradas</b> con su esquema y espacio para escribir.', '<b>Parte 3 · Diario rúnico</b> para tus consultas y tu runa de cada mes.'])}`);

B.toc([
  ['Primeros pasos', ''], ['Las 24 runas de un vistazo', 'pág. 4'], ['Haz tus propias runas', 'pág. 5'], ['Cómo consultar', 'pág. 6'],
  ['Parte 1 · Las 24 runas', ''], ...AETTIR.map(([t, r], i) => [`${t} · ${r.toLowerCase()}`, `pág. ${8 + i * 5}`]),
  ['Parte 2 · Tiradas', ''], ...SPREADS.map(([t], i) => [t, `pág. ${24 + i}`]),
  ['Parte 3 · Diario rúnico', ''], ['Mis consultas', 'pág. 29'], ['Mi runa de cada mes', 'pág. 32'],
]);

page('light', `
  ${head('Primeros pasos', 'Las 24 runas de un vistazo', 'Tres familias (ættir) de ocho runas cada una.')}
  ${AETTIR.map(([t], a) => `<div class="kicker" style="margin:4mm 0 2mm">${t}</div>
    <div style="display:grid;grid-template-columns:repeat(8,1fr);gap:2mm;text-align:center">${RUNES.slice(a * 8, a * 8 + 8).map((r, i) => `<div style="border:.3mm solid #e4d6ad;border-radius:2mm;background:#fff;padding:2.5mm 0 2mm">${glyph(r[1], 46, '#2b2140', 1.5)}<div style="font-family:Literata;font-size:10pt;margin-top:1.2mm">${r[0]}</div><div class="muted" style="font-size:7.6pt">${a * 8 + i + 1} · ${r[2]}</div></div>`).join('')}</div>`).join('')}
  <div class="box gold" style="margin-top:5mm"><b>Para aprenderlas:</b> saca una runa cada mañana durante 24 días y lee solo esa. En menos de un mes las conocerás todas.</div>`);

page('light', `
  ${head('Manos a la obra', 'Haz tus propias runas', 'Las runas hechas a mano tienen algo tuyo. Elige el material que más te guste.')}
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4mm">${[['Piedras', 'Busca 24 piedras planas y lisas de un tamaño parecido en la playa o el río. Lávalas y sécalas bien.'], ['Madera', 'Corta una rama seca en rodajas de 1 cm. Lija los bordes. Pide ayuda con la sierra si no tienes práctica.'], ['Arcilla', 'Haz 24 discos de arcilla de secado al aire, graba la runa con un palillo y deja secar dos días.']].map(([t, d]) => `<div class="box" style="margin:0"><b>${t}.</b> ${d}</div>`).join('')}</div>
  <h3>Pasos</h3>
  ${steps([['Dibuja cada runa a lápiz ', 'copiándola de la página anterior.'], ['Repásala con pintura o rotulador permanente ', 'dorado, blanco o negro, según el color de tu material.'], ['Deja secar y protege ', 'con barniz al agua si quieres que duren años.'], ['Guárdalas en una bolsa de tela ', 'para sacarlas sin mirar.'], ['Estrénalas con calma: ', 'sostén cada una, di su nombre en voz alta y piensa en su significado.']])}
  <div class="box gold"><b>Seguridad:</b> usa herramientas de corte con cuidado y pide ayuda a un adulto si eres joven. Trabaja con barnices y pinturas en un lugar ventilado. Recoge piedras solo donde esté permitido y en pequeña cantidad.</div>
  <h3>Mis notas del taller</h3>${lines(2, 'tight')}`);

page('light', `
  ${head('Primeros pasos', 'Cómo consultar las runas', 'Un pequeño ritual para parar y preguntarte.')}
  ${steps([['Busca un momento tranquilo. ', 'Apaga el móvil, enciende una vela si te gusta y respira tres veces.'], ['Formula una pregunta abierta. ', 'Mejor «¿Qué necesito saber sobre…?» que «¿Va a pasar…?».'], ['Mezcla las runas en la bolsa ', 'mientras piensas en tu pregunta.'], ['Saca las runas sin mirar ', 'y colócalas según la tirada que elijas (Parte 2).'], ['Lee y escribe. ', 'Primero lo que sientes al verlas, luego su significado. Anótalo en tu diario.']])}
  <h3>Derechas y en sombra</h3>
  <p>Cuando una runa sale boca abajo o girada, se suele leer su <b>lado en sombra</b>: lo que bloquea o pide atención. No es algo malo, es una invitación a revisar. Ocho runas son iguales del derecho y del revés y no tienen lado en sombra: Gebo, Hagalaz, Isa, Jera, Eihwaz, Sowilo, Ingwaz y Dagaz.</p>
  <h3>Una runa en blanco</h3>
  <p>Algunos juegos modernos incluyen una runa en blanco. No forma parte del futhark antiguo; si la usas, léela como «lo que aún no está escrito».</p>
  <div class="box gold"><b>Recuerda:</b> las runas no deciden por ti. Te ayudan a mirar la situación desde otro ángulo. Si una lectura te inquieta, déjala reposar y vuelve otro día.</div>`);

/* ---------- 1. Las runas ---------- */
divider('Parte 1', 'Las 24 runas', 'Tres familias de ocho, en el orden del futhark antiguo.');
const runeBlock = ([name, segs, sound, lit, keys, msg, shadow, q], idx) => `
  <div style="display:flex;gap:6mm;align-items:flex-start;margin-bottom:2mm">
    ${stone(segs, 28)}
    <div style="flex:1"><div class="kicker" style="margin:0">Runa ${idx + 1} · sonido ${sound}</div><h2 style="margin:0">${name}</h2>
    <p class="muted" style="margin:.6mm 0 1.5mm;font-size:9.6pt"><i>${esc(lit)}</i> · ${esc(keys)}</p>
    <p style="margin:0;font-size:10.2pt;line-height:1.55">${esc(msg)}</p></div></div>
  <p style="margin:1.5mm 0;font-size:9.8pt"><b>${shadow ? 'En sombra.' : 'Sin lado en sombra.'}</b> ${shadow ? esc(shadow) : 'Es igual del derecho y del revés: su mensaje se lee siempre así.'}</p>
  <p style="margin:1.5mm 0 1mm;font-size:9.8pt"><b>Pregunta:</b> ${esc(q)}</p>${lines(6, 'tight')}`;
AETTIR.forEach(([t, r, d], a) => {
  page('light', `
    ${head(`Familia ${a + 1} · ${r.toLowerCase()}`, t, '')}
    <p style="font-size:10.8pt;line-height:1.6">${esc(d)}</p>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:7mm 5mm;margin-top:6mm;justify-items:center">${RUNES.slice(a * 8, a * 8 + 8).map((rn) => `<div style="text-align:center">${stone(rn[1], 26)}<div style="font-family:Literata;font-size:11pt;margin-top:2mm">${rn[0]}</div><div class="muted" style="font-size:8pt">${esc(rn[3])}</div></div>`).join('')}</div>
    <h3 style="margin-top:9mm">La runa de esta familia que más me llama</h3>${lines(4, 'tight')}
    <h3>Y la que menos entiendo todavía</h3>${lines(5, 'tight')}`);
  for (let p = 0; p < 4; p++) {
    const i = a * 8 + p * 2;
    page('light', `${runeBlock(RUNES[i], i)}<div style="height:.3mm;background:linear-gradient(90deg,transparent,#d6af5b,transparent);margin:5mm 0 4mm"></div>${runeBlock(RUNES[i + 1], i + 1)}`);
  }
});

/* ---------- 2. Tiradas ---------- */
divider('Parte 2', 'Tiradas', 'De una sola runa a los nueve mundos.');
const LAYOUT = {
  1: [[0, 0]],
  3: [[-1, 0], [0, 0], [1, 0]],
  5: [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1]],
};
SPREADS.forEach(([t, sub, st, pos]) => {
  const n = pos.length === 1 && t !== 'Una runa' ? 9 : pos.length;
  const lay = n === 9 ? Array.from({ length: 9 }, (_, i) => [(i % 3) - 1, Math.floor(i / 3) - 1]) : LAYOUT[n];
  const cell = 24;
  page('light', `
    ${head('Tirada', t, sub)}
    ${steps(st.map((x) => ['', x]))}
    <div style="position:relative;height:${n === 1 ? 40 : n === 3 ? 42 : 86}mm;margin:4mm 0">${lay.map(([x, y], i) => `<div style="position:absolute;left:calc(50% + ${x * (cell + 8)}mm - ${cell / 2}mm);top:${(n === 3 || n === 1 ? 6 : 31) + y * (cell + 6)}mm;width:${cell}mm;height:${cell * 1.18}mm;border:.4mm dashed #d6af5b;border-radius:46% 54% 50% 50% / 55% 50% 50% 45%;display:flex;align-items:center;justify-content:center;font-family:Literata;font-size:13pt;color:#8a6a2a;background:#fffaf0">${i + 1}</div>`).join('')}</div>
    ${pos.map((p, i) => `<div style="display:flex;gap:3mm;align-items:baseline;margin-top:1.6mm"><b style="flex:0 0 ${n === 9 ? 70 : 34}mm;font-size:9.6pt">${n === 9 ? '' : `${i + 1}. `}${esc(p)}</b><div style="flex:1">${lines(n === 9 ? 6 : n === 5 ? 1 : n === 3 ? 2 : 5, 'tight')}</div></div>`).join('')}`);
});

/* ---------- 3. Diario ---------- */
divider('Parte 3', 'Diario rúnico', 'Para ver qué te van diciendo con el tiempo.');
for (let p = 0; p < 3; p++) {
  page('light', `
    ${head('Diario', 'Mis consultas', 'Una fila por consulta. Vuelve a leerlas dentro de unas semanas.')}
    <table style="font-size:8.8pt;margin-top:2mm">
      <tr style="background:#f6ecd5"><th style="padding:1.8mm;width:18mm">Fecha</th><th style="padding:1.8mm;width:46mm">Pregunta</th><th style="padding:1.8mm;width:30mm">Runas</th><th style="padding:1.8mm">Lo que me dijeron · lo que pasó</th></tr>
      ${('<tr style="height:21mm">' + '<td style="border-bottom:.2mm solid #e8dfc8;border-left:.2mm solid #f0e8d4"></td>'.repeat(4) + '</tr>').repeat(10)}
    </table>`);
}
const MES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
page('light', `
  ${head('Diario', 'Mi runa de cada mes', 'El primer día de cada mes, saca una runa para acompañarte.')}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm 6mm;margin-top:3mm">${MES.map((m) => `<div style="border:.3mm solid #e4d6ad;border-radius:2.5mm;background:#fff;padding:2.4mm 3.5mm;height:30mm">
    <div style="display:flex;justify-content:space-between"><b style="font-family:Literata;font-size:11pt">${m}</b><span class="muted" style="font-size:8.4pt">Runa: ____________</span></div>${lines(3, 'tight')}</div>`).join('')}</div>`);

B.closing('Que cada piedra<br><em>te devuelva a ti.</em>', 'Para el tarot gratis, tu carta natal y más guías, visita');
L.toPdf(L.doc('Las runas', B.P), path.join(__dirname, 'out', 'guia-runas.pdf')).then(() => console.log('run pages', B.count()));
