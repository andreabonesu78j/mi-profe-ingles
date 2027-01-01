// Producto de pago: «Diario de Gratitud: 90 días para mirar lo bueno» → out/diario-gratitud-90.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps } = require('./bookkit');

function heart(size = 60, halo = false) {
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#d6af5b"/></linearGradient>
  <radialGradient id="gh" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#gh)"/>' : ''}
  <path d="M50 84 C22 64 10 48 14 32 C18 18 38 14 50 30 C62 14 82 18 86 32 C90 48 78 64 50 84Z" fill="none" stroke="url(#gg)" stroke-width="2.2"/>
  <path d="M50 70 C36 60 28 50 30 40 C32 32 42 30 50 40 C58 30 68 32 70 40 C72 50 64 60 50 70Z" fill="none" stroke="#e7cf8f" stroke-width="1" opacity=".75"/>
  <circle cx="50" cy="50" r="3.4" fill="#fff4da"/>
  ${[[14, 12], [86, 12], [6, 62], [94, 62], [50, 2]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 1.4 : 2}" fill="#f3e2b0"/>`).join('')}</svg>`;
}

const B = book('Diario de Gratitud · Luminanima', heart, 1200);
const { page, head, divider } = B;

// 90 prompts, one per day: easy at the start, deeper as the weeks go by.
const PROMPTS = [
  'Algo que comí hoy y disfruté', 'Una persona que me hizo sonreír', 'Algo de mi casa que me hace la vida más fácil', 'Una parte de mi cuerpo que hoy me cuidó', 'Un sonido que me gusta', 'Algo que aprendí hoy', 'Un lugar donde me siento bien',
  'Alguien que me ayudó sin que se lo pidiera', 'Una canción que me acompaña', 'Algo de la naturaleza que vi hoy', 'Un objeto con historia', 'Algo que salió mejor de lo que esperaba', 'Una costumbre que me hace bien', 'Un recuerdo de la infancia',
  'Una amistad que me sostiene', 'Algo que hoy no me faltó', 'Un olor que me alegra', 'Una dificultad que me hizo más fuerte', 'Algo que hice por otra persona', 'Un descanso que me di', 'Algo que me hizo reír',
  'Una cualidad mía que valoro', 'Una persona que ya no está y me dejó algo', 'Algo que hoy fue fácil', 'Un libro, una película o una serie que me marcó', 'Algo bonito que me dijeron', 'Mi rincón favorito', 'Algo de este mes que quiero recordar',
  'Un error que me enseñó algo', 'Una tradición familiar', 'Un animal que me alegra', 'Algo que tengo ahora y antes deseaba', 'Un pequeño lujo cotidiano', 'Alguien que me inspira', 'Una decisión de la que me alegro',
  'Algo de mi trabajo o mis estudios', 'Una conversación que me hizo bien', 'La estación del año en la que estamos', 'Algo que sé hacer bien', 'Un viaje o un paseo', 'Una persona desconocida que fue amable', 'Mi cama y mi descanso',
  'Un límite que supe poner', 'Una oportunidad que tuve', 'Algo de mi barrio o mi ciudad', 'Un momento de calma de hoy', 'Una habilidad que aprendí con esfuerzo', 'Algo que me regaló mi familia', 'Un cambio que me trajo algo bueno',
  'Una comida que me recuerda a alguien', 'Algo que me hace sentir en casa', 'Mi forma de querer', 'Una puerta que se cerró y me abrió otra', 'Un abrazo', 'Algo que me sorprendió', 'Un momento de valentía', 'Mi cuerpo que se mueve',
  'Una persona que me escucha', 'Algo que hoy me dio paz', 'El agua: una ducha, un vaso, la lluvia', 'Una planta o un árbol', 'Algo que me hace sentir orgullo', 'Un consejo que me dieron', 'Mis manos y lo que hacen', 'Una casualidad bonita',
  'Algo de mi pasado que hoy agradezco', 'Una persona con la que me reconcilié', 'Algo que ya no me preocupa', 'Un talento de alguien cercano', 'Un día difícil que ya pasó', 'La luz de hoy', 'Una pregunta que me ayudó', 'Algo que me hace reír siempre',
  'Mi capacidad de empezar de nuevo', 'Un maestro o una maestra de vida', 'Algo que tengo y doy por hecho', 'Una noche de buen sueño', 'Algo que compartí', 'Un sueño que sigo teniendo', 'La gente que me quiere tal como soy',
  'Algo que hoy hice despacio', 'Un silencio que me sentó bien', 'Algo que me hizo sentir acompañada o acompañado', 'Una lección de este año', 'Una herida que está sanando', 'Mi voz y mis palabras', 'Algo que esperaba y llegó', 'Una pequeña victoria', 'La persona que soy hoy', 'Lo mejor de estos 90 días',
];
if (PROMPTS.length !== 90) throw new Error('need 90 prompts, got ' + PROMPTS.length);

const field = (label) => `<div style="flex:1;display:flex;gap:2mm;align-items:baseline;font-size:8.8pt"><span class="muted">${label}</span><span style="flex:1;border-bottom:.25mm solid #e1d6bb;height:5mm"></span></div>`;
const day = (n) => `
  <div style="border:.3mm solid #e6dcc3;border-radius:3mm;padding:4mm 5mm 3.6mm;margin-bottom:5mm;background:#fffdf8">
    <div style="display:flex;align-items:baseline;gap:3mm">
      <span style="font-family:Literata;font-size:15pt;color:#b8913f">Día ${n}</span>
      <span style="font-size:9.2pt;font-style:italic;font-family:Literata">${esc(PROMPTS[n - 1])}</span>
      <span class="muted" style="margin-left:auto;font-size:8pt">Fecha: ________</span>
    </div>
    <div style="margin-top:1.6mm">
      ${[1, 2, 3].map((i) => `<div style="display:flex;gap:2mm;align-items:flex-end;height:10mm"><span style="color:#d6af5b;font-family:Literata;font-size:11pt">${i}</span><span style="flex:1;border-bottom:.25mm solid #e1d6bb"></span></div>`).join('')}
    </div>
    <div style="display:flex;gap:5mm;margin-top:4mm">${field('Porque…')}</div>
    <div style="display:flex;gap:5mm;margin-top:4mm">${field('Hoy me regalo:')}${field('Cómo me siento:')}</div>
  </div>`;

const review = (m) => page('light', `
  ${head(`Revisión · días ${m * 30 - 29} a ${m * 30}`, `Mi mes ${m}`, 'Lee lo que has escrito este mes antes de responder.')}
  <h3>Lo que más se repite en mis páginas</h3>${lines(3, 'tight')}
  <h3>Tres momentos que quiero recordar</h3>${lines(3, 'tight')}
  <h3>Una persona a la que quiero dar las gracias en voz alta</h3>${lines(2, 'tight')}
  <h3>Qué ha cambiado en mí</h3>${lines(3, 'tight')}
  <h3>Mi intención para el próximo mes</h3>${lines(2, 'tight')}
  <div class="box gold" style="margin-top:3mm"><b>Un gesto:</b> escribe una nota de agradecimiento (un mensaje, una carta, un pósit) y entrégala esta semana.</div>`);

const wheel = (title, sub) => {
  const areas = ['Salud y cuerpo', 'Familia', 'Amistades', 'Amor', 'Trabajo o estudios', 'Casa', 'Tiempo para mí', 'Naturaleza'];
  const cx = 85, cy = 85, R = 72;
  const seg = areas.map((a, i) => {
    const t = (i / areas.length) * 2 * Math.PI - Math.PI / 2;
    const x = cx + Math.cos(t) * R, y = cy + Math.sin(t) * R;
    const lt = t + Math.PI / areas.length, lx = cx + Math.cos(lt) * (R + 11), ly = cy + Math.sin(lt) * (R + 11);
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#d6af5b" stroke-width=".4"/><text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" font-size="4.6" text-anchor="middle" font-family="Manrope" fill="#5b4a7a">${a}</text>`;
  }).join('');
  const rings = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((k) => `<circle cx="${cx}" cy="${cy}" r="${(R * k / 10).toFixed(1)}" fill="none" stroke="#e8dfc8" stroke-width="${k % 5 ? .25 : .5}"/>`).join('');
  return page('light', `
    ${head('Hoja', title, sub)}
    <div class="center"><svg width="150mm" height="150mm" viewBox="-12 -8 194 190">${rings}${seg}<circle cx="${cx}" cy="${cy}" r="1.4" fill="#d6af5b"/></svg></div>
    <p class="muted" style="font-size:9pt">Del centro (0) al borde (10): ¿cuánta gratitud sientes hoy en cada área? Colorea cada porción hasta tu número.</p>
    <h3>Lo que veo</h3>${lines(3, 'tight')}`);
};

/* ---------- cover and opening ---------- */
page('dark', `
  <div class="center" style="margin-top:28mm">${heart(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Diario imprimible · Luminanima</div>
    <h1 style="font-size:46pt">Diario de <em style="font-style:italic">Gratitud</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">90 días para mirar lo bueno</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Una pregunta para cada día, revisiones mensuales<br>y hojas para ver cómo cambia tu mirada</p>
  </div>`, 1201);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Lo que sí está</h2>
  <p>La mente tiene la costumbre de fijarse en lo que falta, en lo que salió mal, en lo pendiente. Es su manera de protegernos. Pero si solo miramos eso, nos perdemos la mitad de la vida: el café caliente, la llamada a tiempo, la persona que se quedó.</p>
  <p>Este diario es un entrenamiento suave para la mirada. Cinco minutos al día durante noventa días: tres cosas por las que dar las gracias, una pregunta que te ayuda a encontrarlas y un pequeño regalo para ti. Cada treinta días, una pausa para releer y ver qué ha cambiado.</p>
  <div class="orn">${heart(16)}</div>
  <h3>Cómo usar este diario</h3>
  ${dots(['<b>Imprime</b> las páginas que necesites (o todo el diario) y encuadérnalas, o úsalo en una tableta.', '<b>Elige un momento fijo:</b> al despertar o antes de dormir.', '<b>Escribe tres cosas con detalle</b>, mejor que diez de memoria.', '<b>Cada 30 días</b>, haz la revisión del mes.', '<b>¿Te saltaste un día?</b> No pasa nada: sigue en el siguiente. Esto no es un examen.'])}
  <div class="box gold" style="margin-top:5mm"><b>Una nota honesta:</b> agradecer no es negar lo difícil ni obligarte a estar bien. Si estás pasando por un momento duro, este diario puede acompañarte, pero no sustituye la ayuda de un profesional. En España puedes llamar gratis al 024 si piensas en hacerte daño.</div>`);

B.toc([
  ['Parte 1 · Antes de empezar', ''], ['Cómo escribir una buena gratitud', 'Ejemplos'], ['Mi punto de partida', 'Rueda de la gratitud'],
  ['Parte 2 · 90 días', ''], ['Días 1 a 30', 'Lo cotidiano'], ['Mi mes 1', 'Revisión'], ['Días 31 a 60', 'Las personas y yo'], ['Mi mes 2', 'Revisión'], ['Días 61 a 90', 'Mirar más hondo'], ['Mi mes 3', 'Revisión'],
  ['Parte 3 · Para siempre', ''], ['Mi rueda al final', 'Comparar'], ['Cartas de agradecimiento', 'Plantilla'], ['30 ideas y frases', 'Para días sin ideas'],
]);

divider('Parte 1', 'Antes de empezar', 'Unos minutos para preparar la mirada y ver desde dónde partes.');

page('light', `
  ${head('Antes de empezar', 'Cómo escribir una buena gratitud', 'El detalle es lo que lo cambia todo.')}
  <div class="two">
    <div><h3>Así no</h3>${dots(['Mi familia', 'La comida', 'Tener trabajo'])}</div>
    <div><h3>Así sí</h3>${dots(['Que mi hermana me llamara justo cuando lo necesitaba', 'La sopa caliente que me supo a casa', 'Que mi compañera me cubriera para salir antes'])}</div>
  </div>
  <h3>Cinco claves</h3>
  ${steps([
    ['Concreto', 'Una cosa de hoy, no una idea general.'],
    ['Con el porqué', 'Añade «porque…»: es lo que te hace sentirlo.'],
    ['Personas antes que cosas', 'Lo que alguien hizo por ti suele llegar más hondo.'],
    ['También lo pequeño', 'El rayo de sol cuenta tanto como la gran noticia.'],
    ['Siéntelo', 'Al terminar cada línea, quédate tres segundos con ella.'],
  ])}
  <div class="box" style="margin-top:4mm"><b>¿Y los días malos?</b> Esos días basta con lo básico: has respirado, has comido, has llegado al final del día. También cuenta. A veces es lo más valioso que escribirás.</div>`);

wheel('Mi punto de partida', 'Rellénala hoy, antes del día 1. La repetirás al final.');

page('light', `
  ${head('Antes de empezar', 'Mi compromiso', 'Escríbelo con tus palabras y fírmalo.')}
  <h3>¿Por qué empiezo este diario?</h3>${lines(4, 'tight')}
  <h3>¿Qué me gustaría notar dentro de 90 días?</h3>${lines(4, 'tight')}
  <h3>Mi momento del día para escribir</h3>${lines(1, 'tight')}
  <h3>Dónde guardaré el diario para verlo cada día</h3>${lines(1, 'tight')}
  <div style="margin-top:10mm;display:flex;gap:12mm">${field('Firma:')}${field('Fecha de inicio:')}</div>`);

/* ---------- 90 days, three per page, with a review every 30 ---------- */
const parts = [['Días 1 a 30', 'Lo cotidiano', 'Empezamos por lo que tienes delante: la casa, la comida, el cuerpo, el día.'], ['Días 31 a 60', 'Las personas y yo', 'Ahora miramos a quienes te acompañan, y a ti.'], ['Días 61 a 90', 'Mirar más hondo', 'Lo difícil que te enseñó, lo que está sanando, quién eres hoy.']];
parts.forEach(([k, t, s], m) => {
  divider(`Parte 2 · ${k}`, t, s);
  for (let d = m * 30 + 1; d <= m * 30 + 30; d += 3) {
    page('light', `<div style="margin-top:2mm">${day(d)}${day(d + 1)}${day(d + 2)}</div>`);
  }
  review(m + 1);
});

/* ---------- closing tools ---------- */
divider('Parte 3', 'Para siempre', 'Lo que has aprendido en estos 90 días, para llevarlo contigo.');
wheel('Mi rueda al final', 'Rellénala el día 90 y compárala con la del principio.');

page('light', `
  ${head('Plantilla', 'Carta de agradecimiento', 'Para alguien que cambió algo en tu vida. Puedes entregarla, leerla en voz alta o guardarla.')}
  <p style="font-family:Literata;font-size:13pt;margin-top:6mm">Querida / Querido ______________________:</p>
  ${lines(4, 'tight')}
  <p class="muted" style="font-size:9pt">Lo que hiciste por mí:</p>${lines(3, 'tight')}
  <p class="muted" style="font-size:9pt">Cómo cambió mi vida:</p>${lines(3, 'tight')}
  <p class="muted" style="font-size:9pt">Lo que me gustaría que supieras:</p>${lines(3, 'tight')}
  <p style="text-align:right;font-family:Literata;font-size:12pt;margin-top:4mm">Con cariño, ______________________</p>`);

page('light', `
  ${head('Para días sin ideas', '30 ideas para agradecer', 'Elige una y escríbela con detalle.')}
  <div class="two" style="font-size:9.4pt">
    <div>${dots(['Tu primer café o té', 'Una ventana con luz', 'Un mensaje inesperado', 'Tu almohada', 'Una receta familiar', 'Un árbol de tu calle', 'Tus piernas que caminan', 'Una canción antigua', 'Tu lugar del sofá', 'Una foto que te gusta', 'El olor de la lluvia', 'Una tarde sin prisa', 'Una buena noticia de otra persona', 'Llegar a tiempo', 'Un perro que te saluda'])}</div>
    <div>${dots(['Alguien que te enseñó a leer', 'Una amistad de la infancia', 'Tu capacidad de cambiar', 'Una disculpa que recibiste', 'Una disculpa que diste', 'El silencio de la noche', 'Agua caliente en la ducha', 'Un libro que te salvó', 'Un consejo de tu abuela o tu abuelo', 'Una puesta de sol', 'Una herida que ya no duele', 'Tu risa', 'Una mano que te ayudó', 'Este momento', 'Haber llegado hasta aquí'])}</div>
  </div>
  <h3 style="margin-top:5mm">Frases para empezar a escribir</h3>
  <div class="box" style="font-family:Literata;font-style:italic;font-size:11pt;line-height:1.7">Hoy agradezco que… · Me hizo bien… · No esperaba… · Gracias a ___, pude… · Me alegra haber… · Algo pequeño que me salvó el día fue…</div>`);

B.closing('Gracias por<br><em>mirar lo bueno</em>', 'Cuando termines, empieza otra vuelta: la mirada se entrena toda la vida. Para respirar, escribir y más prácticas gratis, visita');
L.toPdf(L.doc('Diario de Gratitud', B.P), path.join(__dirname, 'out', 'diario-gratitud-90.pdf')).then(() => console.log('gratitud pages', B.count()));
