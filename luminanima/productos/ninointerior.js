// Producto de pago: «Tu niña o niño interior: 21 días para escucharte con ternura» → out/cuaderno-nino-interior.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps } = require('./bookkit');

function kite(size = 60, halo = false) {
  if (size >= 400) return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120"><path d="M50 6 L78 40 L50 74 L22 40Z M50 6V74 M22 40H78" fill="none" stroke="#d6af5b" stroke-width="1.4"/><path d="M50 74c-4 8 6 10 2 18s6 8 4 14" fill="none" stroke="#d6af5b" stroke-width="1.2"/></svg>`;
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><linearGradient id="kg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#d6af5b"/></linearGradient>
  <radialGradient id="kh" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="44" r="60" fill="url(#kh)"/>' : ''}
  <path d="M50 6 L78 40 L50 74 L22 40Z" fill="url(#kg)"/>
  <path d="M50 6V74M22 40H78" stroke="#b08a3e" stroke-width="1" opacity=".6"/>
  <path d="M50 74c-4 8 6 10 2 18s6 8 4 14" fill="none" stroke="#e7cf8f" stroke-width="1.6" stroke-linecap="round"/>
  ${[[47, 84], [55, 95]].map(([x, y]) => `<path d="M${x} ${y}l-5 -3v6z" fill="#e7cf8f"/>`).join('')}
  ${[[86, 14, 2], [14, 20, 1.6], [88, 64, 1.3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f3e2b0"/>`).join('')}</svg>`;
}

const B = book('Tu niña o niño interior · Luminanima', kite, 1700);
const { page, head, divider } = B;

// [title, idea, exercise, question, phrase for your inner child]
const DAYS = [
  // Semana 1 · Recordar
  ['Una foto de entonces', 'Mirar una foto de cuando eras pequeña o pequeño es una forma suave de empezar.', 'Busca una foto tuya de niña o niño. Si no tienes, dibújate como te recuerdas. Mírala un minuto en silencio y describe lo que ves: la ropa, la cara, lo que parece sentir.', '¿Qué me gustaría decirle a esa criatura?', 'Te veo.'],
  ['Lo que me encantaba', 'De pequeños sabemos muy bien qué nos hace felices.', 'Escribe al menos diez cosas que te encantaban hacer de pequeña o pequeño: juegos, comidas, canciones, lugares, olores.', '¿Cuáles de esas cosas he dejado de hacer? ¿Por qué?', 'Lo que te gustaba importa.'],
  ['Un lugar seguro', 'Casi todas las personas tuvieron algún rincón donde se sentían bien: una casa, un árbol, una persona.', 'Describe con detalle un lugar o una persona con quien te sentías a salvo de pequeña o pequeño. Si no lo encuentras, imagina cómo te habría gustado que fuera.', '¿Qué tenía ese lugar o esa persona que me hacía sentir bien?', 'Aquí estás a salvo.'],
  ['Mi historia en tres palabras', 'A veces cargamos etiquetas de la infancia sin darnos cuenta.', 'Escribe cómo te describían de pequeña o pequeño («la responsable», «el travieso», «la callada»…). Al lado, escribe si esa palabra te ayudó o te pesó.', '¿Qué etiqueta sigo llevando hoy?', 'No eres solo lo que decían de ti.'],
  ['Lo que se esperaba de mí', 'Los niños aprenden muy pronto qué tienen que hacer para ser queridos.', 'Completa: «Para que me quisieran, tenía que…». Escribe todas las frases que te salgan.', '¿Sigo haciendo eso de adulta o adulto?', 'Mereces cariño sin tener que ganártelo.'],
  ['Una alegría pequeña', 'También hubo días buenos. Merecen su sitio.', 'Escribe un recuerdo feliz de tu infancia con todos los detalles que puedas: dónde estabas, quién estaba, qué olía, qué sonaba.', '¿Qué siento en el cuerpo al recordarlo?', 'Tu alegría sigue aquí.'],
  ['Repaso de la semana 1', 'Una pausa para mirar lo que has recordado.', 'Relee los días anteriores y subraya lo que más te ha movido. Si algo te ha pesado, escribe aquí cómo lo has cuidado.', '¿Qué he descubierto de la niña o el niño que fui?', 'Gracias por dejarte ver.'],
  // Semana 2 · Escuchar
  ['Lo que necesitaba', 'Detrás de muchas heridas hay una necesidad que no se cubrió: atención, calma, juego, protección, que te escucharan.', 'De esta lista, rodea lo que te faltó alguna vez de pequeña o pequeño: atención, abrazos, calma en casa, que me escucharan, jugar, que me protegieran, que me dijeran que lo hacía bien, tiempo sin prisa, que respetaran mis noes.', '¿Cómo busco hoy eso que me faltó?', 'Lo que necesitabas era importante.'],
  ['Lo que necesitaba oír', 'Hay frases que nos habría gustado escuchar y nunca llegaron.', 'Escribe cinco frases que te habría gustado oír de pequeña o pequeño. Después léelas en voz alta, despacio, como si se las dijeras a esa criatura.', '¿Cuál me ha costado más leer?', 'Estoy orgullosa u orgulloso de ti.'],
  ['Una carta a mi niña o niño', 'Escribir a quien fuiste es uno de los ejercicios más tiernos de este cuaderno.', 'Escríbele una carta. Cuéntale quién eres ahora, qué has aprendido y lo que te gustaría que supiera. Habla con el cariño con el que hablarías a una criatura que quieres.', '¿Cómo me he sentido al escribirla?', 'No estás sola. No estás solo.'],
  ['La respuesta', 'Ahora le toca hablar a ella o a él.', 'Coge el bolígrafo con la mano con la que no escribes y deja que tu niña o niño interior te conteste. No importa la letra ni la ortografía: escribe lo primero que salga.', '¿Qué me ha sorprendido de la respuesta?', 'Tu voz cuenta.'],
  ['Mis emociones de entonces', 'Hay emociones que de pequeños no nos dejaban sentir: enfado, tristeza, miedo.', 'Escribe qué emociones estaban permitidas en tu casa y cuáles no. Al lado, cómo vives hoy cada una.', '¿Qué emoción me cuesta todavía mostrar?', 'Todas tus emociones son bienvenidas.'],
  ['Mi niña o niño en mi día a día', 'A veces reaccionamos como cuando teníamos siete años, sin darnos cuenta.', 'Piensa en una situación reciente en la que reaccionaste de forma muy intensa. Pregúntate: ¿qué edad sentía que tenía en ese momento? ¿Qué necesitaba?', '¿Qué le diría hoy a esa parte de mí?', 'Ahora hay una persona adulta que te cuida.'],
  ['Repaso de la semana 2', 'Una pausa para mirar lo que has escuchado.', 'Relee tus cartas. Escribe tres cosas que tu niña o niño interior te ha pedido esta semana.', '¿Qué puedo empezar a darle desde hoy?', 'Te escucho.'],
  // Semana 3 · Cuidar
  ['Una cita para jugar', 'Jugar no es solo cosa de niños: es una forma de descansar y de volver a ti.', 'Elige una cosa de la lista del día 2 y hazla hoy, aunque sea diez minutos: colorear, columpiarte, bailar, hacer una tarta, construir algo.', '¿Qué he sentido mientras jugaba?', 'Tienes derecho a jugar.'],
  ['Lo que me molesta en otros', 'Lo que más nos irrita de otras personas a veces habla de partes nuestras que aprendimos a esconder.', 'Escribe tres cosas que te molestan mucho en otras personas. Para cada una, pregúntate con curiosidad, sin culparte: ¿me prohibieron eso de pequeña o pequeño? ¿Tengo yo algo de eso?', '¿Qué parte de mí me gustaría aceptar un poco más?', 'Ninguna parte de ti es mala.'],
  ['Poner límites por mi niña o niño', 'Cuidar a tu niña o niño interior también es protegerle de lo que le hace daño hoy.', 'Escribe una situación o una relación actual en la que te sientes pequeña o pequeño. Escribe qué límite pondría una persona adulta que te quisiera.', '¿Qué frase voy a usar?', 'Yo te protejo.'],
  ['Mi casa, mi refugio', 'Tu casa de ahora puede darte lo que quizá no tuviste.', 'Crea en tu casa un pequeño rincón para tu niña o niño interior: un peluche, un dibujo, una foto, una caja de lápices, algo blando.', '¿Cómo me hace sentir ese rincón?', 'Este es tu sitio.'],
  ['Perdonar sin olvidar', 'Perdonar no significa decir que estuvo bien ni volver a confiar en quien te hizo daño. Puedes no perdonar, y también está bien.', 'Escribe qué te gustaría soltar de tu infancia y qué prefieres guardar todavía. No hay prisa ni respuesta correcta.', '¿Qué me ayudaría a llevarlo con menos peso?', 'Tú decides a tu ritmo.'],
  ['Mi promesa', 'Una promesa pequeña y concreta vale más que una grande.', 'Escribe tres promesas a tu niña o niño interior para los próximos meses. Concretas: «Una tarde al mes para jugar», «Pedir ayuda cuando la necesite».', '¿Dónde voy a dejarlas para verlas?', 'Te cuido, cada día un poco.'],
  ['Día 21: lo que me llevo', 'Veintiún días mirándote con ternura. Eso ya es un regalo.', 'Vuelve a mirar la foto del día 1. Escríbele lo que ha cambiado entre vosotras o vosotros en estas tres semanas.', '¿Cómo quiero seguir cuidando de mi niña o niño interior?', 'Siempre puedes volver a mí.'],
];
if (DAYS.length !== 21) throw new Error('need 21 days, got ' + DAYS.length);

const dayPage = (n) => {
  const [t, idea, ex, q, ph] = DAYS[n - 1];
  page('light', `
    <div style="display:flex;align-items:baseline;gap:4mm"><span style="font-family:Literata;font-size:34pt;color:#d6af5b;line-height:1">${n}</span>
    <div><div class="kicker" style="margin:0">Día ${n} de 21</div><h2 style="margin:0">${esc(t)}</h2></div><span class="muted" style="margin-left:auto;font-size:8pt">Fecha: ________</span></div>
    <p style="font-family:Literata;font-style:italic;font-size:11.5pt;margin:4mm 0 3mm">${esc(idea)}</p>
    <div class="box" style="padding:3.4mm 5mm"><div class="kicker" style="margin:0 0 1mm">El ejercicio</div><div style="font-size:10pt;line-height:1.5">${esc(ex)}</div></div>
    ${lines(11, 'tight')}
    <h3 style="margin-top:4mm">${esc(q)}</h3>${lines(4, 'tight')}
    <div class="box gold center" style="margin-top:4mm"><div class="kicker" style="margin:0 0 1mm">Para tu niña o niño interior</div><span style="font-family:Literata;font-style:italic;font-size:13pt">«${esc(ph)}»</span></div>
    <div class="muted" style="font-size:8.4pt;text-align:center;margin-top:2.4mm">¿Cómo estoy después? &nbsp; ☐ en calma &nbsp; ☐ tierna/o &nbsp; ☐ removida/o &nbsp; ☐ necesito una pausa</div>`);
};

/* ---------- opening ---------- */
page('dark', `
  <div class="center" style="margin-top:28mm">${kite(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Cuaderno imprimible · Luminanima</div>
    <h1 style="font-size:42pt">Tu niña o niño <em style="font-style:italic">interior</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">21 días para escucharte con ternura</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Recordar, escuchar y cuidar: un ejercicio, una pregunta<br>y una frase cada día, con cartas, juego y un kit de calma</p>
  </div>`, 1701);

page('light', `
  <div class="kicker">Antes de nada</div>
  <h2>Un aviso con cariño</h2>
  <div class="box gold" style="font-size:10.2pt;line-height:1.55">
    <p style="margin-top:0"><b>Este cuaderno puede remover recuerdos y emociones.</b> Está pensado como una herramienta de autoconocimiento y bienestar, no como una terapia, y no sustituye la ayuda de un profesional de la psicología.</p>
    ${dots(['Si viviste maltrato, abuso o situaciones muy duras en tu infancia, te recomendamos hacer este recorrido acompañada o acompañado por un profesional.', 'Puedes saltarte cualquier ejercicio. Puedes parar en cualquier momento.', 'Si un día te sientes muy mal, cierra el cuaderno, usa tu kit de calma (página siguiente) y habla con alguien de confianza.', 'Si piensas en hacerte daño, pide ayuda ya: en España, 024 (gratis, a cualquier hora); en México, Línea de la Vida 800 911 2000; en una emergencia, 112 o 911.'])}
  </div>
  <h3>¿Qué es eso de la niña o el niño interior?</h3>
  <p>Es una forma de hablar, no algo que exista dentro de ti de forma literal. Se usa para nombrar la parte de nosotros que guarda cómo nos sentimos de pequeños: lo que nos alegraba, lo que nos dio miedo y lo que necesitábamos. Mirar esa parte con cariño ayuda a entender por qué reaccionamos como reaccionamos y a darnos hoy algo de lo que nos faltó.</p>
  <p>No se trata de culpar a nadie. Quienes nos criaron hicieron lo que supieron, a veces bien y a veces mal. Este cuaderno es para ti.</p>`);

page('light', `
  ${head('Antes de empezar', 'Mi kit de calma', 'Rellénalo antes del día 1, para tenerlo a mano si algo se remueve.')}
  <div class="two">
    <div><h3>Un lugar donde me siento bien</h3>${lines(3, 'tight')}<h3>Un objeto que me reconforta</h3>${lines(3, 'tight')}<h3>Una persona a la que puedo llamar</h3>${lines(3, 'tight')}</div>
    <div><h3>Algo que me calma en 5 minutos</h3>${lines(3, 'tight')}<h3>Mis señales para parar</h3>${lines(3, 'tight')}<h3>Lo que me digo cuando me cuesta</h3>${lines(3, 'tight')}</div>
  </div>
  <div class="box" style="margin-top:3mm"><b>Respiración para volver:</b> toma aire contando 4 y suéltalo despacio contando 6. Repite diez veces con una mano en el pecho. Después nombra cinco cosas que ves a tu alrededor.</div>
  <h3>Cómo usar este cuaderno</h3>
  ${dots(['Un día cada día, de 15 a 20 minutos, en un momento tranquilo.', 'Si un día remueve mucho, tómate una pausa de uno o dos días. No hay prisa.', 'Escribe a mano si puedes. Nadie más va a leerlo.'])}`);

B.toc([
  ['Antes de empezar', ''], ['Un aviso con cariño', ''], ['Mi kit de calma', ''],
  ['Los 21 días', ''], ['Semana 1 · Recordar', 'Días 1 a 7'], ['Semana 2 · Escuchar', 'Días 8 a 14'], ['Semana 3 · Cuidar', 'Días 15 a 21'],
  ['Para después', ''], ['Frases que necesitabas oír', ''], ['Mi lista de juego', ''], ['Tarjetas para recortar', ''],
]);

[['Semana 1', 'Recordar', 'Mirar con curiosidad y ternura a la criatura que fuiste.', 0], ['Semana 2', 'Escuchar', 'Lo que necesitabas, lo que te habría gustado oír, lo que tienes que decir.', 7], ['Semana 3', 'Cuidar', 'Jugar, proteger, aceptar y prometer.', 14]].forEach(([k, t, s, start]) => {
  divider(k, t, s);
  for (let d = start + 1; d <= start + 7; d++) dayPage(d);
});

divider('Para después', 'Seguir cuidándote', 'Frases, juego y tarjetas para tener a la vista.');
const PHR = ['Te veo.', 'Te quiero tal como eres.', 'No tienes que ganarte mi cariño.', 'Tus emociones son bienvenidas.', 'No fue culpa tuya.', 'Estoy orgullosa u orgulloso de ti.', 'Puedes equivocarte.', 'Puedes jugar.', 'Puedes decir que no.', 'Estás a salvo.', 'Tu voz importa.', 'No tienes que ser perfecta o perfecto.', 'Me gusta pasar tiempo contigo.', 'Puedes pedir ayuda.', 'Puedes descansar.', 'Lo que sientes tiene sentido.', 'Yo te cuido.', 'Eres suficiente.', 'Tienes derecho a ocupar espacio.', 'Aquí hay sitio para ti.'];
page('light', `
  ${head('Para leer en voz alta', 'Frases que necesitabas oír', 'Léelas despacio, una mano en el pecho. Subraya las que más te toquen.')}
  <div class="two" style="font-family:Literata;font-style:italic;font-size:12.4pt;line-height:2.05">${[PHR.slice(0, 10), PHR.slice(10)].map((c) => `<div>${dots(c.map(esc))}</div>`).join('')}</div>
  <h3>La frase que me quiero repetir</h3>${lines(2, 'tight')}`);
page('light', `
  ${head('Juego', 'Mi lista de juego', 'Cosas que tu niña o niño interior disfruta. Haz una al mes, como mínimo.')}
  <p class="muted" style="font-size:9.2pt">Ideas: columpiarte, pintar con acuarelas, hacer galletas, una tarde de puzle, saltar charcos, construir con piezas, ver dibujos animados, ir a la feria, un fuerte de mantas, cantar a voz en grito en el coche.</p>
  <table style="width:100%;border-collapse:collapse;font-size:9.6pt">
    <tr>${['Juego o plan', '¿Con quién?', 'Fecha', 'Hecho'].map((h, i) => `<th style="text-align:left;padding:1.6mm 0;border-bottom:.3mm solid #d6af5b;width:${[52, 22, 16, 10][i]}%">${h}</th>`).join('')}</tr>
    ${Array.from({ length: 12 }, () => '<tr><td style="height:11mm;border-bottom:.2mm solid #e2d6b8"></td><td style="border-bottom:.2mm solid #e2d6b8"></td><td style="border-bottom:.2mm solid #e2d6b8"></td><td style="border-bottom:.2mm solid #e2d6b8"><span style="display:inline-block;width:4mm;height:4mm;border:.3mm solid #d6af5b;border-radius:1mm"></span></td></tr>').join('')}
  </table>`);
const CARDS = ['Te veo.', 'No fue culpa tuya.', 'Puedes jugar.', 'Estás a salvo.', 'Tu voz importa.', 'Yo te cuido.', 'Eres suficiente.', 'Aquí hay sitio para ti.'];
page('light', `
  ${head('Para recortar', 'Tarjetas para tu niña o niño interior', 'Ponlas en tu rincón, en el espejo o en la cartera.')}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin-top:3mm">${CARDS.map((c, i) => `<div style="border:.4mm dashed #d6af5b;border-radius:3mm;height:46mm;display:grid;place-items:center;text-align:center;padding:5mm;background:${i % 3 === 1 ? 'linear-gradient(160deg,#2b2140,#4a3a73)' : '#fffaf0'};color:${i % 3 === 1 ? '#f4efe2' : '#2b2140'}"><div>${kite(22)}<div style="font-family:Literata;font-style:italic;font-size:14pt;margin-top:2mm">${esc(c)}</div></div></div>`).join('')}</div>`);

B.closing('Siempre puedes<br><em>volver a ti</em>', 'Vuelve a este cuaderno cuando lo necesites. Recuerda que pedir ayuda a un profesional también es una forma de cuidar a tu niña o niño interior. Para más prácticas gratis, visita');
L.toPdf(L.doc('Tu niña o niño interior', B.P), path.join(__dirname, 'out', 'cuaderno-nino-interior.pdf')).then(() => console.log('nino pages', B.count()));
