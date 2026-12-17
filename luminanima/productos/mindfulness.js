// Producto de pago: «Mindfulness en 21 días» → out/mindfulness-21-dias.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps } = require('./bookkit');

function leaf(size = 60, halo = false) {
  const big = size >= 400;
  const f = (c) => (big ? 'fill="none" stroke="#d6af5b" stroke-width="1.5"' : `fill="${c}"`);
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#9cc59a"/></linearGradient>
  <radialGradient id="mh" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#mh)"/>' : ''}
  <circle cx="50" cy="50" r="40" fill="none" stroke="#d6af5b" stroke-width="${big ? 1.5 : 2}" stroke-dasharray="3 5"/>
  <path d="M28 72C28 40 50 22 76 22c0 30-18 50-48 50z" ${f('url(#mg)')}/>
  <path d="M28 72C42 58 54 46 66 32" fill="none" stroke="#d6af5b" stroke-width="${big ? 1.2 : 1.6}" stroke-linecap="round"/></svg>`;
}

const DAYS = [
  ['Semana 1 · Volver al cuerpo', [
    ['Tres respiraciones', 'Antes de cada comida, para y respira tres veces notando el aire entrar y salir.', 'Fíjate en cómo cambia tu forma de comer después de parar.'],
    ['El primer sorbo', 'Bebe el primer sorbo del café, té o agua de la mañana en silencio y con toda tu atención: temperatura, sabor, olor.', '¿Qué notaste que normalmente se te escapa?'],
    ['Pies en el suelo', 'Tres veces hoy, nota tus pies apoyados: el peso, la temperatura, el contacto con el zapato.', 'Pon una alarma suave para acordarte.'],
    ['La ducha atenta', 'Dúchate sin planear el día: siente el agua, el olor del jabón, el sonido.', 'Cuando la mente se vaya, vuelve al agua.'],
    ['Escaneo de un minuto', 'Recorre el cuerpo de los pies a la cabeza en un minuto. Solo notar.', '¿Dónde guardas la tensión hoy?'],
    ['Comer una fruta', 'Come una fruta despacio, como si fuera la primera vez: mírala, huélela, saborea cada bocado.', 'Escribe tres palabras sobre su sabor.'],
    ['Repaso', 'Repite tu práctica favorita de la semana y escribe por qué te gustó.', 'Mira tu semana: ¿qué ha cambiado?'],
  ]],
  ['Semana 2 · La mente y las emociones', [
    ['Nombrar', 'Cuando notes una emoción, ponle nombre en silencio: «esto es enfado», «esto es nervio».', 'Nombrar ayuda a tomar distancia.'],
    ['Pensamientos como nubes', 'Cinco minutos sentada o sentado viendo pasar los pensamientos como nubes, sin seguirlos.', '¿Qué tipo de pensamientos aparecían más?'],
    ['La pausa STOP', 'Una vez al día: Para, Toma aire, Observa qué sientes, Prosigue con calma.', 'Úsala antes de contestar un mensaje que te altere.'],
    ['Escuchar de verdad', 'En una conversación, escucha sin preparar tu respuesta. Mira a la persona.', '¿Qué aprendiste que no habrías oído?'],
    ['El móvil consciente', 'Antes de desbloquear el móvil, pregúntate: «¿para qué?». Respira una vez.', 'Cuenta cuántas veces lo hiciste.'],
    ['Esperar sin pantalla', 'En una cola o un semáforo, en lugar de mirar el móvil, observa lo que te rodea.', '¿Qué descubriste?'],
    ['Repaso', 'Repite tu práctica favorita de la semana y escribe lo que notaste.', '¿Qué emoción te visitó más esta semana?'],
  ]],
  ['Semana 3 · Llevarlo a la vida', [
    ['Caminar atento', 'Diez minutos caminando sin auriculares, notando los pasos, el aire y los sonidos.', '¿Cómo te sentiste al llegar?'],
    ['Una tarea en presente', 'Elige una tarea rutinaria (fregar, doblar ropa) y hazla con toda tu atención.', 'La rutina como meditación.'],
    ['Gratitud atenta', 'Antes de dormir, recuerda tres momentos del día con detalle: dónde, con quién, qué sentiste.', 'Escríbelos.'],
    ['Amabilidad', 'Haz un gesto amable consciente, sin esperar nada. Nota cómo te sientes después.', '¿Qué hiciste y cómo reaccionó tu cuerpo?'],
    ['Un rato sin hacer nada', 'Diez minutos sin hacer nada: sin móvil, sin libro, sin tareas. Solo estar.', '¿Fue fácil o difícil? ¿Por qué?'],
    ['Diez minutos sentada o sentado', 'Medita diez minutos con la respiración como ancla. Usa el temporizador de luminanima.com.', 'Compáralo con el día 1.'],
    ['Cierre', 'Relee tus 21 días y elige tres prácticas para quedarte.', 'Escribe tu plan de mindfulness para el próximo mes.'],
  ]],
];

const B = book('Mindfulness en 21 días · Luminanima', leaf, 3100);
const { page, head, divider } = B;

page('dark', `
  <div class="center" style="margin-top:28mm">${leaf(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Cuaderno imprimible · Luminanima</div>
    <h1 style="font-size:42pt">Mindfulness <em style="font-style:italic">en 21 días</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">Atención plena para la vida de cada día</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Una práctica sencilla para cada día, de 1 a 10 minutos,<br>con su página para escribir y un tracker de hábito</p>
  </div>`, 3101);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Estar donde estás</h2>
  <p>Mindfulness, o atención plena, es darte cuenta de lo que está pasando ahora mismo, dentro y fuera de ti, con curiosidad y sin juzgar. No requiere cojines ni horas de silencio: se practica mientras comes, caminas, te duchas o hablas con alguien.</p>
  <p>Este cuaderno te propone 21 prácticas cortas, una al día, organizadas en tres semanas: volver al cuerpo, observar la mente y las emociones, y llevar la atención a tu vida. La mayoría duran menos de cinco minutos.</p>
  <div class="orn">${leaf(16)}</div>
  ${steps([
    ['Lee la práctica por la mañana', 'Así la tendrás en mente durante el día.'],
    ['Practica cuando toque', 'Algunas son en un momento concreto: la ducha, la comida, antes de dormir.'],
    ['Escribe por la noche', 'Dos o tres líneas bastan. Marca también tu tracker.'],
  ])}
  <div class="box gold" style="margin-top:5mm"><b>Importante:</b> este cuaderno es una herramienta de bienestar y no sustituye la ayuda médica ni psicológica. Si estás pasando un momento muy difícil, pide ayuda: en España, 024; en México, Línea de la Vida 800 911 2000; en una emergencia, 112 o 911.</div>`);

B.toc([
  ['Antes de empezar', ''], ...DAYS.map((w) => [w[0], '7 prácticas']), ['Tracker de 21 días', ''], ['Después de los 21 días', ''],
]);

page('light', `
  ${head('Antes de empezar', 'Cómo estoy hoy', 'Contesta ahora y vuelve a hacerlo el día 21.')}
  ${['¿Cuántas veces al día siento que voy «en piloto automático»?', '¿Qué me roba más la atención?', '¿Cómo duermo y cómo me levanto?', '¿Qué emoción siento más a menudo?', '¿Qué quiero conseguir con estos 21 días?'].map((q) => `<h3>${q}</h3>${lines(4, 'tight')}`).join('')}`);

let n = 0;
DAYS.forEach(([wname, days], wi) => {
  divider(`Semana ${wi + 1}`, wname.split(' · ')[1], ['Lo que sientes, aquí y ahora.', 'Ver pasar lo que piensas.', 'La atención, en todo lo que haces.'][wi]);
  for (let k = 0; k < days.length; k += 1) {
    page('light', days.slice(k, k + 1).map(([t, p, q]) => {
      n++;
      return `<div style="${k + 1 < days.length || days.length % 2 === 0 ? '' : ''}margin-bottom:6mm">
        <div class="kicker">Día ${n}</div><h2 style="margin:1mm 0 2mm;font-size:20pt">${esc(t)}</h2>
        <div class="box" style="font-size:10.4pt"><b>La práctica:</b> ${esc(p)}</div>
        <p class="muted" style="font-size:9.4pt;margin:2mm 0">${esc(q)}</p>
        <div style="display:flex;justify-content:space-between;font-size:8.8pt"><span>Hecho ☐</span><span>Me costó: ① ② ③ ④ ⑤</span></div>
        ${'<h3>Lo que noté</h3>' + lines(13, 'tight') + '<h3>Una palabra para hoy</h3>' + lines(1, 'tight')}</div>`;
    }).join(''));
  }
});

page('light', `
  ${head('Tracker', '21 días de atención', 'Colorea un círculo cada día que practiques.')}
  <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4mm;margin-top:5mm">${DAYS.flatMap((w) => w[1]).map((d, k) => `<div style="text-align:center"><div style="width:20mm;height:20mm;margin:0 auto;border:.4mm solid #d6af5b;border-radius:50%;display:grid;place-items:center;font-family:Literata;font-size:13pt;color:#8a6a2a">${k + 1}</div><div style="font-size:7.4pt;margin-top:1.2mm;line-height:1.25">${esc(d[0])}</div></div>`).join('')}</div>
  <div class="box gold" style="margin-top:8mm"><b>Si un día no puedes</b>, no empieces de nuevo: sigue al día siguiente. Lo importante es volver.</div>
  <h3>Mi recompensa al terminar</h3>${lines(3, 'tight')}`);
page('light', `
  ${head('Día 21', 'Después de los 21 días', 'Compara con lo que escribiste el primer día.')}
  ${['¿Cuántas veces al día voy ahora en piloto automático?', '¿Qué práctica me ha sorprendido más?', '¿Qué ha cambiado en cómo me siento?', 'Las tres prácticas que me quedo', 'Mi plan para el próximo mes'].map((q) => `<h3>${q}</h3>${lines(4, 'tight')}`).join('')}`);

B.closing('Aquí.<br><em>Ahora.</em>', 'Para meditar con temporizador y más prácticas guiadas gratis, visita');
L.toPdf(L.doc('Mindfulness en 21 días', B.P), path.join(__dirname, 'out', 'mindfulness-21-dias.pdf')).then(() => console.log('mf pages', B.count()));
