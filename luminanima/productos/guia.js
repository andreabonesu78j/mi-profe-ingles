// Guía «Rituales Lunares» (PDF de pago). node guia.js → out/guia-rituales-lunares.pdf
const fs = require('fs');
const path = require('path');
const L = require('./lib');
const { data, esc, moon, stars, phaseRow, lines, fmt, ZONES, fullMoons, foot } = L;

const BRAND = 'Rituales Lunares · Luminanima';
const R = data.rituales;
const ORDER = ['luna-nueva', 'cuarto-creciente', 'luna-llena', 'cuarto-menguante', 'intencion'];
const FRAC = { 'luna-nueva': 0, 'cuarto-creciente': 0.25, 'luna-llena': 0.5, 'cuarto-menguante': 0.75, intencion: 0.125 };

// Extra content that is only in the paid guide.
const EXTRA = {
  'luna-nueva': {
    quick: ['Enciende una luz suave y respira hondo tres veces.', 'Escribe una sola frase que empiece por «Este mes elijo…».', 'Dobla el papel y guárdalo en tu cartera o bajo la almohada hasta la luna llena.'],
    close: 'Lo que siembro hoy lo riego cada día con pequeños pasos.',
    prompts: ['Si este mes saliera bien, ¿qué habría cambiado en mi vida?', '¿Qué pequeño paso puedo dar en las próximas 48 horas?', '¿Qué necesito dejar de hacer para que mi intención tenga espacio?'],
  },
  'cuarto-creciente': {
    quick: ['Relee la intención que escribiste en luna nueva.', 'Elige una acción de menos de diez minutos y hazla hoy.', 'Marca tu papel con una pequeña estrella: has avanzado.'],
    close: 'No necesito verlo todo claro para dar el siguiente paso.',
    prompts: ['¿Qué obstáculo ha aparecido y qué me está enseñando?', '¿A quién puedo pedir ayuda esta semana?', '¿Qué haría hoy si confiara un poco más en mí?'],
  },
  'luna-llena': {
    quick: ['Mira la luna (o imagínala) durante un minuto.', 'Di en voz baja tres cosas que agradeces de este mes.', 'Escribe una palabra que quieras soltar y rompe el papel en trozos pequeños.'],
    close: 'Agradezco lo que ha llegado y suelto lo que ya no necesito cargar.',
    prompts: ['¿Qué ha florecido desde la última luna nueva?', '¿Qué emoción se ha repetido este mes y qué me pide?', '¿Qué conversación pendiente me haría sentir más ligera o ligero?'],
  },
  'cuarto-menguante': {
    quick: ['Elige un cajón, una carpeta o una aplicación del móvil.', 'Durante diez minutos, tira, borra o regala lo que sobre.', 'Abre la ventana y respira el aire nuevo un momento.'],
    close: 'Hago espacio para que llegue lo nuevo.',
    prompts: ['¿Qué compromiso puedo cancelar sin culpa?', '¿Dónde estoy gastando energía que no me devuelve nada?', '¿Cómo quiero descansar antes de la próxima luna nueva?'],
  },
  intencion: {
    quick: ['Antes de levantarte, pon una mano en el pecho.', 'Elige una palabra para el día.', 'Repítela tres veces mientras respiras despacio.'],
    close: 'Hoy elijo cómo quiero estar, pase lo que pase fuera.',
    prompts: ['¿Qué palabra me ha acompañado más esta semana?', '¿En qué momento del día me he sentido más yo?', '¿Qué haría distinto mañana?'],
  },
};

