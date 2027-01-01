// Producto de pago: «Meditaciones de los 7 chakras» → out/meditaciones-chakras.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps } = require('./bookkit');

const CH = [
  ['Raíz', 'Muladhara', 'Base de la columna', '#c8473f', 'LAM', 'Tierra', 'Seguridad, raíces, sentirse en casa en el propio cuerpo.', 'Estoy a salvo. Pertenezco.', [
    'Siéntate con los pies bien apoyados en el suelo. Nota el peso de tu cuerpo. · · ·',
    'Lleva la atención a la base de la columna, donde tu cuerpo toca el asiento. · · ·',
    'Imagina allí una luz roja, cálida y redonda, como una brasa tranquila. · · ·',
    'Con cada exhalación, imagina raíces que bajan desde ese punto hacia la tierra, profundas y firmes. · · ·',
    'Con cada inhalación, sube desde la tierra una sensación de estabilidad. · · ·',
    'Si quieres, entona en voz baja «lam» varias veces y nota la vibración. · · ·',
    'Dite: «Estoy a salvo. Pertenezco». Quédate un momento sintiendo el apoyo.',
  ]],
  ['Sacro', 'Svadhisthana', 'Bajo vientre', '#ee9b4a', 'VAM', 'Agua', 'Creatividad, disfrute, emociones que fluyen.', 'Me permito sentir y disfrutar.', [
    'Pon las manos suavemente sobre el bajo vientre. Respira hacia ellas. · · ·',
    'Imagina allí una luz naranja que se mueve como el agua: ondas suaves. · · ·',
    'Al inhalar, la luz se expande; al exhalar, se mece. · · ·',
    'Recuerda algo que te guste hacer solo por placer: bailar, pintar, cocinar. Siente la alegría. · · ·',
    'Entona «vam» varias veces, dejando que el sonido ondule. · · ·',
    'Dite: «Me permito sentir y disfrutar».',
  ]],
  ['Plexo solar', 'Manipura', 'Encima del ombligo', '#f2c84b', 'RAM', 'Fuego', 'Confianza, voluntad, poder personal.', 'Confío en mí y actúo.', [
    'Siéntate con la espalda recta y los hombros abiertos. · · ·',
    'Lleva la atención justo encima del ombligo. Imagina un sol amarillo y brillante. · · ·',
    'Con cada inhalación, el sol crece y calienta. Con cada exhalación, su luz llega a todo el cuerpo. · · ·',
    'Recuerda un momento en que hiciste algo difícil. Siente esa fuerza ahora. · · ·',
    'Entona «ram» con energía, varias veces. · · ·',
    'Dite: «Confío en mí y actúo».',
  ]],
  ['Corazón', 'Anahata', 'Centro del pecho', '#62a36b', 'YAM', 'Aire', 'Amor, compasión, perdón, conexión.', 'Doy y recibo amor con libertad.', [
    'Pon una mano sobre el centro del pecho. Siente su calor. · · ·',
    'Imagina allí una luz verde, suave como la hierba nueva, o rosa si lo prefieres. · · ·',
    'Al inhalar, la luz se abre como una flor. Al exhalar, se extiende hacia los brazos y las manos. · · ·',
    'Piensa en alguien que quieres y envíale esa luz. Luego envíatela a ti. · · ·',
    'Entona «yam» suavemente. · · ·',
    'Dite: «Doy y recibo amor con libertad».',
  ]],
  ['Garganta', 'Vishuddha', 'Garganta', '#5aa3d6', 'HAM', 'Éter', 'Expresión, verdad, comunicación.', 'Mi voz importa. Digo mi verdad con amabilidad.', [
    'Relaja la mandíbula y la lengua. Gira el cuello despacio a un lado y a otro. · · ·',
    'Lleva la atención a la garganta. Imagina una luz azul cielo, clara y fresca. · · ·',
    'Al exhalar, imagina que la luz se abre y deja pasar tus palabras. · · ·',
    'Piensa en algo que te gustaría decir y no has dicho. No lo juzgues: solo obsérvalo. · · ·',
    'Entona «ham» varias veces y nota la vibración en la garganta. · · ·',
    'Dite: «Mi voz importa. Digo mi verdad con amabilidad».',
  ]],
  ['Tercer ojo', 'Ajna', 'Entrecejo', '#3f4f9a', 'OM', 'Luz', 'Intuición, claridad, imaginación.', 'Escucho mi sabiduría interior.', [
    'Cierra los ojos y relaja la frente. · · ·',
    'Lleva la atención al entrecejo. Imagina una luz azul índigo, profunda como el cielo de noche. · · ·',
    'Respira despacio y deja que las imágenes vengan solas, sin buscarlas. · · ·',
    'Hazte una pregunta que te importe y quédate en silencio. No hace falta una respuesta ahora. · · ·',
    'Entona «om» largo y suave. · · ·',
    'Dite: «Escucho mi sabiduría interior».',
  ]],
  ['Corona', 'Sahasrara', 'Coronilla', '#9a77c4', 'Silencio', 'Consciencia', 'Conexión con algo más grande, paz, sentido.', 'Estoy en paz. Formo parte de todo.', [
    'Siéntate muy quieta o quieto, con la coronilla hacia el cielo. · · ·',
    'Imagina en lo alto de la cabeza una luz violeta o blanca, como un loto abierto. · · ·',
    'Con cada inhalación, la luz baja y recorre todos los centros: garganta, corazón, vientre, raíz. · · ·',
    'Imagina los siete colores encendidos a lo largo de tu cuerpo, como un arcoíris. · · ·',
    'Quédate en silencio, solo respirando. · · ·',
    'Dite: «Estoy en paz. Formo parte de todo». Vuelve despacio, moviendo manos y pies.',
  ]],
];

