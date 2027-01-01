// Producto de pago: «Tracker de Hábitos Lunar 2027» → out/tracker-habitos-lunar-2027.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines, data, localParts, moon } = L;
const { book, dots, steps } = require('./bookkit');

const MONTHS = L.MONTHS.map((m) => m[0].toUpperCase() + m.slice(1));
function cycle(size = 60, halo = false) {
  if (size >= 400) return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120"><circle cx="50" cy="50" r="42" fill="none" stroke="#d6af5b" stroke-width="1.4" stroke-dasharray="2 4"/><path d="M38 52l8 8 16-18" fill="none" stroke="#d6af5b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  // the four phases around a small circle of dots: the habit as a cycle
  const ph = [0, 0.25, 0.5, 0.75];
  const pos = [[50, 8], [92, 50], [50, 92], [8, 50]];
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><radialGradient id="hh" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#hh)"/>' : ''}
  <circle cx="50" cy="50" r="42" fill="none" stroke="#e7cf8f" stroke-width="1" stroke-dasharray="2 4"/>
  ${pos.map(([x, y], i) => `<g transform="translate(${x - 11} ${y - 11}) scale(.2)">${moon(ph[i], 110).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>`).join('')}
  <path d="M38 52l8 8 16-18" fill="none" stroke="#f3e2b0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

const B = book('Tracker de Hábitos Lunar 2027 · Luminanima', cycle, 1600);
const { page, head, divider } = B;

// Phase of each day of 2027 in Spain: {m: {d: phase}}
const PH = {};
data.phases.forEach((p) => {
  const t = localParts(p.ts, 'Europe/Madrid');
  if (t.y !== 2027) return;
  (PH[t.m] = PH[t.m] || {})[t.d] = p.phase;
});
const dim = (m) => new Date(Date.UTC(2027, m, 0)).getUTCDate();
const dow = (m, d) => 'DLMXJVS'[new Date(Date.UTC(2027, m - 1, d)).getUTCDay()];
const PNAME = ['Luna nueva', 'Cuarto creciente', 'Luna llena', 'Cuarto menguante'];

/* ---------- opening ---------- */
page('dark', `
  <div class="center" style="margin-top:28mm">${cycle(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Tracker imprimible · Luminanima</div>
    <h1 style="font-size:44pt">Tracker de <em style="font-style:italic">Hábitos</em><br>Lunar 2027</h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">Pequeños pasos al ritmo de la luna</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Una hoja para cada mes con las fases de la luna marcadas,<br>diseño de hábitos, intención de luna nueva y repaso de luna llena</p>
  </div>`, 1601);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Lo pequeño, cada día</h2>
  <p>Los cambios que duran casi nunca llegan de golpe. Llegan de algo pequeño que repites tantas veces que deja de costar: diez minutos de paseo, un vaso de agua al despertar, una página leída antes de dormir.</p>
  <p>Este tracker te ayuda a hacerlo visible. Cada mes tiene una hoja para marcar tus hábitos día a día, con las fases de la luna dibujadas encima. La luna te da un ritmo natural: en luna nueva eliges, en luna llena miras cómo vas.</p>
  <div class="orn">${cycle(16)}</div>
  <h3>Cinco ideas que funcionan</h3>
  ${steps([
    ['Empieza ridículamente pequeño', 'Mejor dos minutos todos los días que una hora una vez. Lo importante al principio es aparecer.'],
    ['Engánchalo a algo que ya haces', '«Después de poner la cafetera, estiro un minuto». La rutina de siempre te recuerda la nueva.'],
    ['Pocos a la vez', 'Entre uno y tres hábitos nuevos. El resto de la hoja puede ser para los que ya tienes.'],
    ['Nunca dos veces seguidas', 'Fallar un día es normal. Lo que importa es volver al día siguiente.'],
    ['Míralo con cariño', 'El tracker no es un examen. Es un espejo para aprender qué te ayuda y qué no.'],
  ])}`);

B.toc([
  ['Antes de empezar', ''], ['40 ideas de hábitos', ''], ['Diseña tus hábitos', ''], ['Cómo usar las hojas', ''],
  ['Los 12 meses', 'Enero a diciembre'],
  ['El año entero', ''], ['Mi año en colores', ''], ['Lo que he aprendido', ''],
]);

/* ---------- before ---------- */
divider('Parte 1', 'Antes de empezar', 'Elige pocos hábitos, hazlos pequeños y dales un lugar en tu día.');
const IDEAS = {
  'Cuerpo': ['Beber un vaso de agua al despertar', 'Caminar 10 minutos', 'Estirar 5 minutos', 'Acostarme a la misma hora', 'Fruta o verdura en cada comida', 'Subir escaleras', 'Cenar temprano y ligero'],
  'Mente': ['Leer 10 páginas', 'Escribir 3 líneas en un diario', 'Aprender una palabra en otro idioma', 'Un rato sin móvil', 'Escuchar un podcast que me enseñe algo', 'Un crucigrama o un sudoku'],
  'Calma': ['Respirar 2 minutos', 'Meditar 5 minutos', 'Tres cosas buenas del día', 'Apagar pantallas antes de dormir', 'Tomar el café sin hacer nada más', 'Pasear sin auriculares'],
  'Casa y orden': ['Hacer la cama', 'Dejar la cocina recogida', 'Ordenar 10 minutos', 'Preparar la ropa la noche antes', 'Revisar gastos del día', 'Regar las plantas', 'Sacar de casa algo que ya no uso'],
  'Personas': ['Escribir a alguien que quiero', 'Comer sin pantallas en familia', 'Decir gracias en voz alta', 'Llamar a mi madre, padre o abuelos', 'Jugar con mis hijos sin móvil', 'Dar un abrazo largo'],
  'Alma': ['Mirar el cielo un momento', 'Salir a la naturaleza', 'Encender una vela y poner una intención', 'Tirar una carta del día', 'Crear algo con las manos', 'Bailar una canción', 'Agradecer antes de dormir', 'Cuidar mi altar o rincón'],
};
page('light', `
  ${head('Ideas', '40 ideas de hábitos', 'Rodea las que te llamen. Luego elige como mucho tres para empezar.')}
  <div class="two" style="row-gap:3mm">${Object.entries(IDEAS).map(([k, v]) => `<div class="box" style="margin:0;padding:3mm 4mm"><div class="kicker" style="margin:0 0 1.4mm">${k}</div>${v.map((t) => `<div style="display:flex;gap:2.4mm;font-size:9.6pt;padding:1mm 0"><span style="flex:0 0 3.6mm;height:3.6mm;border:.3mm solid #d6af5b;border-radius:50%;margin-top:.6mm"></span>${esc(t)}</div>`).join('')}</div>`).join('')}</div>`);
page('light', `
  ${head('Diseño', 'Diseña tus hábitos', 'Una ficha para cada hábito nuevo. Cuanto más concreta, más fácil.')}
  ${[1, 2, 3].map((n) => `<div class="box" style="padding:3.2mm 5mm;margin-bottom:3.4mm">
    <div style="display:flex;gap:4mm;align-items:baseline"><span style="font-family:Literata;font-size:22pt;color:#d6af5b;line-height:1">${n}</span><div style="flex:1;font-size:9.4pt">Mi hábito: ____________________________________________</div></div>
    <div class="two" style="font-size:9pt;margin-top:2mm;row-gap:2.4mm">
      <div>Después de… <span class="muted">(algo que ya hago)</span>${lines(1, 'tight')}</div><div>Versión mínima <span class="muted">(para los días malos)</span>${lines(1, 'tight')}</div>
      <div>¿Por qué me importa?${lines(1, 'tight')}</div><div>¿Qué me lo puede impedir y qué haré?${lines(1, 'tight')}</div>
    </div></div>`).join('')}`);
page('light', `
  ${head('Instrucciones', 'Cómo usar las hojas de cada mes', 'Un minuto al día y diez minutos en cada luna nueva y llena.')}
  ${steps([
    ['En luna nueva', 'Escribe tus hábitos del mes en la columna de la izquierda y una intención corta abajo. Si quieres, ajusta los del mes anterior.'],
    ['Cada día', 'Colorea la casilla del hábito cuando lo hagas. Si haces la versión mínima, colorea la mitad.'],
    ['En luna llena', 'Mira la hoja: ¿qué está funcionando? ¿Qué necesita ser más pequeño? Escríbelo en el repaso.'],
    ['A fin de mes', 'Cuenta los días y celébralo, sea el número que sea.'],
  ])}
  <h3>Las lunas que verás en las hojas</h3>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4mm;text-align:center;margin-top:2mm">${PNAME.map((n, i) => `<div>${moon(i / 4, 46)}<div style="font-size:9pt;margin-top:1.4mm"><b>${n}</b></div><div class="muted" style="font-size:8.4pt">${['elegir y empezar', 'empujar un poco', 'mirar y celebrar', 'soltar y simplificar'][i]}</div></div>`).join('')}</div>
  <div class="box" style="margin-top:6mm">Las fases están en hora de España. En América la fecha puede ser un día antes. La luna es una ayuda para tener un ritmo, no una regla: si empiezas otro día, también vale.</div>
  <div class="box gold">Ritual de luna nueva y de luna llena, gratis en <b>luminanima.com/espiritualidad-practica/rituales</b></div>`);

/* ---------- months ---------- */
divider('Parte 2', 'Los 12 meses', 'Una hoja por mes. Colorea, cuenta y vuelve a empezar.');
for (let m = 1; m <= 12; m++) {
  const n = dim(m);
  const phs = PH[m] || {};
  const cols = `13mm repeat(31,1fr) 9mm`;
  const cell = (d) => (d > n ? '<div></div>' : `<div style="height:8.4mm;border:.25mm solid #e2d6b8;border-radius:1mm;${phs[d] === 0 ? 'background:#f1ecf9;' : phs[d] === 2 ? 'background:#fbf3df;' : ''}"></div>`);
  const list = Object.entries(phs).map(([d, p]) => `${PNAME[p]} ${d}`).join(' · ');
  page('light', `
    <div style="display:flex;align-items:baseline;justify-content:space-between"><div><div class="kicker" style="margin:0">2027</div><h2 style="margin:0">${MONTHS[m - 1]}</h2></div><div class="muted" style="font-size:8pt;text-align:right;max-width:110mm">${list}</div></div>
    <div style="display:grid;grid-template-columns:${cols};gap:.6mm;margin-top:4mm;font-size:6pt;text-align:center;color:#8a7a5a">
      <div></div>${Array.from({ length: 31 }, (_, i) => `<div style="height:5mm">${phs[i + 1] !== undefined ? moon(phs[i + 1] / 4, 15) : ''}</div>`).join('')}<div></div>
      <div></div>${Array.from({ length: 31 }, (_, i) => `<div>${i < n ? `${i + 1}<br><span style="opacity:.7">${dow(m, i + 1)}</span>` : ''}</div>`).join('')}<div style="font-size:5.6pt">Total</div>
      ${Array.from({ length: 10 }, () => `<div style="border-bottom:.25mm solid #d6af5b;height:8.4mm"></div>${Array.from({ length: 31 }, (_, i) => cell(i + 1)).join('')}<div style="border:.25mm solid #d6af5b;border-radius:1mm"></div>`).join('')}
    </div>
    <p class="muted" style="font-size:7.6pt;margin-top:1.6mm">Escribe un hábito en cada fila de la izquierda. Las casillas lilas son días de luna nueva y las doradas, de luna llena.</p>
    <div class="two" style="margin-top:2mm">
      <div class="box" style="margin:0;padding:3mm 4mm;background:#f4f0fb"><div class="kicker" style="margin:0">Luna nueva · mi intención del mes</div>${lines(5, 'tight')}</div>
      <div class="box" style="margin:0;padding:3mm 4mm;background:#fdf6e6"><div class="kicker" style="margin:0">Luna llena · cómo voy</div>${lines(5, 'tight')}</div>
    </div>
    <div class="two" style="margin-top:3mm">
      <div><div style="font-size:9pt;font-weight:600">Lo que mejor ha funcionado</div>${lines(4, 'tight')}</div>
      <div><div style="font-size:9pt;font-weight:600">Para el mes que viene</div>${lines(4, 'tight')}</div>
    </div>`);
}

/* ---------- year ---------- */
divider('Parte 3', 'El año entero', 'Para ver de un vistazo todo lo que has sembrado.');
page('light', `
  ${head('Vista anual', 'Mi año en colores', 'Colorea cada día según cómo te has sentido. Elige tus colores abajo.')}
  <div style="display:grid;grid-template-columns:10mm repeat(12,1fr);gap:.6mm;font-size:6.4pt;text-align:center;color:#8a7a5a">
    <div></div>${MONTHS.map((m) => `<div style="font-weight:600">${m.slice(0, 3)}</div>`).join('')}
    ${Array.from({ length: 31 }, (_, d) => `<div style="line-height:5.6mm">${d + 1}</div>${MONTHS.map((_, i) => (d < dim(i + 1) ? `<div style="height:5.6mm;border:.25mm solid #e2d6b8;border-radius:.8mm;${(PH[i + 1] || {})[d + 1] === 2 ? 'border-color:#d6af5b;' : ''}"></div>` : '<div></div>')).join('')}`).join('')}
  </div>
  <div style="display:flex;gap:5mm;margin-top:4mm;font-size:8.6pt;flex-wrap:wrap">${['Muy bien', 'Bien', 'Normal', 'Cansada/o', 'Triste', 'Nerviosa/o'].map((t) => `<span style="display:flex;align-items:center;gap:1.6mm"><span style="width:5mm;height:5mm;border:.3mm solid #d6af5b;border-radius:1mm"></span>${t}</span>`).join('')}</div>
  <p class="muted" style="font-size:7.8pt">Las casillas con borde dorado son las lunas llenas.</p>`);
page('light', `
  ${head('Cierre', 'Lo que he aprendido este año', 'Rellénalo en diciembre, con todas las hojas delante.')}
  <h3>Los hábitos que se han quedado conmigo</h3>${lines(4, 'tight')}
  <h3>Los que dejé, y por qué</h3>${lines(4, 'tight')}
  <h3>Lo que me ayudó a volver cuando fallaba</h3>${lines(3, 'tight')}
  <h3>El cambio que más noto en mí</h3>${lines(3, 'tight')}
  <h3>Para 2028 quiero sembrar…</h3>${lines(3, 'tight')}`);

B.closing('Paso a paso,<br><em>luna a luna</em>', 'Para rituales de luna nueva y luna llena, el calendario lunar y más prácticas gratis, visita');
L.toPdf(L.doc('Tracker de Hábitos Lunar 2027', B.P), path.join(__dirname, 'out', 'tracker-habitos-lunar-2027.pdf')).then(() => console.log('habitos pages', B.count()));