const BONUS = [
  {
    kicker: 'Ritual extra 1', title: 'Agua de luna', frac: 0.5,
    short: 'Un vaso de agua que pasa la noche bajo la luna llena para recordarte, cada mañana, tu intención.',
    when: 'Noche de luna llena (sirve aunque esté nublado).',
    materials: ['Un tarro o vaso de cristal limpio con tapa', 'Agua del grifo o mineral', 'Un papel pequeño con una palabra'],
    steps: [
      ['Llena el tarro', 'Llénalo de agua y tápalo. Pega o pon a su lado el papel con la palabra que quieras para este ciclo.'],
      ['Déjalo bajo la luna', 'Ponlo en una ventana o balcón donde le llegue la luz de la noche. No importa si hay nubes.'],
      ['Recógelo por la mañana', 'Antes de que le dé mucho sol, guárdalo en un sitio fresco.'],
      ['Úsalo con intención', 'Riega una planta, lávate la cara o añade un poco al agua del baño, recordando tu palabra.'],
    ],
    note: 'Si quieres beberla, usa agua potable y un recipiente limpio y tapado, y tómala en uno o dos días. Si no, úsala solo para regar o para el baño.',
  },
  {
    kicker: 'Ritual extra 2', title: 'Ordenar el espacio', frac: 0.75,
    short: 'Una limpieza sencilla de casa para la fase menguante: menos cosas, más aire, más calma.',
    when: 'En cuarto menguante o cualquier día que sientas la casa pesada.',
    materials: ['Una bolsa para tirar y otra para regalar', 'Un paño húmedo', 'Tu música tranquila favorita'],
    steps: [
      ['Abre las ventanas', 'Deja que corra el aire al menos diez minutos mientras pones música.'],
      ['Elige un solo rincón', 'No intentes hacerlo todo. Una estantería, la mesita de noche o la entrada es suficiente.'],
      ['Saca, limpia, elige', 'Vacía el rincón, pasa el paño y devuelve solo lo que usas o te gusta de verdad.'],
      ['Cierra con un gesto', 'Coloca algo bonito en ese sitio: una piedra, una flor, una vela apagada. Da las gracias al espacio.'],
    ],
    note: 'Si usas incienso o hierbas, hazlo con la ventana abierta y sin dejarlos encendidos sin vigilancia.',
  },
  {
    kicker: 'Ritual extra 3', title: 'Carta a tu yo del futuro', frac: 0,
    short: 'Una carta para abrir dentro de seis lunas. Ideal en la primera luna nueva del año o cerca de tu cumpleaños.',
    when: 'En una luna nueva especial para ti.',
    materials: ['Papel bonito y un sobre', 'Bolígrafo', 'Un rato sin prisas'],
    steps: [
      ['Fecha la carta', 'Escribe la fecha de hoy y la fecha en que la abrirás (seis lunas después).'],
      ['Cuéntate cómo estás', 'Qué te preocupa, qué te ilusiona, qué estás aprendiendo. Con sinceridad, nadie más la leerá.'],
      ['Haz tres preguntas', 'Por ejemplo: «¿Seguiste aquel proyecto?», «¿Cómo está tu cuerpo?», «¿Qué te hace reír ahora?».'],
      ['Cierra y guarda', 'Mete la carta en el sobre, escribe la fecha de apertura y guárdala donde la encuentres. Apúntalo en el seguimiento de lunas.'],
    ],
    note: '',
  },
];

let n = 0;
const P = [];
const WMF = [0.5, 0.25, 0.75, 0, 0.375, 0.625];
const page = (cls, inner, seed) => {
  n++;
  const wm = cls.includes('light') ? `<div class="wm">${moon(WMF[n % WMF.length] || 0.5, 400, { dark: '#c9b27a' })}</div>` : '';
  P.push(`<section class="page ${cls}">${cls.includes('dark') ? stars(seed || n * 7) : ''}${wm}${inner}${n > 1 ? foot(BRAND, n) : ''}</section>`);
};

// 1. Portada
page('dark', `
  <div class="center" style="margin-top:20mm">${moon(0.5, 250, { halo: true, dark: '#2b2140' })}</div>
  <div class="center" style="margin-top:14mm">
    <div class="kicker">Guía práctica · Luminanima</div>
    <h1 style="font-size:46pt">Rituales <em style="font-style:italic">Lunares</em></h1>
    <p class="muted" style="font-size:12.5pt;margin-top:5mm">Ocho rituales sencillos para acompañar<br>el ciclo de la luna, con hojas para escribir<br>y todas las fechas de 2027</p>
  </div>
  <div style="position:absolute;left:0;right:0;bottom:24mm">${phaseRow(18)}</div>`, 11);

