// Producto de pago: «Cuaderno de tu carta natal» → out/cuaderno-carta-natal.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps } = require('./bookkit');
const { SIGNS, EL, g, wheel, blankChart } = require('./astrokit');

const B = book('Cuaderno de tu carta natal · Luminanima', wheel, 5100);
const { page, head, divider } = B;
const q = (t, n = 4) => `<h3>${t}</h3>${lines(n, 'tight')}`;

page('dark', `
  <div class="center" style="margin-top:26mm">${wheel(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Cuaderno imprimible · Luminanima</div>
    <h1 style="font-size:42pt">Cuaderno de tu <em style="font-style:italic">carta natal</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">Aprende a leer tu cielo, paso a paso</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Planetas, signos, casas y aspectos explicados con sencillez,<br>con fichas para rellenar y preguntas para tu diario</p>
  </div>`, 5101);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Tu carta, tu mapa</h2>
  <p>Tu carta natal es una foto del cielo en el momento y el lugar exactos en que naciste: dónde estaban el Sol, la Luna y los planetas, y qué signo asomaba por el horizonte. La astrología la lee como un mapa simbólico de tu forma de ser: tus talentos, tus necesidades y tus aprendizajes.</p>
  <p>Este cuaderno no te da una interpretación cerrada: te enseña a leerla tú, con calma, y a contrastar cada idea con tu propia vida. Lo que no resuene contigo, déjalo pasar. Tú sabes más de ti que cualquier carta.</p>
  <div class="orn">${wheel(16)}</div>
  ${steps([
    ['Calcula tu carta', 'Gratis en luminanima.com, con tu fecha, hora y ciudad de nacimiento.'],
    ['Cópiala en la página siguiente', 'Escribir los datos a mano te ayuda a memorizarlos.'],
    ['Avanza por capítulos', 'Primero los tres pilares (Sol, Luna, ascendente), después los planetas, las casas y los aspectos.'],
    ['Responde a las preguntas', 'Es la parte más importante: la carta cobra sentido cuando la miras con tu historia.'],
  ])}
  <div class="box gold" style="margin-top:5mm"><b>Importante:</b> la astrología es, para nosotros, un lenguaje simbólico para conocerte y reflexionar, no una forma de predecir el futuro ni de tomar decisiones médicas, legales o económicas.</div>`);

B.toc([
  ['Parte 1 · Tus datos', ''], ['Mi carta natal', 'para rellenar'], ['Cómo se lee una carta', ''],
  ['Parte 2 · Los tres pilares', ''], ['Mi Sol', ''], ['Mi Luna', ''], ['Mi ascendente', ''],
  ['Parte 3 · Los planetas', ''], ['Mercurio, Venus y Marte', 'planetas personales'], ['Júpiter y Saturno', 'planetas sociales'], ['Los planetas lentos', ''],
  ['Parte 4 · Casas y aspectos', ''], ['Las 12 casas', ''], ['Mis casas', 'para rellenar'], ['Los aspectos', ''],
  ['Parte 5 · Integrar', ''], ['Mi equilibrio de elementos', ''], ['Mi carta en una página', ''],
]);

divider('Parte 1', 'Tus datos', 'Copia tu carta y aprende qué significa cada pieza.');

page('light', `
  ${head('Mi carta natal', 'Mis datos de nacimiento', 'Calcúlala en luminanima.com/espiritualidad-practica/astrologia/carta-natal/')}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm 8mm;font-size:10pt;margin-top:2mm">
    ${['Nombre', 'Fecha', 'Hora', 'Lugar'].map((t) => `<div style="border-bottom:.3mm solid #d9cba8;padding:2.5mm 0">${t}:</div>`).join('')}</div>
  <table style="width:100%;border-collapse:collapse;font-size:10pt;margin-top:5mm">
  <tr style="color:#8a6a2a;font-size:8.4pt;text-transform:uppercase;letter-spacing:.08em"><td style="width:30%">Punto</td><td>Signo</td><td style="width:18%">Grado</td><td style="width:18%">Casa</td></tr>
  ${['☉ Sol', '☽ Luna', '↑ Ascendente', 'MC Medio cielo', '☿ Mercurio', '♀ Venus', '♂ Marte', '♃ Júpiter', '♄ Saturno', '♅ Urano', '♆ Neptuno', '♇ Plutón'].map((p) => `<tr style="border-bottom:.2mm solid #d9cba8"><td style="padding:3mm 0">${p.replace(/^(\S+)/, (m) => (m === 'MC' || m === '↑' ? m : g(m)))}</td><td></td><td></td><td></td></tr>`).join('')}</table>
  <p class="muted" style="font-size:8.8pt;margin-top:3mm">Urano, Neptuno y Plutón se mueven muy despacio y son casi iguales para toda tu generación. Si tu calculadora no los da, puedes dejarlos en blanco.</p>`);

page('light', `
  ${head('Mi carta natal', 'Dibuja tu rueda', 'Escribe en cada sector tu ascendente y los signos siguientes, y dibuja tus planetas.')}
  <div class="center" style="margin-top:4mm">${blankChart(150, false)}</div>
  <p style="font-size:9.8pt;margin-top:4mm">Empieza a la izquierda, en la línea horizontal: ahí va tu <b>ascendente</b>, que es el comienzo de la casa 1. Sigue en sentido contrario a las agujas del reloj con los signos en orden (Aries, Tauro, Géminis…). Si tu ascendente es Leo, la casa 2 será Virgo, la 3 Libra, y así hasta la 12, Cáncer.</p>`);

page('light', `
  ${head('Cómo se lee', 'Cuatro piezas, una frase', 'La fórmula básica para interpretar cualquier punto de tu carta.')}
  <div class="box" style="font-size:11pt;text-align:center;margin-top:4mm"><b>El planeta</b> dice <i>qué</i> parte de ti · <b>el signo</b> dice <i>cómo</i> se expresa ·<br><b>la casa</b> dice <i>dónde</i>, en qué área de tu vida · <b>los aspectos</b> dicen <i>con quién</i> dialoga</div>
  <h3>Un ejemplo</h3>
  <p>«Venus en Géminis en la casa 11» se puede leer así: <b>tu forma de amar y de disfrutar</b> (Venus) es <b>curiosa, conversadora y ligera</b> (Géminis), y se vive sobre todo <b>en las amistades y los grupos</b> (casa 11). Quizá te enamoras de mentes interesantes, o tus mejores amores empezaron como amistades.</p>
  <h3>Practica con un punto de tu carta</h3>
  ${['Planeta (qué):', 'Signo (cómo):', 'Casa (dónde):', 'Mi frase:'].map((t) => `<div style="border-bottom:.3mm solid #d9cba8;padding:3mm 0;font-size:10pt">${t}</div>`).join('')}
  ${q('¿Se parece a lo que vives? ¿Qué matizarías?', 6)}`);

divider('Parte 2', 'Los tres pilares', 'El Sol, la Luna y el ascendente: lo primero que conviene conocer de una carta.');

const PILLARS = [
  ['Mi Sol', 'Tu esencia', 'El Sol es tu centro: lo que te da vitalidad, lo que te hace sentir tú y el camino en el que creces. No siempre lo vives al cien por cien desde joven: a menudo es algo que vas conquistando.', ['¿Cuándo me siento más yo, más viva o más vivo?', '¿Qué rasgos de mi signo solar reconozco en mí?', '¿Cuáles no reconozco? ¿Quizá los estoy aprendiendo?', '¿Cómo podría brillar un poco más esta semana?']],
  ['Mi Luna', 'Tus emociones', 'La Luna habla de tu mundo emocional: qué necesitas para sentirte en calma, cómo reaccionas sin pensar y cómo cuidas y te gusta que te cuiden. Es tu niña o tu niño interior.', ['¿Qué me calma de verdad cuando estoy mal?', '¿Cómo me cuidaban de pequeña o pequeño? ¿Qué me faltó?', '¿Cómo me gusta que me cuiden hoy?', '¿Qué rasgo de mi Luna me ayuda y cuál me cuesta?']],
  ['Mi ascendente', 'Tu puerta al mundo', 'El ascendente es el signo que salía por el horizonte cuando naciste. Habla de tu forma de empezar las cosas, de la primera impresión que das y de la «máscara» que te ayuda a moverte por el mundo. Necesita la hora exacta.', ['¿Cómo me describe la gente que acaba de conocerme?', '¿Se parece a cómo me siento por dentro?', '¿Cómo empiezo un trabajo, una relación, un viaje?', '¿Qué cualidades de mi ascendente quiero cultivar?']],
];
PILLARS.forEach(([t, k, intro, qs]) => {
  page('light', `
    ${head(k, t)}
    <p>${intro}</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm 8mm;font-size:10pt"><div style="border-bottom:.3mm solid #d9cba8;padding:2.5mm 0">Signo:</div><div style="border-bottom:.3mm solid #d9cba8;padding:2.5mm 0">Casa:</div></div>
    <h3>Palabras clave de mi signo</h3>${lines(2, 'tight')}
    <h3>Lo que dice mi signo, con mis palabras</h3>${lines(5, 'tight')}
    ${q(qs[0], 6)}`);
  page('light', `<div class="kicker">${t}</div>${qs.slice(1).map((x) => q(x, 7)).join('')}`);
});

page('light', `
  ${head('Los tres pilares', 'Sol, Luna y ascendente juntos', 'Cómo conviven las tres piezas.')}
  <p>Una forma sencilla de resumirlos: <b>«Soy (Sol), siento (Luna) y me muestro (ascendente)».</b> Por ejemplo: «Soy un Géminis curioso, siento como un Piscis sensible y me muestro como un Virgo ordenado».</p>
  <div style="font-size:11pt;line-height:2.4;margin-top:3mm">Soy ____________________________, siento ____________________________<br>y me muestro ____________________________.</div>
  ${q('¿Dónde se llevan bien mis tres pilares?', 5)}
  ${q('¿Dónde se contradicen? ¿Cómo lo vivo?', 5)}
  ${q('Si mis tres pilares fueran tres personas en una mesa, ¿de qué hablarían?', 5)}`);

divider('Parte 3', 'Los planetas', 'Cada planeta es una parte de ti. Su signo te dice cómo se expresa.');

const PL = [
  ['☿', 'Mercurio', 'Tu mente y tu voz', 'Cómo piensas, aprendes, hablas y escribes. Mercurio nunca se aleja mucho del Sol: suele estar en tu mismo signo solar o en uno vecino.', ['¿Aprendo mejor leyendo, escuchando o haciendo?', '¿Cómo hablo cuando estoy nerviosa o nervioso?']],
  ['♀', 'Venus', 'Tu forma de amar y disfrutar', 'Lo que te parece bello, lo que valoras, cómo te relacionas en pareja y en amistad y qué te da placer.', ['¿Qué me enamora de una persona?', '¿Qué me hace disfrutar, solo para mí?']],
  ['♂', 'Marte', 'Tu energía y tu deseo', 'Cómo actúas, cómo defiendes lo tuyo, cómo te enfadas y qué te motiva a moverte.', ['¿Cómo reacciono cuando algo me parece injusto?', '¿Qué me da energía y qué me la quita?']],
  ['♃', 'Júpiter', 'Dónde creces', 'Tu fe, tu optimismo y las áreas donde la vida tiende a abrirse. Pasa un año en cada signo.', ['¿En qué áreas de mi vida suelo tener «suerte»?', '¿Dónde podría confiar un poco más?']],
  ['♄', 'Saturno', 'Tu maestro', 'Tus responsabilidades, tus miedos y lo que construyes con paciencia. Lo que más cuesta suele ser, con los años, una gran fortaleza.', ['¿Qué me ha costado mucho y hoy hago bien?', '¿Qué límite me ayuda en lugar de frenarme?']],
];
PL.forEach(([gl, n, k, t, qs], i) => {
  page('light', `
    ${head(i < 3 ? 'Planeta personal' : 'Planeta social', `${g(gl)} ${n}`, k)}
    <p>${t}</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm 8mm;font-size:10pt"><div style="border-bottom:.3mm solid #d9cba8;padding:2.5mm 0">Signo:</div><div style="border-bottom:.3mm solid #d9cba8;padding:2.5mm 0">Casa:</div></div>
    <h3>Lo que dice mi ${n}, con mis palabras</h3>${lines(4, 'tight')}
    ${qs.map((x) => q(x, 5)).join('')}`);
});

page('light', `
  ${head('Los planetas', 'Los planetas lentos', 'Urano, Neptuno y Plutón marcan generaciones enteras.')}
  ${dots([
    '<b>Urano</b> ' + g('♅') + ': el cambio, la libertad, lo inesperado. Pasa unos siete años en cada signo. En tu carta, su casa muestra dónde necesitas hacer las cosas a tu manera.',
    '<b>Neptuno</b> ' + g('♆') + ': los sueños, la inspiración, la compasión, y también la confusión. Pasa unos catorce años en cada signo. Su casa muestra dónde idealizas y dónde te inspiras.',
    '<b>Plutón</b> ' + g('♇') + ': la transformación profunda, el poder, lo que muere y renace. Puede pasar más de veinte años en un signo. Su casa muestra dónde vives tus cambios más hondos.',
  ])}
  <p class="muted" style="font-size:9.4pt">Como se mueven tan despacio, su signo lo compartes con millones de personas de tu edad. Lo personal es la casa en la que están en tu carta.</p>
  ${q('¿Qué rasgos compartes con tu generación?', 5)}
  ${q('¿En qué área de tu vida has vivido los cambios más profundos?', 5)}`);

divider('Parte 4', 'Casas y aspectos', 'Dónde se viven los planetas, y cómo conversan entre sí.');

const HOUSES = [
  ['1', 'Yo', 'Tu cuerpo, tu imagen, cómo empiezas.'], ['2', 'Recursos', 'Tu dinero, tus talentos, lo que valoras.'], ['3', 'Comunicación', 'Hermanos, barrio, estudios, mensajes.'],
  ['4', 'Hogar', 'Familia, raíces, tu refugio.'], ['5', 'Creatividad', 'Juego, romance, hijos, alegría.'], ['6', 'Rutinas', 'Trabajo diario, salud, hábitos.'],
  ['7', 'Pareja', 'Relaciones de tú a tú, socios.'], ['8', 'Transformación', 'Intimidad, recursos compartidos, crisis.'], ['9', 'Horizontes', 'Viajes, estudios superiores, creencias.'],
  ['10', 'Vocación', 'Tu lugar en el mundo, tu carrera.'], ['11', 'Comunidad', 'Amistades, grupos, sueños de futuro.'], ['12', 'Interior', 'Lo oculto, el descanso, la espiritualidad.'],
];
page('light', `
  ${head('Casas y aspectos', 'Las 12 casas', 'La carta se divide en doce áreas de la vida.')}
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:3mm;margin-top:3mm">${HOUSES.map(([n, t, d]) => `
    <div class="box" style="padding:3mm"><div style="font-family:Literata;font-size:18pt;color:#b08a3c;line-height:1">${n}</div><b style="font-size:10pt">${t}</b><p style="font-size:8.8pt;margin:1mm 0 0">${d}</p></div>`).join('')}</div>
  <p style="font-size:9.6pt;margin-top:4mm">Hay varios sistemas para dividir las casas. El más sencillo, y uno de los más antiguos, es el de <b>signos enteros</b>: la casa 1 es todo el signo de tu ascendente, la 2 el signo siguiente, y así sucesivamente. Es el que te proponemos en este cuaderno.</p>`);