function wheel(size = 60, halo = false) {
  const big = size >= 400;
  const dots_ = CH.map((c, i) => `<circle cx="50" cy="${88 - i * 12.6}" r="${big ? 4.5 : 5.2}" ${big ? 'fill="none" stroke="#d6af5b" stroke-width="1.2"' : `fill="${c[3]}"`}/>`).join('');
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><radialGradient id="kh" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#kh)"/>' : ''}
  <path d="M50 6v90" stroke="#d6af5b" stroke-width="${big ? 1.2 : 1.6}"/>${dots_}</svg>`;
}

const B = book('Meditaciones de los 7 chakras · Luminanima', wheel, 3000);
const { page, head, divider } = B;

page('dark', `
  <div class="center" style="margin-top:28mm">${wheel(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Cuaderno imprimible · Luminanima</div>
    <h1 style="font-size:42pt">Meditaciones de los <em style="font-style:italic">7 chakras</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">Color, sonido y atención, de la raíz a la corona</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Una meditación guiada para cada centro, una meditación completa,<br>un recorrido de 21 días y páginas para tu diario</p>
  </div>`, 3001);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Siete puntos de atención</h2>
  <p>En la tradición del yoga, los chakras (palabra sánscrita que significa «rueda») son siete centros de energía situados a lo largo de la columna, desde la base hasta la coronilla. Cada uno se asocia a un color, a un sonido y a una cualidad de la vida: la seguridad, la creatividad, la confianza, el amor, la expresión, la intuición y la paz.</p>
  <p>En este cuaderno los usamos como un mapa para meditar: llevas la atención a una zona del cuerpo, imaginas su color, entonas su sonido y repites una frase. Es una forma bonita y concreta de practicar la atención y de preguntarte cómo estás en cada área de tu vida.</p>
  <div class="orn">${wheel(16)}</div>
  ${dots(['<b>Parte 1 · El mapa:</b> los siete chakras de un vistazo y cómo practicar.', '<b>Parte 2 · Siete meditaciones:</b> una para cada centro, con preguntas para escribir.', '<b>Parte 3 · Recorrido completo</b> y un plan de 21 días.', '<b>Parte 4 · Diario</b> para anotar lo que notas.'])}
  <div class="box gold" style="margin-top:5mm"><b>Importante:</b> los chakras forman parte de una tradición espiritual, no de la medicina. Estas meditaciones son una práctica de bienestar y no diagnostican, curan ni sustituyen ningún tratamiento. Si una práctica te hace sentir mal, para y respira con normalidad.</div>`);

B.toc([
  ['Parte 1 · El mapa', ''], ['Los siete chakras', ''], ['Cómo practicar', ''],
  ['Parte 2 · Siete meditaciones', ''], ...CH.map((c, i) => [`${i + 1}. ${c[0]} · ${c[1]}`, c[3] ? c[5] : '']),
  ['Parte 3 · Recorrido completo', ''], ['Plan de 21 días', ''], ['Parte 4 · Diario', ''],
]);

divider('Parte 1', 'El mapa', 'De la tierra al cielo.');
page('light', `
  ${head('El mapa', 'Los siete chakras', 'Lo que dice la tradición de cada uno.')}
  <table style="width:100%;border-collapse:collapse;font-size:9.2pt;margin-top:2mm">
    <tr style="background:#f6ecd5"><th style="padding:2mm;width:8mm"></th><th style="padding:2mm;text-align:left">Chakra</th><th style="padding:2mm;text-align:left">Dónde</th><th style="padding:2mm;text-align:left">Sonido</th><th style="padding:2mm;text-align:left">Cualidad</th></tr>
    ${CH.slice().reverse().map((c) => `<tr><td style="padding:4mm 2mm;border-bottom:.2mm solid #e8dfc8"><span style="display:block;width:6mm;height:6mm;border-radius:50%;background:${c[3]}"></span></td><td style="padding:4mm 2mm;border-bottom:.2mm solid #e8dfc8"><b style="font-family:Literata;font-size:11pt">${c[0]}</b><br><i class="muted">${c[1]}</i></td><td style="padding:4mm 2mm;border-bottom:.2mm solid #e8dfc8">${c[2]}</td><td style="padding:4mm 2mm;border-bottom:.2mm solid #e8dfc8">${c[4]}</td><td style="padding:4mm 2mm;border-bottom:.2mm solid #e8dfc8">${esc(c[6])}</td></tr>`).join('')}
  </table>
  <h3 style="margin-top:6mm">¿Qué centro me llama hoy?</h3>${lines(4, 'tight')}`);
page('light', `
  ${head('Cómo practicar', 'Color, sonido y frase', 'Cada meditación sigue los mismos pasos.')}
  ${steps([
    ['Postura', 'Sentada o sentado, con la espalda recta. Si te cuesta, en una silla con los pies en el suelo.'],
    ['Lugar', 'Lleva la atención a la zona del cuerpo de ese chakra. Puedes poner la mano encima.'],
    ['Color', 'Imagina una luz de su color. Si no la ves, no pasa nada: basta con pensar en ella.'],
    ['Sonido', 'Entona su sílaba (lam, vam, ram, yam, ham, om) en voz baja, varias veces. Es opcional.'],
    ['Frase', 'Repite su afirmación tres veces y quédate un minuto en silencio.'],
    ['Escribe', 'Contesta las preguntas de la página siguiente. Ahí está la parte más útil.'],
  ])}
  <div class="box" style="margin-top:4mm"><b>Duración:</b> de 5 a 10 minutos cada una. Puedes leer el guion antes, grabarlo con tu voz (deja silencio en cada <b>· · ·</b>) o pedir a alguien que te lo lea.</div>`);

divider('Parte 2', 'Siete meditaciones', 'Un centro cada día, o el que necesites.');
const Q = {
  Raíz: ['¿Dónde y con quién me siento en casa?', '¿Qué me da seguridad ahora mismo?', '¿Qué pequeña rutina me ayudaría a sentirme más estable?'],
  Sacro: ['¿Qué actividad me hace perder la noción del tiempo?', '¿Qué emoción he guardado últimamente?', '¿Qué placer sencillo puedo regalarme esta semana?'],
  'Plexo solar': ['¿Qué logro reciente me hace sentir orgullo?', '¿Dónde me cuesta poner límites o decir que no?', '¿Qué decisión llevo tiempo aplazando?'],
  Corazón: ['¿A quién quiero agradecer algo?', '¿Hay alguien, incluida yo o yo mismo, a quien me gustaría perdonar?', '¿Cómo puedo cuidarme hoy como cuidaría a alguien que quiero?'],
  Garganta: ['¿Qué necesito decir y a quién?', '¿Cuándo me he callado por miedo?', '¿Cómo puedo decirlo con respeto y claridad?'],
  'Tercer ojo': ['¿Qué me está diciendo mi intuición últimamente?', '¿Qué imagen o sueño se repite?', '¿Qué haría si confiara un poco más en mí?'],
  Corona: ['¿Qué da sentido a mi vida?', '¿Cuándo me he sentido en paz de verdad?', '¿Qué puedo soltar para tener más calma?'],
};
CH.forEach((c, i) => {
  page('light', `
    ${head(`Chakra ${i + 1} · ${c[1]}`, `${c[0]}`, '')}
    <div style="display:flex;gap:3mm;flex-wrap:wrap;margin:1mm 0 4mm">${[['Color', `<span style="display:inline-block;width:3mm;height:3mm;border-radius:50%;background:${c[3]};vertical-align:middle"></span>`], ['Dónde', c[2]], ['Sonido', c[4]], ['Elemento', c[5]]].map(([k, v]) => `<span style="border:.3mm solid #e4d6ad;border-radius:99px;padding:1.2mm 3.5mm;font-size:9pt"><b>${k}:</b> ${v}</span>`).join('')}</div>
    <p class="muted" style="margin:0 0 3mm">${esc(c[6])}</p>
    <div style="border-left:1.4mm solid ${c[3]};padding-left:5mm;font-family:Literata;font-size:12.4pt;line-height:1.66;color:#2b2140">${c[8].map((t) => `<p style="margin:0 0 2.8mm">${esc(t).replace(/· · ·/g, '<span style="color:#d6af5b;letter-spacing:.2em">· · ·</span>')}</p>`).join('')}</div>
    <div class="box gold" style="margin-top:4mm;text-align:center;font-family:Literata;font-style:italic;font-size:13pt">«${esc(c[7])}»</div>
    <h3>Sensaciones, colores, imágenes</h3>${lines(8, 'tight')}`);
  page('light', `
    ${head(`Escribe · ${c[0]}`, 'Después de meditar', '')}
    ${Q[c[0]].map((q) => `<h3>${esc(q)}</h3>${lines(6, 'tight')}`).join('')}
    <h3>Cómo noto este centro hoy (1 a 5): ① ② ③ ④ ⑤</h3>`);
});

divider('Parte 3', 'Recorrido completo', 'Los siete colores en una sola práctica.');
page('light', `
  ${head('Meditación completa', 'El arcoíris interior', 'Unos 15 minutos. Para cuando tengas más tiempo.')}
  <div style="font-family:Literata;font-size:11.6pt;line-height:1.6;color:#2b2140">${[
    'Siéntate cómoda o cómodo y cierra los ojos. Respira hondo tres veces. · · ·',
    ...CH.map((c) => `Lleva la atención a ${c[2].toLowerCase()}. Imagina una luz de color ${['rojo', 'naranja', 'amarillo', 'verde', 'azul cielo', 'índigo', 'violeta'][CH.indexOf(c)]}. ${c[4] === 'Silencio' ? 'Quédate en silencio.' : `Entona «${c[4].toLowerCase()}» una vez.`} Dite: «${c[7]}» · · ·`),
    'Imagina ahora los siete colores encendidos a la vez, de la raíz a la corona. Respira con todos ellos. · · ·',
    'Vuelve despacio: nota el peso del cuerpo, mueve los dedos y abre los ojos.',
  ].map((t) => `<p style="margin:0 0 3mm">${esc(t).replace(/· · ·/g, '<span style="color:#d6af5b;letter-spacing:.2em">· · ·</span>')}</p>`).join('')}</div>`);
page('light', `
  ${head('Plan', 'Recorrido de 21 días', 'Tres semanas, de la raíz a la corona, tres veces.')}
  <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2.6mm;margin-top:4mm">${Array.from({ length: 21 }, (_, k) => { const c = CH[k % 7]; return `<div style="border:.3mm solid #e8dcbc;border-radius:2mm;padding:2.5mm;text-align:center;height:40mm"><div style="font-family:Literata;color:#8a6a2a;font-size:11pt">Día ${k + 1}</div><span style="display:block;width:8mm;height:8mm;border-radius:50%;background:${c[3]};margin:2.5mm auto"></span><div style="font-size:8.4pt">${c[0]}</div><div style="width:6mm;height:6mm;border:.35mm solid #d6af5b;border-radius:1mm;margin:3mm auto 0"></div></div>`; }).join('')}</div>
  <div class="box" style="margin-top:6mm">Marca la casilla cada día. El día 7, el 14 y el 21 haz la meditación completa del arcoíris si tienes tiempo.</div>
  <h3>Lo que noté al terminar las tres semanas</h3>${lines(5, 'tight')}`);

divider('Parte 4', 'Diario', 'Para ver tu camino.');
for (let w = 0; w < 3; w++) {
  page('light', `
    ${head('Diario', `Semana ${w + 1}`, 'Una fila por día.')}
    <table style="width:100%;border-collapse:collapse;font-size:8.8pt;margin-top:2mm">
      <tr style="background:#f6ecd5"><th style="padding:1.8mm;width:16mm">Día</th><th style="padding:1.8mm;width:26mm">Chakra</th><th style="padding:1.8mm;width:12mm">Min</th><th style="padding:1.8mm">Lo que noté · imágenes · emociones</th></tr>
      ${CH.map((c, k) => `<tr style="height:27mm"><td style="border-bottom:.2mm solid #e8dfc8;font-family:Literata;color:#8a6a2a">${w * 7 + k + 1}</td><td style="border-bottom:.2mm solid #e8dfc8;border-left:.2mm solid #f0e8d4;padding-left:2mm"><span style="display:inline-block;width:3mm;height:3mm;border-radius:50%;background:${c[3]};margin-right:1.5mm"></span>${c[0]}</td><td style="border-bottom:.2mm solid #e8dfc8;border-left:.2mm solid #f0e8d4"></td><td style="border-bottom:.2mm solid #e8dfc8;border-left:.2mm solid #f0e8d4"></td></tr>`).join('')}
    </table>`);
}

B.closing('De la raíz<br><em>a la corona.</em>', 'Para meditar con temporizador y más meditaciones guiadas gratis, visita');
L.toPdf(L.doc('Meditaciones de los 7 chakras', B.P), path.join(__dirname, 'out', 'meditaciones-chakras.pdf')).then(() => console.log('chk pages', B.count()));