// 2. Bienvenida
page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Un ritual es una pausa con intención</h2>
  <p>Esta guía nace de una idea sencilla: parar unas cuantas veces al mes, mirar tu vida con calma y decidir hacia dónde quieres ir. La luna es un reloj bonito para hacerlo. Cambia cada pocos días, todo el mundo la comparte y nos recuerda que todo tiene su ritmo: empezar, crecer, florecer y soltar.</p>
  <p>No necesitas creer en nada para que estos rituales te sirvan. Son momentos de atención, escritura y gratitud. Puedes hacerlos sola o solo, en pareja o con amistades, en un balcón o en la mesa de la cocina.</p>
  <div class="orn">${moon(0.5, 14)}</div>
  <h3>Cómo usar esta guía</h3>
  <ul class="dots">
    <li><b>Empieza por «El ciclo de la luna»</b> para entender qué invita a hacer cada fase.</li>
    <li><b>Mira las fechas de 2027</b> al final y apunta la próxima luna nueva o llena en tu agenda.</li>
    <li><b>Cada ritual tiene cuatro partes:</b> presentación, preparación (con una versión rápida de cinco minutos), los pasos y una página de diario para escribir.</li>
    <li><b>Imprime las hojas de trabajo</b> tantas veces como quieras para tu uso personal, o escribe en ellas con una app de notas en la tableta.</li>
    <li><b>No hay forma de hacerlo mal.</b> Si un día solo tienes un minuto, haz la versión rápida. Lo importante es volver.</li>
  </ul>
  <div class="box gold" style="margin-top:7mm"><b>Una nota honesta:</b> estos rituales son una herramienta de reflexión y bienestar. No predicen el futuro ni sustituyen la ayuda médica o psicológica cuando hace falta.</div>`);

// 3. Índice
const toc = [
  ['El ciclo de la luna', ''], ['Antes de empezar', ''],
  ...ORDER.map((k) => [R[k].title.split(':')[0].replace(/ \(.*/, ''), R[k].theme]),
  ...BONUS.map((b) => [b.title, 'Ritual extra']),
  ['Hojas de trabajo', 'Intenciones, gratitud, soltar, seguimiento'], ['Fechas de la luna 2027', 'España, México y Argentina'],
];
page('light', `
  <div class="kicker">Contenido</div>
  <h2>En esta guía</h2>
  <div style="margin-top:6mm">${toc.map((t, i) => `<div style="display:flex;align-items:baseline;gap:4mm;padding:3.2mm 0;border-bottom:.2mm solid #e8dfc8"><span class="gold" style="font-family:Literata;font-size:13pt;width:9mm">${String(i + 1).padStart(2, '0')}</span><span style="font-family:Literata;font-size:13pt">${esc(t[0])}</span><span class="muted" style="margin-left:auto;font-size:9pt">${esc(t[1])}</span></div>`).join('')}</div>`);

// 4. El ciclo
const CYCLE = [
  [0, 'Luna nueva', 'Sembrar', 'La luna no se ve. Momento de elegir intenciones y empezar.'],
  [0.125, 'Luna creciente', 'Despertar', 'Aparece un hilo de luz. Las ideas empiezan a tomar forma.'],
  [0.25, 'Cuarto creciente', 'Actuar', 'Media luna que crece. Pasa a la acción y supera los primeros obstáculos.'],
  [0.375, 'Gibosa creciente', 'Ajustar', 'Casi llena. Revisa, mejora y sé constante.'],
  [0.5, 'Luna llena', 'Agradecer', 'Toda la luz. Celebra lo que ha florecido y suelta lo que pesa.'],
  [0.625, 'Gibosa menguante', 'Compartir', 'La luz baja. Comparte lo que has aprendido.'],
  [0.75, 'Cuarto menguante', 'Ordenar', 'Media luna que decrece. Limpia, cierra y simplifica.'],
  [0.875, 'Luna menguante', 'Descansar', 'Último hilo de luz. Descansa y prepárate para empezar.'],
];
page('light', `
  <div class="kicker">Lo esencial</div>
  <h2>El ciclo de la luna</h2>
  <p class="muted">La luna tarda unos 29 días y medio en dar la vuelta completa. Estas son sus ocho fases y lo que cada una invita a hacer.</p>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm 7mm;margin-top:6mm">
  ${CYCLE.map(([f, name, word, txt]) => `<div style="display:flex;gap:4mm;align-items:center;padding:3mm 0">${moon(f, 58)}<div><div class="kicker" style="margin:0">${word}</div><div style="font-family:Literata;font-size:13pt">${name}</div><div class="muted" style="font-size:9.2pt;line-height:1.4">${txt}</div></div></div>`).join('')}
  </div>
  <div class="box" style="margin-top:6mm"><b>¿Y si me pierdo la fecha exacta?</b> No pasa nada. La energía de cada fase dura varios días: puedes hacer el ritual el mismo día o en los dos o tres días siguientes.</div>`);

// 5. Antes de empezar
page('light', `
  <div class="kicker">Preparación</div>
  <h2>Antes de empezar</h2>
  <h3>Tu rincón</h3>
  <p>Elige un lugar donde puedas estar tranquila o tranquilo durante quince minutos. Una mesa despejada, una vela o una luz suave, tu cuaderno y un vaso de agua son suficientes. Si quieres, añade algo que te guste: una piedra, una flor, una foto, una carta del tarot.</p>
  <h3>Cómo escribir una intención que funcione</h3>
  <ul class="dots">
    <li><b>En presente y en positivo:</b> «Cuido mi descanso» en lugar de «No quiero estar tan cansada».</li>
    <li><b>Concreta:</b> algo que puedas notar. «Camino 20 minutos tres veces por semana».</li>
    <li><b>Que dependa de ti:</b> no de lo que hagan otras personas.</li>
    <li><b>Pocas:</b> una a tres por luna. Mejor una cumplida que diez olvidadas.</li>
  </ul>
  <div class="box gold"><b>Fórmula sencilla:</b> «Este mes elijo <i>(qué)</i> para sentirme <i>(cómo)</i>, y empiezo por <i>(primer paso)</i>».</div>
  <h3>Respiración para llegar</h3>
  <p>Antes de cada ritual: inhala por la nariz contando cuatro, suelta el aire por la boca contando seis. Repite cinco veces. Notarás que el cuerpo se calma y la mente se aclara.</p>
  <h3>Seguridad</h3>
  <p class="muted">Nunca dejes una vela encendida sin vigilancia, apágala al terminar y no quemes papel dentro de casa: rómpelo o entiérralo. Si algo te remueve mucho al escribir, para, respira y, si lo necesitas, habla con alguien de confianza o con un profesional.</p>`);

// Rituals
ORDER.forEach((k, idx) => {
  const r = R[k], x = EXTRA[k];
  const [t1, t2] = r.title.includes(':') ? r.title.split(/:\s*/) : [r.title, ''];
  page('dark', `
    <div class="kicker" style="margin-top:6mm">Ritual ${idx + 1} · ${esc(r.theme)}</div>
    <div class="center" style="margin:16mm 0 12mm">${moon(FRAC[k], 190, { halo: true, dark: '#2b2140' })}</div>
    <h1 style="font-size:34pt">${esc(t1.replace(/ \(.*/, ''))}</h1>
    ${t2 ? `<p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:3mm">${esc(t2)}</p>` : ''}
    <p class="muted" style="font-size:12pt;margin-top:4mm;max-width:140mm">${esc(r.short)}</p>
    <div class="facts"><div><b>Tema</b>${esc(r.theme)}</div><div><b>Duración</b>${esc(r.duration)}</div><div><b>Cuándo</b>${esc(r.when)}</div></div>`, 100 + idx);

  page('light', `
    <div class="kicker">${esc(r.name)} · Preparación</div>
    <h2>Antes del ritual</h2>
    ${r.intro.map((p) => `<p>${esc(p)}</p>`).join('')}
    <div class="two" style="margin-top:4mm">
      <div><h3>Qué necesitas</h3><ul class="dots">${r.materials.map((m) => `<li>${esc(m)}</li>`).join('')}</ul></div>
      <div><h3>Cuándo hacerlo</h3><p>${esc(r.when)}</p><p class="muted">Duración: ${esc(r.duration)}.</p></div>
    </div>
    <div class="box gold" style="margin-top:6mm"><div class="kicker" style="margin-bottom:2mm">Versión rápida · 5 minutos</div><ol style="margin:0;padding-left:5mm">${x.quick.map((q) => `<li style="margin-bottom:1.2mm">${esc(q)}</li>`).join('')}</ol></div>
    ${r.tips.length ? `<h3>Consejos</h3><ul class="dots">${r.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}`);

  page('light', `
    <div class="kicker">${esc(r.name)} · Paso a paso</div>
    <h2>El ritual</h2>
    <ol class="steps">${r.steps.map(([a, b]) => `<li><b>${esc(a)}</b>${esc(b)}</li>`).join('')}</ol>
    <div class="orn">${moon(FRAC[k], 14)}</div>
    <p class="center" style="font-family:Literata;font-style:italic;font-size:14pt;color:#6b4f9a">«${esc(x.close)}»</p>
    <p class="center muted" style="font-size:8.5pt">Frase para cerrar el ritual. Dila en voz alta o escríbela.</p>
    ${r.safety ? `<p class="muted" style="font-size:8.8pt;margin-top:5mm"><b>Seguridad:</b> ${esc(r.safety)}</p>` : ''}`);

  const prompts = [...r.prompts, ...x.prompts].slice(0, 5);
  page('light', `
    <div class="kicker">${esc(r.name)} · Diario</div>
    <h2>Escribe</h2>
    <p class="muted" style="margin-bottom:4mm">Fecha: ____________________ &nbsp;&nbsp; Fase: ${esc(r.name)}</p>
    ${prompts.map((q) => `<p style="font-family:Literata;font-size:11.5pt;margin:4mm 0 0">${esc(q)}</p>${lines(3, 'tight')}`).join('')}`);
});