page('light', `
  ${head('Casas y aspectos', 'Mis casas', 'Escribe el signo de cada casa y los planetas que caen en ella.')}
  <table style="width:100%;border-collapse:collapse;font-size:9.6pt;margin-top:2mm">
  <tr style="color:#8a6a2a;font-size:8pt;text-transform:uppercase;letter-spacing:.08em"><td style="width:22%">Casa</td><td style="width:20%">Signo</td><td style="width:20%">Planetas</td><td>Lo que significa para mí</td></tr>
  ${HOUSES.map(([n, t]) => `<tr style="border-bottom:.2mm solid #d9cba8"><td style="padding:4.2mm 0">${n} · ${t}</td><td></td><td></td><td></td></tr>`).join('')}</table>
  <p class="muted" style="font-size:9pt;margin-top:3mm">Las casas vacías no son áreas «sin importancia»: se leen por el signo que las ocupa y por su planeta regente.</p>`);

const ASP = [
  ['Conjunción', '0°', 'Dos planetas juntos: sus energías se funden y se potencian.'],
  ['Sextil', '60°', 'Una oportunidad: colaboran con facilidad si das el paso.'],
  ['Cuadratura', '90°', 'Tensión que empuja a crecer: el motor de muchos logros.'],
  ['Trígono', '120°', 'Armonía natural: un talento que fluye casi sin esfuerzo.'],
  ['Oposición', '180°', 'Dos polos que buscan equilibrio, a menudo a través de otras personas.'],
];
page('light', `
  ${head('Casas y aspectos', 'Los aspectos', 'Los ángulos entre planetas: cómo conversan las partes de ti.')}
  <table style="width:100%;border-collapse:collapse;font-size:10pt;margin-top:2mm">${ASP.map(([n, d, t]) => `<tr style="border-bottom:.2mm solid #e8dfc8"><td style="padding:2.6mm 0;width:24%"><b>${n}</b></td><td style="width:10%;color:#8a6a2a">${d}</td><td>${t}</td></tr>`).join('')}</table>
  <p style="font-size:9.6pt;margin-top:3mm">Truco para empezar sin calculadora: cuenta los signos entre dos planetas. En el mismo signo, conjunción; a dos signos, sextil; a tres, cuadratura; a cuatro, trígono; a seis, oposición. Es una aproximación, pero te ayuda a ver los diálogos principales.</p>
  <h3>Mis aspectos más importantes</h3>
  <table style="width:100%;border-collapse:collapse;font-size:9.6pt">${Array.from({ length: 6 }, () => '<tr style="border-bottom:.2mm solid #d9cba8"><td style="height:10mm;width:40%"></td><td></td></tr>').join('')}</table>`);

