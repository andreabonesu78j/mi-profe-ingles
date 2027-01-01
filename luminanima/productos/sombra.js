// Producto de pago: «Luz y sombra: cuaderno para conocer tu lado oculto» → out/cuaderno-luz-y-sombra.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps } = require('./bookkit');

// Icon: a circle half light, half shadow, with a small star; outline only when it is a big watermark.
function halfIcon(size = 60, halo = false) {
  const big = size >= 400;
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#d6af5b"/></linearGradient>
  <radialGradient id="sh" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#sh)"/>' : ''}
  <circle cx="50" cy="50" r="36" fill="${big ? 'none' : '#4a3a73'}" stroke="#d6af5b" stroke-width="${big ? 1.6 : 2}"/>
  <path d="M50 14a36 36 0 0 1 0 72z" fill="${big ? 'none' : 'url(#sg)'}" ${big ? 'stroke="#d6af5b" stroke-width="1.6"' : ''}/>
  <circle cx="34" cy="50" r="5" fill="${big ? 'none' : '#f3e2b0'}" ${big ? 'stroke="#d6af5b"' : ''}/>
  <circle cx="66" cy="50" r="5" fill="${big ? 'none' : '#4a3a73'}" ${big ? 'stroke="#d6af5b"' : ''}/></svg>`;
}

const B = book('Luz y sombra · Luminanima', halfIcon, 2500);
const { page, head, divider } = B;

page('dark', `
  <div class="center" style="margin-top:28mm">${halfIcon(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Cuaderno imprimible · Luminanima</div>
    <h1 style="font-size:46pt">Luz y <em style="font-style:italic">sombra</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">Un cuaderno para conocer tu lado oculto</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">30 preguntas en tres etapas, el ejercicio del espejo,<br>tus dones escondidos y una carta para hacer las paces contigo</p>
  </div>`, 2501);

page('light', `
  <div class="kicker">Antes de empezar</div>
  <h2>Un aviso con cariño</h2>
  <div class="box gold"><b>Este cuaderno puede remover emociones.</b> Mirar lo que solemos esconder a veces trae enfado, vergüenza, tristeza o recuerdos difíciles. Es normal, y por eso conviene ir despacio.
  ${dots(['Es una herramienta de autoconocimiento y bienestar. <b>No es una terapia ni sustituye la ayuda profesional.</b>', 'Si viviste abusos, violencia o un trauma, o estás en un momento muy frágil, te recomendamos hacer este trabajo acompañada o acompañado por un profesional.', 'Puedes saltarte cualquier pregunta y parar cuando quieras. No hay que terminar nada.', 'Si en algún momento te sientes desbordada o desbordado, deja el cuaderno, usa tu kit de calma y habla con alguien de confianza.', 'Si piensas en hacerte daño: en España llama gratis al 024 (24 horas); en México, a la Línea de la Vida (800 911 2000). En una emergencia, 112 o 911.'])}</div>
  <h3>¿Qué es la sombra?</h3>
  <p>Llamamos «sombra» a las partes de nosotros que aprendimos a esconder porque no estaban bien vistas: el enfado, la envidia, la necesidad, la ambición, la tristeza… pero también talentos y deseos que no nos permitimos. No desaparecen por esconderlas: salen en reacciones que no entendemos, en lo que nos molesta de otras personas o en lo que admiramos sin atrevernos.</p>
  <p>Mirar la sombra no es buscar lo malo de ti. Es recuperar partes tuyas para vivir con más libertad y menos peso.</p>`);

page('light', `
  ${head('Tu red', 'Mi kit de calma', 'Rellénalo antes de empezar. Vuelve aquí cuando lo necesites.')}
  <div class="two">${[['Algo que me calma en 5 minutos', 3], ['Una persona a la que puedo llamar', 3], ['Un lugar donde me siento bien', 3], ['Lo que me digo cuando me cuesta', 3]].map(([t, n]) => `<div><h3 style="font-size:11.4pt">${t}</h3>${lines(n, 'tight')}</div>`).join('')}</div>
  <div class="box" style="margin-top:5mm"><b>Respiración para volver:</b> toma aire contando 4 y suéltalo contando 6. Repite diez veces. Después nombra cinco cosas que ves a tu alrededor.</div>
  <h3>Cómo usar este cuaderno</h3>
  ${dots(['Una pregunta al día, de 10 a 20 minutos, en un momento tranquilo.', 'Escribe sin corregir y sin juzgarte. Nadie más va a leerlo.', 'Al terminar, haz algo amable para ti: un té, un paseo, una ducha.', 'Si una pregunta te remueve mucho, sáltala. Puedes volver otro día o no volver.'])}`);

B.toc([
  ['Parte 1 · Ver', ''], ['Diez preguntas para descubrir', ''],
  ['Parte 2 · Comprender', ''], ['El espejo', 'Lo que me molesta de otros'], ['Diez preguntas para entender', ''],
  ['Parte 3 · Abrazar', ''], ['Mis dones escondidos', 'Lo que admiro'], ['Diez preguntas para integrar', ''], ['Carta a mi sombra', ''], ['Frases para hacer las paces', ''],
  ['Al terminar', ''], ['Lo que he descubierto', ''], ['Cómo me cuido a partir de ahora', ''],
]);

const ASK = [
  ['Ver', [
    ['¿Qué emoción me cuesta más mostrar delante de otras personas?', '¿Qué creo que pasaría si la mostrara?'],
    ['¿Qué frases escuchaba de pequeña o pequeño sobre cómo «había que ser»?', '¿Cuáles sigo cumpliendo sin darme cuenta?'],
    ['¿Qué parte de mí escondo para que me quieran?', 'Piensa en el trabajo, la familia, la pareja o las amistades.'],
    ['¿En qué situaciones reacciono con más fuerza de la que la situación merece?', 'Describe la última vez.'],
    ['¿Qué me da vergüenza de mí?', 'Escríbelo con suavidad, como si se lo contaras a una amiga.'],
    ['¿Qué envidio de otras personas?', 'La envidia suele señalar algo que deseo para mí.'],
    ['¿Qué digo que «nunca haría»?', '¿Hay alguna parte de mí que en el fondo sí querría?'],
    ['¿Qué críticas me duelen más?', '¿Qué tocan dentro de mí?'],
    ['¿Qué necesidad me cuesta pedir?', 'Ayuda, tiempo, cariño, descanso, reconocimiento…'],
    ['¿Qué parte de mi carácter intento controlar todo el tiempo?', '¿Qué energía me cuesta ese control?'],
  ]],
  ['Comprender', [
    ['¿De dónde viene la regla de no sentir o no mostrar eso?', '¿Quién me la enseñó y para qué me sirvió entonces?'],
    ['¿Qué me protegía esconder esa parte cuando era pequeña o pequeño?', 'Agradece a esa niña o niño su forma de cuidarse.'],
    ['¿Qué pierdo hoy por seguir escondiéndola?', 'En relaciones, salud, alegría, oportunidades.'],
    ['Cuando me enfado, ¿qué hay debajo?', 'Muchas veces hay miedo, tristeza o una necesidad no atendida.'],
    ['¿Qué patrón se repite en mis relaciones?', '¿Qué papel suelo tener yo en él?'],
    ['¿Qué me digo cuando me equivoco?', '¿Le hablaría así a alguien que quiero?'],
    ['¿En qué me parezco a la persona que más me cuesta?', 'Con curiosidad, sin culpa.'],
    ['¿Qué juicio hago de los demás que en realidad me hago a mí?', 'Por ejemplo: «es una egoísta» / «no me permito pensar en mí».'],
    ['¿Qué deseo he dejado de lado porque «no era para mí»?', '¿Quién decidió eso?'],
    ['¿Qué emoción escondida me está pidiendo atención estos días?', 'Escucha qué necesita.'],
  ]],
  ['Abrazar', [
    ['¿Qué tiene de bueno la parte de mí que escondía?', 'El enfado también sabe poner límites. La tristeza también sabe soltar.'],
    ['¿Cómo podría expresarla de una forma sana?', 'Un primer paso pequeño y seguro.'],
    ['¿Qué necesito oír para sentirme suficiente?', 'Escríbelo y léelo en voz alta.'],
    ['¿Qué me perdono hoy?', 'No hace falta perdonarlo todo. Empieza por algo pequeño.'],
    ['¿Qué límite me ayudaría a cuidar esa parte de mí?', '¿Con quién y cómo lo diría?'],
    ['¿Qué talento escondido quiero sacar a la luz?', 'Lo que hacías de pequeña o pequeño, lo que admiras, lo que te da ganas.'],
    ['¿Cómo sería un día en el que me permito ser entera o entero?', 'Descríbelo con detalle.'],
    ['¿Qué persona de mi vida me acepta tal como soy?', '¿Qué aprendo de cómo me mira?'],
    ['¿Qué quiero hacer distinto la próxima vez que salte mi sombra?', 'Escribe tu plan: notar, respirar, nombrar, elegir.'],
    ['¿Qué me ha enseñado este viaje?', 'Lo que me llevo y lo que dejo aquí.'],
  ]],
];
const askPage = (part, i, list) => page('light', `
  ${head(`Parte ${part} · ${ASK[part - 1][0]}`, `Preguntas ${(part - 1) * 10 + i + 1} y ${(part - 1) * 10 + i + 2}`, '')}
  ${list.map(([qq, hint], j) => `<div style="margin-top:${j ? 6 : 2}mm"><div style="display:flex;gap:3mm;align-items:baseline"><span style="font-family:Literata;font-size:20pt;color:#d6af5b">${(part - 1) * 10 + i + j + 1}</span><div><div style="font-family:Literata;font-size:13.4pt;line-height:1.25">${esc(qq)}</div><div class="muted" style="font-size:9pt;margin-top:1mm">${esc(hint)}</div></div></div>${lines(10, 'tight')}</div>`).join('')}
  <div style="display:flex;gap:4mm;align-items:center;font-size:8.6pt;margin-top:3mm" class="muted">Después de escribir me siento: ○ más ligera/o ○ igual ○ removida/o ○ necesito parar</div>`);

/* ---------- 1. Ver ---------- */
divider('Parte 1', 'Ver', 'Lo que no se mira no se puede cambiar.');
for (let i = 0; i < 10; i += 2) askPage(1, i, ASK[0][1].slice(i, i + 2));

/* ---------- 2. Comprender ---------- */
divider('Parte 2', 'Comprender', 'Cada parte escondida tuvo un motivo.');
page('light', `
  ${head('Ejercicio', 'El espejo', 'Lo que nos molesta mucho de otras personas a veces habla de nosotros.')}
  <p>Piensa en personas que te irritan mucho. Escribe qué rasgo concreto te molesta y luego, con honestidad y sin culparte, busca dónde aparece ese rasgo en ti, aunque sea en pequeño o al revés (por ejemplo, alguien te parece egoísta porque tú nunca te permites pensar en ti).</p>
  <table style="width:100%;border-collapse:collapse;font-size:9pt;margin-top:3mm">
    <tr style="background:#f6ecd5"><th style="padding:2mm;text-align:left;width:32mm">Persona</th><th style="padding:2mm;text-align:left;width:46mm">Lo que me molesta</th><th style="padding:2mm;text-align:left">Dónde aparece en mí</th></tr>
    ${'<tr style="height:22mm"><td style="border-bottom:.2mm solid #e8dfc8"></td><td style="border-bottom:.2mm solid #e8dfc8;border-left:.2mm solid #f0e8d4"></td><td style="border-bottom:.2mm solid #e8dfc8;border-left:.2mm solid #f0e8d4"></td></tr>'.repeat(6)}
  </table>
  <div class="box" style="margin-top:4mm"><b>Ojo:</b> esto no significa que la otra persona tenga razón ni que debas aguantar un trato injusto. El espejo sirve para conocerte, no para culparte.</div>`);
for (let i = 0; i < 10; i += 2) askPage(2, i, ASK[1][1].slice(i, i + 2));

/* ---------- 3. Abrazar ---------- */
divider('Parte 3', 'Abrazar', 'Tu sombra también guarda oro.');
page('light', `
  ${head('Ejercicio', 'Mis dones escondidos', 'Lo que admiras mucho en otras personas también puede ser tuyo.')}
  <p>La sombra no solo guarda lo que nos molesta. También guarda talentos que no nos permitimos: la valentía, la creatividad, la alegría, el liderazgo. A menudo los vemos primero en otras personas.</p>
  <table style="width:100%;border-collapse:collapse;font-size:9pt;margin-top:3mm">
    <tr style="background:#efe8f8"><th style="padding:2mm;text-align:left;width:32mm">Persona</th><th style="padding:2mm;text-align:left;width:46mm">Lo que admiro</th><th style="padding:2mm;text-align:left">Un paso pequeño para vivirlo yo</th></tr>
    ${'<tr style="height:22mm"><td style="border-bottom:.2mm solid #e8dfc8"></td><td style="border-bottom:.2mm solid #e8dfc8;border-left:.2mm solid #f0e8d4"></td><td style="border-bottom:.2mm solid #e8dfc8;border-left:.2mm solid #f0e8d4"></td></tr>'.repeat(6)}
  </table>`);
for (let i = 0; i < 10; i += 2) askPage(3, i, ASK[2][1].slice(i, i + 2));
page('light', `
  ${head('Para escribir', 'Carta a mi sombra', 'Escríbele a esa parte de ti que escondías. Puedes empezar así:')}
  <p style="font-family:Literata;font-style:italic;font-size:12pt;color:#5b4a7a">«Querida parte de mí que he escondido tanto tiempo: hoy quiero decirte que…»</p>
  ${lines(26, 'tight')}`);
const PHR = ['Todas mis emociones tienen un lugar.', 'Puedo sentir enfado y seguir siendo buena persona.', 'No tengo que ser perfecta o perfecto para que me quieran.', 'Mis necesidades importan.', 'Me permito brillar.', 'Lo que escondí también me protegió.', 'Puedo equivocarme y aprender.', 'Me miro con curiosidad, no con juicio.', 'Soy luz y soy sombra, y las dos son mías.', 'Elijo tratarme con ternura.', 'Puedo poner límites con amor.', 'Hoy me acepto un poco más.'];
page('light', `
  ${head('Para releer', 'Frases para hacer las paces', 'Elige una cada semana. Escríbela en un papel y llévala contigo.')}
  <div class="two" style="font-family:Literata;font-style:italic;font-size:12.6pt;line-height:2.1">${[PHR.slice(0, 6), PHR.slice(6)].map((c) => `<div>${dots(c.map(esc))}</div>`).join('')}</div>
  <h3>Mi propia frase</h3>${lines(2, 'tight')}
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4mm;margin-top:6mm">${PHR.slice(0, 6).map((t, i) => `<div style="border:.4mm dashed #d6af5b;border-radius:3mm;height:36mm;display:grid;place-items:center;text-align:center;padding:4mm;${i % 2 ? 'background:linear-gradient(160deg,#2b2140,#4a3a73);color:#f4efe2' : 'background:#fffaf0'};font-family:Literata;font-style:italic;font-size:11pt">${esc(t)}</div>`).join('')}</div>`);

/* ---------- Al terminar ---------- */
divider('Al terminar', 'Más entera, más entero', 'Lo que has mirado ya no pesa igual.');
page('light', `
  ${head('Resumen', 'Lo que he descubierto', 'Vuelve a leer tus páginas y responde con calma.')}
  <h3>Las partes de mí que estaban escondidas</h3>${lines(4, 'tight')}
  <h3>Lo que me protegían</h3>${lines(3, 'tight')}
  <h3>Los dones que quiero recuperar</h3>${lines(3, 'tight')}
  <h3>La pregunta que más me ha removido y por qué</h3>${lines(4, 'tight')}
  <h3>Lo que me ha sorprendido de mí</h3>${lines(4, 'tight')}`);
page('light', `
  ${head('Desde hoy', 'Cómo me cuido a partir de ahora', 'Un plan sencillo para cuando la sombra vuelva a aparecer.')}
  ${steps([
    ['Notar', 'Una reacción fuerte, una crítica que duele, una envidia. Es la señal.'],
    ['Respirar', 'Antes de actuar, toma aire contando 4 y suéltalo contando 6.'],
    ['Nombrar', '«Esto es mi enfado», «esto es mi miedo a no ser suficiente».'],
    ['Preguntar', '¿Qué necesito ahora mismo?'],
    ['Elegir', 'Responder desde lo que necesito, no desde la costumbre.'],
  ])}
  <h3>Mis señales de que la sombra está saltando</h3>${lines(3, 'tight')}
  <h3>Lo que me ayuda en esos momentos</h3>${lines(3, 'tight')}
  <h3>Si necesito más apoyo, puedo…</h3>${lines(2, 'tight')}`);

B.closing('Luz y sombra.<br><em>Todo tú.</em>', 'Para seguir con prácticas de escritura, respiración y rituales sencillos, visita');
L.toPdf(L.doc('Luz y sombra', B.P), path.join(__dirname, 'out', 'cuaderno-luz-y-sombra.pdf')).then(() => console.log('sombra pages', B.count()));