// Bonus rituals: one page each
BONUS.forEach((b) => {
  page('light', `
    <div style="display:flex;gap:7mm;align-items:center">${moon(b.frac, 70)}<div><div class="kicker" style="margin:0">${b.kicker}</div><h2 style="margin:0">${esc(b.title)}</h2></div></div>
    <p style="font-size:11.5pt;margin-top:5mm">${esc(b.short)}</p>
    <div class="two"><div><h3>Qué necesitas</h3><ul class="dots">${b.materials.map((m) => `<li>${esc(m)}</li>`).join('')}</ul></div><div><h3>Cuándo</h3><p>${esc(b.when)}</p></div></div>
    <h3 style="margin-bottom:3mm">Pasos</h3>
    <ol class="steps">${b.steps.map(([a, t]) => `<li><b>${esc(a)}</b>${esc(t)}</li>`).join('')}</ol>
    ${b.note ? `<div class="box" style="font-size:9.4pt"><b>Importante:</b> ${esc(b.note)}</div>` : ''}`);
});

// Worksheets
page('light', `
  <div class="center">${moon(0, 46)}<div class="kicker" style="margin-top:3mm">Hoja de trabajo · Luna nueva</div><h2>Mis intenciones</h2></div>
  <p class="muted center">Fecha: ______________ &nbsp; Signo de la luna (opcional): ______________</p>
  ${[1, 2, 3].map((i) => `<div class="box" style="padding:4mm 6mm"><div class="kicker" style="margin:0">Intención ${i}</div>${lines(2, 'tight')}<div style="display:flex;gap:6mm;margin-top:2mm;font-size:9pt" class="muted"><span style="flex:1">Primer paso: _______________________</span><span>Para sentirme: ______________</span></div></div>`).join('')}
  <h3>Lo que dejo atrás para hacer espacio</h3>${lines(3, 'tight')}`);

