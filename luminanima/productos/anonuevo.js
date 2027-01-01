// Guía «Año Nuevo 2027: ritual de cierre y nuevo comienzo» (PDF de pago). node anonuevo.js → out/guia-ano-nuevo-2027.pdf
const fs = require('fs');
const path = require('path');
const L = require('./lib');
const { data, esc, moon, stars, lines, fmt, ZONES, MONTHS, fullMoons, foot, localParts } = L;

const BRAND = 'Año Nuevo 2027 · Luminanima';
const SOLSTICE = Date.UTC(2026, 11, 21, 20, 50) / 1000; // Meeus, same as the plugin

// A gold sparkle / sun, drawn in SVG.
function sparkle(size = 60, rays = 8, halo = false) {
  const pts = [];
  for (let i = 0; i < rays * 2; i++) {
    const a = (Math.PI * i) / rays - Math.PI / 2, r = i % 2 ? 13 : 50;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">`
    + '<defs><radialGradient id="sg" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#fffaf0"/><stop offset=".6" stop-color="#f3e2b0"/><stop offset="1" stop-color="#d6af5b"/></radialGradient>'
    + '<radialGradient id="sh" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>'
    + (halo ? '<circle cx="50" cy="50" r="60" fill="url(#sh)"/>' : '')
    + `<polygon points="${pts.join(' ')}" fill="url(#sg)" stroke="#d6af5b" stroke-width=".8"/></svg>`;
}

// The wheel of life: 8 areas, 10 rings.
function wheel(size = 150) {
  const areas = ['Salud', 'Descanso', 'Amor', 'Familia', 'Amistad', 'Trabajo', 'Dinero', 'Crecer'];
  let s = `<svg width="${size}mm" height="${size}mm" viewBox="-70 -70 140 140">`;
  for (let r = 5; r <= 50; r += 5) s += `<circle r="${r}" fill="none" stroke="${r === 50 ? '#d6af5b' : '#e4d6ad'}" stroke-width="${r === 50 ? 0.6 : 0.3}"/>`;
  areas.forEach((a, i) => {
    const ang = (Math.PI * 2 * i) / 8 - Math.PI / 2, mid = ang + Math.PI / 8;
    s += `<line x1="0" y1="0" x2="${(50 * Math.cos(ang)).toFixed(2)}" y2="${(50 * Math.sin(ang)).toFixed(2)}" stroke="#d6af5b" stroke-width=".4"/>`;
    s += `<text x="${(60 * Math.cos(mid)).toFixed(2)}" y="${(60 * Math.sin(mid) + 1.5).toFixed(2)}" text-anchor="middle" font-family="Literata" font-size="5" fill="#2b2140">${a}</text>`;
  });
  for (let r = 1; r <= 10; r++) s += `<text x="1" y="${-r * 5 + 1.4}" font-size="2.4" fill="#b48c35">${r}</text>`;
  return s + '</svg>';
}

let n = 0;
const P = [];
const page = (cls, inner, seed) => {
  n++;
  const wm = cls.includes('light') ? `<div class="wm" style="opacity:.07">${sparkle(560)}</div>` : '';
  P.push(`<section class="page ${cls}">${cls.includes('dark') ? stars(seed || n * 13) : ''}${wm}${inner}${n > 1 ? foot(BRAND, n) : ''}</section>`);
};
const divider = (num, title, sub, seed) => page('dark', `
  <div class="center" style="margin-top:62mm">${sparkle(120, 8, true)}</div>
  <div class="center" style="margin-top:10mm"><div class="kicker">Parte ${num}</div><h1 style="font-size:44pt">${title}</h1>
  <p class="muted" style="font-size:12.5pt;max-width:130mm;margin:5mm auto 0">${sub}</p></div>`, seed);
const steps = (list) => `<ol class="steps">${list.map(([a, b]) => `<li><b>${esc(a)}</b>${esc(b)}</li>`).join('')}</ol>`;
const dots = (list) => `<ul class="dots">${list.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const ritualHead = (kicker, title, meta) => `
  <div style="display:flex;gap:6mm;align-items:center">${sparkle(62)}<div><div class="kicker" style="margin:0">${kicker}</div><h2 style="margin:0">${title}</h2></div></div>
  <p class="muted" style="font-size:9.6pt;margin:3mm 0 2mm">${meta}</p>`;

// Moons around the turn of the year
const after = (ts) => data.phases.filter((p) => p.ts > ts);
const firstNew = after(Date.UTC(2027, 0, 1) / 1000).find((p) => p.phase === 0);
const firstFull = after(Date.UTC(2027, 0, 1) / 1000).find((p) => p.phase === 2);
const decFull = data.phases.filter((p) => p.phase === 2 && p.ts > Date.UTC(2026, 11, 1) / 1000)[0];

// 1. Portada
page('dark', `
  <div class="center" style="margin-top:28mm">${sparkle(230, 8, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Guía práctica · Luminanima</div>
    <h1 style="font-size:50pt">Año Nuevo <em style="font-style:italic">2027</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:18pt;color:#e2c47c;margin-top:2mm">Ritual de cierre y nuevo comienzo</p>
    <p class="muted" style="font-size:12pt;margin-top:6mm">Del solsticio de invierno al Día de Reyes:<br>rituales, hojas para escribir y tu año 2027 de un vistazo</p>
  </div>`, 21);

// 2. Bienvenida
page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>El final de un año es una puerta</h2>
  <p>Entre el 21 de diciembre y el 6 de enero, el mundo entero baja el ritmo. Los días son cortos, hay fiestas, reencuentros, balances y promesas. Es el momento perfecto para hacer algo que casi nunca hacemos: mirar el año entero con calma, agradecerlo, soltar lo que pesa y elegir con cariño cómo queremos vivir el siguiente.</p>
  <p>Esta guía te acompaña en ese camino en tres partes: <b>Cerrar</b>, <b>Preparar</b> y <b>Empezar</b>. Cada parte tiene un ritual sencillo y hojas para escribir. No necesitas materiales especiales: papel, una vela, fruta y un poco de tiempo para ti.</p>
  <div class="orn">${sparkle(16)}</div>
  <h3>Cómo usar esta guía</h3>
  ${dots([
    '<b>Mira tu calendario de cierre</b> (página 4) y apunta en tu agenda cuándo harás cada ritual.',
    '<b>No tienes que hacerlo todo.</b> Si solo tienes una tarde, haz «Mi año mes a mes», «Lo que no me llevo» y «Mis 12 intenciones».',
    '<b>Imprime las hojas</b> tantas veces como quieras para tu uso personal, o escribe en ellas desde una tableta.',
    '<b>Hazlo en compañía si quieres:</b> muchas hojas funcionan genial en pareja, en familia o con amistades.',
    '<b>Guarda lo que escribas.</b> Al final del año 2027 te encantará releerlo.',
  ])}
  <div class="box gold" style="margin-top:6mm"><b>Una nota honesta:</b> estos rituales son herramientas de reflexión y bienestar. No predicen el futuro ni garantizan resultados; lo que sí hacen es ayudarte a pararte, ordenar tus ideas y dar el primer paso. Si estás pasando por un momento difícil, busca también el apoyo de personas de confianza o de un profesional.</div>`);

// 3. Índice
const toc = [
  ['Tu calendario de cierre', '21 dic – 7 ene'],
  ['Parte 1 · Cerrar', ''], ['Ritual del solsticio', '21 de diciembre'], ['Mi año mes a mes', 'Hoja'], ['Las preguntas del año', 'Hoja'], ['25 cosas que agradezco', 'Hoja'], ['Ritual para soltar', 'Ritual y hoja'], ['Carta de despedida al año', 'Hoja'],
  ['Parte 2 · Preparar', ''], ['Limpieza de casa para el año nuevo', 'Ritual y lista'], ['Tradiciones de Año Nuevo', 'España y Latinoamérica'], ['Lentejas de Año Nuevo', 'Receta'],
  ['Parte 3 · Empezar', ''], ['Ritual de las 12 uvas', 'Nochevieja'], ['Mis 12 intenciones', 'Hoja'], ['La rueda de mi vida', 'Hoja'], ['Mi palabra del año', 'Hoja'], ['Los rituales del 1 y del 6 de enero', ''], ['Mi 2027 de un vistazo', 'Lunas y días 1'], ['Revisiones del año', 'Hoja'],
];
page('light', `
  <div class="kicker">Contenido</div>
  <h2>En esta guía</h2>
  <div style="margin-top:4mm">${toc.map((t) => t[0].startsWith('Parte')
    ? `<div class="kicker" style="margin:4.5mm 0 1mm">${esc(t[0])}</div>`
    : `<div style="display:flex;align-items:baseline;gap:4mm;padding:1.8mm 0;border-bottom:.2mm solid #e8dfc8"><span style="font-family:Literata;font-size:12pt">${esc(t[0])}</span><span class="muted" style="margin-left:auto;font-size:8.8pt">${esc(t[1])}</span></div>`).join('')}</div>`);

// 4. Calendario de cierre
const TL = [
  [fmt(SOLSTICE, 'Europe/Madrid'), 'Solsticio de invierno', `Ritual del solsticio y del Espíritu de la Navidad. En México: ${fmt(SOLSTICE, 'America/Mexico_City')}. En Argentina es el solsticio de verano (${fmt(SOLSTICE, 'America/Argentina/Buenos_Aires')}).`],
  [fmt(decFull.ts, 'Europe/Madrid'), 'Luna llena de diciembre · Luna Fría', 'La última luna llena del año: buen momento para el ritual para soltar.'],
  ['26 – 30 dic', 'Los días entre años', 'Hojas de la Parte 1: tu año mes a mes, las preguntas, la gratitud y la carta de despedida.'],
  ['30 – 31 dic', 'Limpieza de casa', 'Ordena, abre ventanas, barre hacia la puerta y prepara la mesa.'],
  ['31 dic', 'Nochevieja', 'Ritual de las 12 uvas con tus 12 intenciones.'],
  ['1 ene', 'Año Nuevo', 'El primer gesto del año y el ritual de la canela del día 1.'],
  ['6 ene', 'Día de Reyes', 'Cierre de las fiestas: un regalo para ti y tu palabra del año.'],
  [fmt(firstNew.ts, 'Europe/Madrid'), 'Primera luna nueva de 2027', `Siembra tu primera intención concreta. En México: ${fmt(firstNew.ts, 'America/Mexico_City')}; en Argentina: ${fmt(firstNew.ts, 'America/Argentina/Buenos_Aires')}.`],
];
page('light', `
  <div class="kicker">Tu camino</div>
  <h2>Tu calendario de cierre</h2>
  <p class="muted">Horas de España peninsular salvo que se indique otra cosa. Si un día no puedes, hazlo el siguiente: lo importante es hacerlo.</p>
  <div style="margin-top:5mm;border-left:.4mm solid #d6af5b;padding-left:7mm">
  ${TL.map(([d, t, x]) => `<div style="position:relative;margin-bottom:4.6mm"><span style="position:absolute;left:-9.4mm;top:1.4mm;width:4mm;height:4mm;border-radius:50%;background:#d6af5b;box-shadow:0 0 0 1.2mm #fbfaf3"></span><div class="kicker" style="margin:0">${esc(d)}</div><div style="font-family:Literata;font-size:13pt">${esc(t)}</div><div class="muted" style="font-size:9.4pt;line-height:1.45">${esc(x)}</div></div>`).join('')}
  </div>`);

// ===== Parte 1: Cerrar
divider(1, 'Cerrar', 'Mirar el año que termina con honestidad y cariño: lo que ha sido bonito, lo que ha costado y todo lo que has aprendido.', 31);

page('light', `
  ${ritualHead('21 de diciembre · 30–40 minutos', 'Ritual del solsticio', 'La noche más larga del año en el hemisferio norte. A partir de hoy, la luz vuelve. En el hemisferio sur es el día más largo: haz el ritual al atardecer, agradeciendo la luz en su punto más alto.')}
  <div class="two"><div><h3>Qué necesitas</h3>${dots(['Una vela blanca o dorada', 'Papel bonito, bolígrafo y un sobre', 'Opcional: una rama de pino, canela o una naranja con clavos'])}</div>
  <div><h3>El sentido</h3><p style="font-size:10.4pt">Celebrar que la luz vuelve, agradecer lo vivido y escribir tus deseos. Es también la noche del «Espíritu de la Navidad» que se celebra en muchos países de Latinoamérica.</p></div></div>
  ${steps([
    ['Ordena un rincón', 'Durante el día, limpia la entrada, tu mesa o tu mesita. Abre las ventanas un rato.'],
    ['Quédate a oscuras', 'Por la noche, apaga las luces y respira en silencio durante un minuto.'],
    ['Enciende la luz', 'Enciende la vela y di: «Doy la bienvenida a la luz que vuelve».'],
    ['Agradece y desea', 'Escribe una carta con diez cosas que agradeces del año y tres deseos para el siguiente.'],
    ['Guárdala un año', 'Métela en el sobre con la fecha. La abrirás el 21 de diciembre de 2027.'],
    ['Comparte la luz', 'Envía un mensaje bonito a alguien que lo necesite antes de apagar la vela.'],
  ])}
  <p class="center" style="font-family:Literata;font-style:italic;font-size:13.5pt;color:#6b4f9a;margin-top:2mm">«Lo que fue, lo agradezco. Lo que viene, lo recibo con luz.»</p>`);

page('light', `
  <div class="kicker">Hoja · Cerrar</div>
  <h2>Mi año mes a mes</h2>
  <p class="muted" style="margin-bottom:3mm">Un recuerdo por mes: algo bonito, algo que aprendiste o algo que superaste. Mira tus fotos del móvil si no te acuerdas.</p>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm 6mm">${MONTHS.map((m) => `<div style="border:.3mm solid #e4d6ad;background:#fff;border-radius:2.5mm;padding:2mm 4mm 1mm"><div class="kicker" style="margin:0">${m}</div>${lines(3, 'tight')}</div>`).join('')}</div>`);

const Q = ['¿Qué ha sido lo mejor de este año?', '¿De qué me siento orgullosa u orgulloso?', '¿Qué fue lo más difícil y cómo lo atravesé?', '¿Qué he aprendido de mí?', '¿Qué personas han sido importantes este año?', '¿Qué hábito nuevo me ha hecho bien?', '¿Qué cambiaría si pudiera volver atrás?'];
page('light', `
  <div class="kicker">Hoja · Cerrar</div>
  <h2>Las preguntas del año</h2>
  ${Q.map((q) => `<p style="font-family:Literata;font-size:11.5pt;margin:3.2mm 0 0">${esc(q)}</p>${lines(3, 'tight')}`).join('')}`);

page('light', `
  <div class="center">${sparkle(40)}<div class="kicker" style="margin-top:2mm">Hoja · Cerrar</div><h2>25 cosas que agradezco de este año</h2></div>
  <p class="muted center" style="margin-bottom:3mm">Grandes y pequeñas: una persona, un viaje, una tarde de lluvia, un abrazo, una lección.</p>
  <div style="columns:2;column-gap:8mm">${Array.from({ length: 26 }, (_, i) => i === 25 ? '' : `<div style="display:flex;gap:2mm;align-items:end;break-inside:avoid"><span class="gold" style="font-family:Literata;width:6mm">${i + 1}.</span><div style="flex:1">${lines(1)}</div></div>`).join('')}</div>`);

page('light', `
  ${ritualHead('Luna llena de diciembre o cualquier día antes del 31 · 15 minutos', 'Ritual para soltar', 'No todo merece venir con nosotros al año nuevo. Este ritual te ayuda a ponerle nombre a lo que pesa y a despedirte de ello con un gesto.')}
  <h3>Qué necesitas</h3>${dots(['La hoja de la página siguiente (o un papel)', 'Un cuenco con agua fría', 'Opcional: una maceta con tierra'])}
  ${steps([
    ['Respira', 'Inhala contando cuatro y suelta el aire contando seis, cinco veces.'],
    ['Escribe', 'En la hoja, escribe lo que no te quieres llevar: un hábito, un miedo, una forma de hablarte, una preocupación. Solo sobre ti.'],
    ['Léelo una vez', 'Léelo en voz baja y di: «Gracias por lo que me enseñaste. Ya no te necesito».'],
    ['Rompe el papel', 'Recorta la zona punteada y rómpela en trozos muy pequeños. Tíralos al reciclaje o entiérralos en la maceta.'],
    ['Lava tus manos', 'Mételas en el agua fría unos segundos. Es tu gesto de cierre.'],
  ])}
  <div class="box" style="font-size:9.4pt"><b>Seguridad:</b> no quemes papeles dentro de casa. Si quieres usar fuego, hazlo fuera, en un recipiente de metal, lejos de plantas secas y con agua a mano.</div>`);

page('light', `
  <div class="kicker">Hoja · Cerrar</div>
  <h2>Lo que no me llevo</h2>
  <p class="muted">Escribe dentro de la línea de puntos. Después, recórtala y rómpela.</p>
  <div style="border:.4mm dashed #c9b27a;border-radius:3mm;padding:3mm 6mm 6mm;margin-top:3mm">${lines(9, 'tight')}</div>
  <h3>Lo que sí me llevo (lo que quiero conservar)</h3>${lines(5, 'tight')}`);

page('light', `
  <div class="kicker">Hoja · Cerrar</div>
  <h2>Carta de despedida al año</h2>
  <p class="muted">Escríbele al año que termina como a una persona que se va: lo que te dio, lo que te costó, lo que le dices al despedirte.</p>
  <p style="font-family:Literata;font-style:italic;font-size:13pt;margin-top:5mm">Querido 2026:</p>
  ${lines(17)}
  <p style="text-align:right;font-family:Literata;font-style:italic;margin-top:3mm">Con cariño, ____________________</p>`);

// ===== Parte 2: Preparar
divider(2, 'Preparar', 'Hacer espacio en casa y en el corazón, y conocer las tradiciones con las que millones de personas reciben el año.', 41);

const ROOMS = ['Entrada: limpia la puerta y el felpudo', 'Cocina: tira lo caducado de la nevera y la despensa', 'Salón: retira lo que no usas y abre las cortinas', 'Dormitorio: sábanas limpias para la primera noche del año', 'Baño: renueva toallas y tira productos vacíos', 'Escritorio: archiva papeles y vacía la papelera', 'Móvil: borra fotos repetidas y apps que no usas', 'Armario: elige 5 prendas para regalar', 'Plantas: riega y quita hojas secas', 'Rincón especial: pon algo bonito que represente tu año nuevo'];
page('light', `
  ${ritualHead('30 o 31 de diciembre · lo que tú quieras', 'Limpieza de casa para el año nuevo', 'En casi todos los países hispanos se limpia la casa antes del año nuevo. Es práctico y simbólico: haces espacio para lo que viene.')}
  ${steps([
    ['Abre todas las ventanas', 'Deja que corra el aire diez minutos mientras pones música que te dé energía.'],
    ['De dentro hacia fuera', 'Barre o pasa la aspiradora empezando por el fondo de la casa y terminando en la puerta.'],
    ['Elige, no limpies todo', 'Marca en la lista de abajo lo que vas a hacer. Mejor tres cosas terminadas que diez a medias.'],
    ['Perfuma la casa', 'Hierve agua con piel de naranja y una rama de canela, o pon un ramo de eucalipto en la entrada.'],
  ])}
  <h3>Mi lista</h3>
  <div style="columns:2;column-gap:8mm;font-size:9.6pt">${ROOMS.map((r) => `<div style="display:flex;gap:2.5mm;align-items:flex-start;margin-bottom:2.2mm;break-inside:avoid"><span style="flex:0 0 4.2mm;height:4.2mm;border:.3mm solid #d6af5b;border-radius:1mm;margin-top:.8mm"></span><span>${esc(r)}</span></div>`).join('')}</div>`);

const TRADS = [
  ['Las 12 uvas', 'España y casi toda Latinoamérica', 'Una uva por cada campanada de medianoche y un deseo por cada mes. Truco: compra uvas sin pepitas o pélalas antes.'],
  ['Las lentejas', 'México, Chile, Argentina, Italia', 'Se comen o se regalan crudas en una bolsita como símbolo de abundancia, porque parecen monedas pequeñas.'],
  ['La maleta', 'Colombia, Venezuela, México', 'Dar una vuelta a la manzana con una maleta a medianoche para pedir viajes.'],
  ['Ropa de color', 'Toda la región', 'Amarillo para la alegría y la abundancia, rojo para el amor, blanco para la paz, verde para la salud.'],
  ['Las tres papas', 'Perú', 'Tres papas bajo la silla: una pelada, una a medio pelar y una con cáscara. A medianoche se saca una sin mirar.'],
  ['Las siete olas', 'Brasil y Uruguay', 'Vestidos de blanco, saltar siete olas en el mar pidiendo un deseo con cada una.'],
  ['Los papelitos', 'Buenos Aires', 'El último día laborable, en las oficinas se tiran al aire papeles de calendarios y agendas viejas.'],
  ['El año viejo', 'Ecuador y Colombia', 'Un muñeco que representa el año que termina. En casa, escribe el año en un papel y rómpelo.'],
  ['Agua por la ventana', 'Puerto Rico y Cuba', 'Tirar un cubo de agua a la calle para echar lo malo. Hoy se hace con una jarra pequeña… y mirando antes.'],
  ['Barrer hacia fuera', 'Muchos países', 'Barrer la casa hacia la puerta el 31 para sacar lo viejo y recibir lo nuevo.'],
];
page('light', `
  <div class="kicker">Para conocer</div>
  <h2>Tradiciones de Año Nuevo</h2>
  <p class="muted" style="margin-bottom:3mm">Elige las que te gusten o las de tu familia. Ninguna es obligatoria y ninguna hace magia: son formas bonitas de poner intención en un momento compartido.</p>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm 5mm">${TRADS.map(([t, w, x]) => `<div class="box" style="margin:0;padding:3.6mm 4.5mm"><div style="font-family:Literata;font-size:12pt">${esc(t)}</div><div class="kicker" style="margin:0 0 1mm;font-size:6.6pt">${esc(w)}</div><div style="font-size:9pt;line-height:1.45">${esc(x)}</div></div>`).join('')}</div>
  <h3>Las tradiciones de mi familia</h3>${lines(3, 'tight')}`);

page('light', `
  <div class="kicker">Receta · Para 4 personas · 40 minutos</div>
  <h2>Lentejas de Año Nuevo</h2>
  <p>Una receta sencilla y reconfortante para comer el 31 por la noche o el 1 de enero. En muchas familias se sirve una cucharada antes de las uvas, como deseo de un año con la mesa llena.</p>
  <div class="two" style="margin-top:3mm">
    <div><h3>Ingredientes</h3>${dots(['300 g de lentejas pardinas', '1 cebolla y 2 dientes de ajo', '2 zanahorias y 1 pimiento rojo', '1 tomate maduro rallado', '1 hoja de laurel', '1 cucharadita de pimentón dulce y una pizca de comino', 'Aceite de oliva, sal y pimienta', 'Opcional: 1 patata, espinacas o un chorizo'])}</div>
    <div><h3>Preparación</h3>${steps([
      ['Sofríe', 'Pica cebolla, ajo, zanahoria y pimiento y sofríe 10 minutos con un chorrito de aceite.'],
      ['Tomate y especias', 'Añade el tomate, el pimentón y el comino. Remueve un minuto.'],
      ['Cuece', 'Echa las lentejas lavadas, el laurel y agua hasta cubrir dos dedos. Cuece 30–35 minutos a fuego medio.'],
      ['Ajusta', 'Sala al final. Si quieres, añade espinacas los últimos 3 minutos.'],
    ])}</div>
  </div>
  <div class="box gold" style="margin-top:2mm"><b>Mientras remueves:</b> piensa en tres cosas que quieres que no falten en tu mesa el año que viene. Pueden ser personas, conversaciones o momentos.</div>`);

// ===== Parte 3: Empezar
divider(3, 'Empezar', 'Elegir con cariño cómo quieres vivir el año nuevo y dar el primer paso, aunque sea pequeño.', 51);

page('light', `
  ${ritualHead('31 de diciembre · antes de cenar y a medianoche', 'Ritual de las 12 uvas', 'La tradición más conocida del mundo hispano, con un giro: cada uva lleva una intención que has elegido antes, con calma, y no un deseo improvisado en dos segundos.')}
  <div class="two"><div><h3>Qué necesitas</h3>${dots(['12 uvas sin pepitas (o 12 trozos de fruta)', 'Tu hoja «Mis 12 intenciones»', 'Una vela y un vaso de agua'])}</div>
  <div><h3>Antes de cenar</h3><p style="font-size:10.4pt">Rellena la hoja de la página siguiente: una intención para cada mes o para cada área de tu vida. Léela en voz alta una vez.</p></div></div>
  ${steps([
    ['Prepara tu copa de uvas', 'Pon las 12 uvas en una copa o un cuenco bonito, junto a tu hoja doblada.'],
    ['Enciende la vela', 'Unos minutos antes de medianoche, enciende la vela y respira hondo tres veces.'],
    ['Una uva, una intención', 'Con cada campanada, come una uva y piensa en la intención de ese mes. Si no te da tiempo, sigue después: no hay prisa.'],
    ['Brinda por ti', 'Al terminar, levanta el vaso de agua (o tu copa) y di: «Este año me elijo».'],
    ['Guarda la hoja', 'Llévala en la cartera o hazle una foto. Cada día 1, lee la intención del mes.'],
  ])}
  <div class="box" style="font-size:9.4pt"><b>Para niños pequeños:</b> uvas sin piel ni pepitas y cortadas en cuartos, o 12 gajos de mandarina.</div>`);

page('light', `
  <div class="kicker">Hoja · Empezar</div>
  <h2>Mis 12 intenciones para 2027</h2>
  <p class="muted" style="margin-bottom:2mm">En presente y en positivo: «Camino cada mañana», «Pido ayuda cuando la necesito». Añade un primer paso pequeño.</p>
  <table><thead><tr><th style="width:8mm"></th><th style="width:24mm">Mes</th><th>Mi intención</th><th style="width:48mm">Primer paso</th></tr></thead>
  <tbody>${MONTHS.map((m, i) => `<tr style="height:15.6mm"><td class="gold" style="font-family:Literata">${i + 1}</td><td style="text-transform:capitalize;font-family:Literata">${m}</td><td></td><td></td></tr>`).join('')}</tbody></table>`);

page('light', `
  <div class="kicker">Hoja · Empezar</div>
  <h2>La rueda de mi vida</h2>
  <p class="muted">Puntúa del 1 (centro) al 10 (borde) cómo te sientes hoy en cada área y colorea hasta ese número. Así verás de un vistazo dónde quieres poner tu energía en 2027.</p>
  <div class="center" style="margin:2mm 0">${wheel(128)}</div>
  <div class="two"><div><h3 style="margin-top:0">El área que más quiero cuidar</h3>${lines(2, 'tight')}</div><div><h3 style="margin-top:0">Un gesto para empezar</h3>${lines(2, 'tight')}</div></div>`);

page('light', `
  <div class="center">${sparkle(46)}<div class="kicker" style="margin-top:2mm">Hoja · Empezar</div><h2>Mi palabra del año</h2></div>
  <p class="muted center">Una sola palabra que resuma cómo quieres vivir 2027. Algunas ideas: calma, valentía, salud, raíces, alegría, foco, ligereza, confianza, juego, hogar.</p>
  <div style="border:.4mm solid #d6af5b;border-radius:4mm;height:32mm;margin:5mm auto;max-width:130mm;display:grid;place-items:center;background:#fff"><span class="muted" style="font-size:8pt;letter-spacing:.2em;text-transform:uppercase">Escríbela grande</span></div>
  <h3>Por qué elijo esta palabra</h3>${lines(3, 'tight')}
  <h3>Así se verá mi palabra en mi día a día</h3>${lines(3, 'tight')}
  <h3>Imagen, frase o dibujo de mi año</h3>
  <div style="border:.3mm dashed #c9b27a;border-radius:3mm;height:46mm"></div>`);

page('light', `
  ${ritualHead('1 de enero · 5 minutos', 'El primer gesto del año', 'El primer día del año marca el tono. No hace falta un gran propósito: basta con un gesto pequeño que vaya en la dirección de tus intenciones.')}
  ${steps([
    ['Agua y luz', 'Al levantarte, bebe un vaso de agua despacio junto a una ventana.'],
    ['Lee tu intención de enero', 'Léela en voz alta y haz hoy el primer paso que escribiste, aunque sea en cinco minutos.'],
    ['Canela en la puerta', 'Si te gusta la tradición, pon una pizca de canela en la mano, colócate en la puerta mirando hacia dentro, di tu intención y sóplala hacia el interior. Bárrela al día siguiente.'],
  ])}
  <div style="margin-top:4mm">${ritualHead('6 de enero · 15 minutos', 'Ritual de Reyes: un regalo para ti', 'El Día de Reyes cierra las fiestas. Es un buen día para regalarte algo que no se compra: tiempo, descanso o un permiso.')}</div>
  ${steps([
    ['Escribe tres regalos', 'Tres cosas que te vas a dar este año: «Una tarde libre al mes», «Decir que no sin culpa», «Aprender a nadar».'],
    ['Ponles fecha', 'Elige cuándo vas a abrir el primero y apúntalo en tu agenda.'],
    ['Cierra las fiestas', 'Guarda tu carta del solsticio, tu hoja de intenciones y tu palabra del año juntas en un sobre o una carpeta.'],
  ])}`);

// Year at a glance
const phases27 = data.phases.filter((p) => localParts(p.ts, 'Europe/Madrid').y === 2027);
const fulls = fullMoons(2027);
const cards = MONTHS.map((m, i) => {
  const inM = (ph) => phases27.filter((p) => p.phase === ph && localParts(p.ts, 'Europe/Madrid').m === i + 1);
  const day1 = fmt(Date.UTC(2027, i, 1, 12) / 1000, 'Europe/Madrid', false).split(' ')[0];
  const nm = inM(0).map((p) => fmt(p.ts, 'Europe/Madrid')).join(' · ');
  const fm = inM(2).map((p) => { const f = fulls.find((x) => x.ts === p.ts); return `${fmt(p.ts, 'Europe/Madrid')}${f ? ` <i class="muted">${esc(f.name)}</i>` : ''}`; }).join('<br>');
  return `<div style="border:.3mm solid #e4d6ad;background:#fff;border-radius:2.5mm;padding:2.2mm 3.5mm;font-size:8.4pt;line-height:1.4">
    <div style="display:flex;justify-content:space-between;align-items:baseline"><span style="font-family:Literata;font-size:12pt;text-transform:capitalize">${m}</span><span class="muted" style="font-size:7.4pt">día 1: ${day1}</span></div>
    <div style="display:flex;gap:1.6mm;align-items:center;margin-top:.8mm">${moon(0, 11)}<span>${nm || '—'}</span></div>
    <div style="display:flex;gap:1.6mm;align-items:flex-start;margin-top:.6mm">${moon(0.5, 11)}<span>${fm || '—'}</span></div>
    <div style="border-bottom:.25mm solid #d9cfb4;height:5mm"></div></div>`;
});
page('light', `
  <div class="kicker">Calendario</div>
  <h2>Mi 2027 de un vistazo</h2>
  <p class="muted" style="font-size:8.8pt;margin-bottom:2.5mm">Día de la semana de cada día 1, lunas nuevas y llenas en hora de España peninsular y una línea para tu intención del mes. Tus horas locales para México, Argentina y otros países, en luminanima.com/espiritualidad-practica/rituales/calendario-lunar/2027/</p>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:2.6mm">${cards.join('')}</div>
  <p class="muted" style="font-size:8pt;margin-top:2.5mm">Eclipses: anular de Sol el 6 de febrero; penumbrales de Luna el 20 de febrero, el 18 de julio y el 17 de agosto; total de Sol el 2 de agosto (sur de España). Nunca mires el Sol sin gafas homologadas.</p>`);

page('light', `
  <div class="kicker">Hoja · Todo el año</div>
  <h2>Revisiones del año</h2>
  <p class="muted">Cuatro citas contigo misma o contigo mismo. Apúntalas ya en tu agenda: el primer día de abril, julio, octubre y diciembre.</p>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin-top:3mm">${['1 de abril', '1 de julio', '1 de octubre', '1 de diciembre'].map((d) => `<div class="box" style="margin:0;padding:3mm 5mm"><div class="kicker" style="margin:0">${d}</div>
    <div style="font-size:8.8pt" class="muted">¿Cómo van mis intenciones? ¿Qué ajusto? ¿Qué celebro?</div>${lines(6, 'tight')}</div>`).join('')}</div>`);

// Cierre
page('dark', `
  <div class="center" style="margin-top:44mm">${sparkle(120, 8, true)}</div>
  <div class="center" style="margin-top:12mm">
    <h2 style="font-size:28pt">Feliz año nuevo,<br><em>feliz comienzo</em></h2>
    <p class="muted" style="max-width:130mm;margin:6mm auto 0">Vuelve a esta guía cuando necesites recordar hacia dónde vas. Para tu carta del día, rituales de luna gratuitos y el calendario lunar, visita</p>
    <p style="font-family:Literata;font-size:15pt;color:#e2c47c">luminanima.com/espiritualidad-practica</p>
  </div>
  <p class="muted center" style="position:absolute;left:22mm;right:22mm;bottom:22mm;font-size:7.6pt">© 2026 Luminanima. Guía para uso personal: puedes imprimirla tantas veces como quieras para ti, pero no revenderla ni compartirla. Contenido de reflexión y bienestar; no sustituye el consejo médico o psicológico.</p>`, 999);

const out = path.join(__dirname, 'out');
fs.mkdirSync(out, { recursive: true });
L.toPdf(L.doc('Año Nuevo 2027 · Ritual de cierre y nuevo comienzo', P), path.join(out, 'guia-ano-nuevo-2027.pdf')).then(() => console.log('pages', n));