divider('Parte 5', 'Integrar', 'Junta todas las piezas y escribe tu propia lectura.');

page('light', `
  ${head('Integrar', 'Mi equilibrio de elementos', 'Cuenta cuántos de tus puntos principales caen en cada elemento.')}
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4mm;margin-top:3mm">${['Fuego', 'Tierra', 'Aire', 'Agua'].map((e) => `
    <div class="box center" style="border-top:1.4mm solid ${EL[e]}"><b style="color:${EL[e]}">${e}</b><div style="height:16mm"></div><div class="muted" style="font-size:8pt">${SIGNS.filter((s) => s.element === e).map((s) => s.name).join(', ')}</div></div>`).join('')}</div>
  <p style="font-size:9.6pt;margin-top:3mm">Cuenta el Sol, la Luna, el ascendente, Mercurio, Venus y Marte (puedes contar doble el Sol y la Luna). El elemento con más puntos es tu fuerte; el que no tiene ninguno, a veces, es el que buscas en otras personas.</p>
  ${q('Mi elemento fuerte y cómo lo noto', 4)}
  ${q('Mi elemento más flojo y cómo podría cultivarlo', 4)}
  ${q('Y las modalidades: ¿soy más de empezar, de sostener o de adaptarme?', 4)}`);

page('light', `
  ${head('Integrar', 'Mi carta en una página', 'Tu propia lectura, con tus palabras.')}
  ${q('Mis tres talentos según mi carta', 4)}
  ${q('Mis dos grandes aprendizajes', 4)}
  ${q('Lo que más me ha sorprendido de mi carta', 4)}
  ${q('Mi carta en una frase', 2)}
  <div class="box gold" style="margin-top:3mm">Vuelve a esta página dentro de un año. Lo que hoy lees de una forma, mañana puede contarte otra cosa.</div>`);

B.closing('Tu cielo,<br><em>tu historia</em>', 'Calcula tu carta natal gratis y descubre más sobre cada signo en');
L.toPdf(L.doc('Cuaderno de tu carta natal', B.P), path.join(__dirname, 'out', 'cuaderno-carta-natal.pdf')).then(() => console.log('carta pages', B.count()));