page('light', `
  <div class="center">${moon(0.5, 46)}<div class="kicker" style="margin-top:3mm">Hoja de trabajo · Luna llena</div><h2>Gratitud y cosecha</h2></div>
  <p class="muted center">Fecha: ______________ &nbsp; Nombre de esta luna: ______________</p>
  <h3>Diez cosas que agradezco de este ciclo</h3>
  <div style="columns:2;column-gap:8mm">${Array.from({ length: 10 }, (_, i) => `<div style="display:flex;gap:2mm;align-items:end;break-inside:avoid"><span class="gold" style="font-family:Literata">${i + 1}.</span><div style="flex:1">${lines(1, 'tight')}</div></div>`).join('')}</div>
  <h3>Lo que ha florecido desde la luna nueva</h3>${lines(3, 'tight')}
  <h3>Lo que suelto (escríbelo y luego rompe este trozo)</h3>
  <div style="border:.35mm dashed #c9b27a;border-radius:3mm;padding:2mm 5mm 4mm;margin-top:2mm">${lines(3, 'tight')}</div>`);

page('light', `
  <div class="center">${moon(0.75, 46)}<div class="kicker" style="margin-top:3mm">Hoja de trabajo · Cuarto menguante</div><h2>Ordenar y soltar</h2></div>
  <div class="two" style="margin-top:4mm">
    <div class="box"><div class="kicker">Me quedo con</div>${lines(6, 'tight')}</div>
    <div class="box"><div class="kicker">Suelto</div>${lines(6, 'tight')}</div>
  </div>
  <h3>Mi lista de limpieza (casa, móvil, agenda)</h3>
  ${Array.from({ length: 6 }, () => `<div style="display:flex;gap:3mm;align-items:end"><span style="width:4.5mm;height:4.5mm;border:.3mm solid #d6af5b;border-radius:1mm;margin-bottom:1.5mm"></span><div style="flex:1">${lines(1, 'tight')}</div></div>`).join('')}
  <h3>Cómo voy a descansar antes de la luna nueva</h3>${lines(2, 'tight')}`);

page('light', `
  <div class="kicker">Hoja de trabajo · Todo el año</div>
  <h2>Seguimiento de lunas</h2>
  <p class="muted">Apunta en una frase tu intención de cada luna nueva y, en la luna llena, cómo ha ido. Al final del año tendrás el mapa de tu camino.</p>
  <table style="margin-top:3mm"><thead><tr><th style="width:9mm">#</th><th style="width:26mm">Luna nueva</th><th>Mi intención</th><th style="width:44mm">Luna llena: ¿cómo fue?</th></tr></thead>
  <tbody>${Array.from({ length: 13 }, (_, i) => `<tr style="height:14mm"><td class="gold" style="font-family:Literata">${i + 1}</td><td></td><td></td><td></td></tr>`).join('')}</tbody></table>`);

// Dates 2027
const phases27 = data.phases.filter((p) => L.localParts(p.ts, 'Europe/Madrid').y === 2027);
const fulls = fullMoons(2027);
const rowsFor = (ph) => phases27.filter((p) => p.phase === ph).map((p) => {
  const f = ph === 2 ? fulls.find((x) => x.ts === p.ts) : null;
  return `<tr><td>${moon(ph === 0 ? 0 : 0.5, 14)}${f ? `<span style="font-family:Literata">${esc(f.name)}</span>` : ''}</td>${ZONES.map(([, tz]) => `<td>${esc(fmt(p.ts, tz))}</td>`).join('')}</tr>`;
}).join('');
const zoneHead = ZONES.map(([n]) => `<th>${n}</th>`).join('');
page('light', `
  <div class="kicker">Calendario</div>
  <h2>Lunas nuevas 2027</h2>
  <p class="muted" style="font-size:9pt">Hora exacta del momento astronómico, en hora local (con horario de verano cuando corresponde). Canarias: una hora menos que en la península.</p>
  <table><thead><tr><th style="width:10mm"></th>${zoneHead}</tr></thead><tbody>${rowsFor(0)}</tbody></table>
  <div class="box" style="margin-top:5mm;font-size:9.2pt"><b>Eclipses de 2027:</b> eclipse anular de Sol el 6 de febrero; eclipses penumbrales de Luna el 20 de febrero, el 18 de julio y el 17 de agosto; eclipse total de Sol el 2 de agosto (visible en el sur de España y el norte de África). Nunca mires el Sol sin gafas homologadas.</div>`);
page('light', `
  <div class="kicker">Calendario</div>
  <h2>Lunas llenas 2027</h2>
  <p class="muted" style="font-size:9pt">Con su nombre tradicional. Cuando hay dos lunas llenas en el mismo mes, la segunda se llama Luna Azul.</p>
  <table><thead><tr><th style="width:52mm">Luna</th>${zoneHead}</tr></thead><tbody>${rowsFor(2)}</tbody></table>`);

// Cierre
page('dark', `
  <div class="center" style="margin-top:40mm">${moon(0.25, 120, { halo: true, dark: '#2b2140' })}</div>
  <div class="center" style="margin-top:12mm">
    <h2 style="font-size:28pt">Gracias por regalarte<br><em>estos momentos</em></h2>
    <p class="muted" style="max-width:130mm;margin:6mm auto 0">Vuelve a esta guía cada luna. Para tu carta del día, lecturas de tarot y más rituales gratuitos, visita</p>
    <p style="font-family:Literata;font-size:15pt;color:#e2c47c">luminanima.com/espiritualidad-practica</p>
  </div>
  <p class="muted center" style="position:absolute;left:22mm;right:22mm;bottom:22mm;font-size:7.6pt">© 2026 Luminanima. Guía para uso personal: puedes imprimirla tantas veces como quieras para ti, pero no revenderla ni compartirla. Contenido de reflexión y bienestar; no sustituye el consejo médico o psicológico.</p>`, 999);

const out = path.join(__dirname, 'out');
fs.mkdirSync(out, { recursive: true });
L.toPdf(L.doc('Rituales Lunares · Guía práctica', P), path.join(out, 'guia-rituales-lunares.pdf')).then(() => console.log('pages', n));
