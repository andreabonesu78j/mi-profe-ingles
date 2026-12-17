// Producto de pago: «Viajes interiores: 12 visualizaciones guiadas» → out/visualizaciones-guiadas.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps } = require('./bookkit');

function door(size = 60, halo = false) {
  const big = size >= 400;
  const f = (c) => (big ? 'fill="none" stroke="#d6af5b" stroke-width="1.5"' : `fill="${c}"`);
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><linearGradient id="vg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d8"/><stop offset="1" stop-color="#d6af5b"/></linearGradient>
  <radialGradient id="vh" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#vh)"/>' : ''}
  <path d="M28 92V40a22 22 0 0 1 44 0v52z" fill="none" stroke="#d6af5b" stroke-width="${big ? 1.5 : 2.4}"/>
  <path d="M35 92V42a15 15 0 0 1 30 0v50z" ${f('url(#vg)')}/>
  <circle cx="50" cy="16" r="3" ${f('#f3e2b0')}/><circle cx="20" cy="26" r="2" ${f('#f3e2b0')}/><circle cx="82" cy="30" r="2.4" ${f('#f3e2b0')}/>
  <path d="M14 92h72" stroke="#d6af5b" stroke-width="${big ? 1.5 : 2}" stroke-linecap="round"/></svg>`;
}

const V = [
  ['El bosque', 'Calma', 10, 'Un paseo entre árboles altos para soltar el ruido del día.', [
    'Cierra los ojos y respira despacio. Imagina que estás en la entrada de un bosque. · · ·',
    'Das el primer paso. El suelo es blando, cubierto de hojas. Oyes cómo crujen bajo tus pies. · · ·',
    'La luz entra entre las ramas en rayos dorados. Huele a tierra húmeda y a pino. · · ·',
    'Escucha: pájaros, el viento en las hojas, quizá un arroyo a lo lejos. · · ·',
    'Encuentras un tronco caído y te sientas. Apoyas las manos en la corteza. · · ·',
    'Con cada exhalación, imagina que el bosque recoge tus preocupaciones y las convierte en tierra. · · ·',
    'Quédate un momento en silencio. Cuando quieras, vuelve por el mismo sendero y abre los ojos.',
  ]],
  ['La orilla del mar', 'Soltar', 10, 'Las olas como ritmo para respirar y dejar ir.', [
    'Imagina que caminas descalza o descalzo por la arena tibia. · · ·',
    'Delante, el mar. Las olas llegan y se van, una y otra vez. · · ·',
    'Ajusta tu respiración a las olas: inhala cuando la ola llega, exhala cuando se retira. · · ·',
    'Escribe con el dedo en la arena una palabra que quieras soltar. · · ·',
    'Mira cómo la siguiente ola la borra suavemente. · · ·',
    'Siente la brisa salada en la cara. Estás ligera o ligero. · · ·',
    'Respira tres veces más con el mar y vuelve despacio.',
  ]],
  ['El árbol interior', 'Arraigo', 8, 'Sentirte firme y flexible como un árbol.', [
    'De pie o sentada o sentado, imagina que de tus pies salen raíces hacia la tierra. · · ·',
    'Las raíces bajan, se abren, encuentran agua y piedras. Te sostienen. · · ·',
    'Tu columna es el tronco: recto, fuerte. · · ·',
    'Tus brazos y tu cabeza son ramas que se abren hacia el cielo. · · ·',
    'Llega el viento. Tus ramas se mueven, pero el tronco y las raíces siguen firmes. · · ·',
    'Respira desde las raíces hasta la copa. · · ·',
    'Dite: «Puedo moverme sin perderme». Abre los ojos.',
  ]],
  ['El jardín secreto', 'Cuidarte', 10, 'Un jardín que es tuyo y que crece cuando lo cuidas.', [
    'Imagina una pequeña puerta de madera en un muro cubierto de hiedra. La abres. · · ·',
    'Dentro hay un jardín solo para ti. ¿Cómo es? Mira las flores, los colores, los caminos. · · ·',
    'Hay una zona un poco descuidada. Sin prisa, quitas algunas hojas secas. · · ·',
    'Riegas una planta pequeña. Mientras lo haces, piensa en algo de tu vida que quieres cuidar. · · ·',
    'Siéntate en un banco del jardín. Escucha el agua, los insectos, el viento. · · ·',
    'Antes de salir, elige una flor y llévatela como recuerdo. · · ·',
    'Cierra la puerta sabiendo que puedes volver. Abre los ojos.',
  ]],
  ['El lago en calma', 'Claridad', 8, 'Cuando la mente se aquieta, se ve el fondo.', [
    'Imagina un lago de montaña al amanecer. · · ·',
    'Al principio el agua está movida, con pequeñas olas. Así está tu mente ahora. · · ·',
    'Con cada exhalación, el agua se calma un poco más. · · ·',
    'Poco a poco, la superficie se vuelve un espejo. Refleja el cielo y las montañas. · · ·',
    'Ahora puedes ver el fondo: piedras, arena, luz. · · ·',
    'Hazte una pregunta y deja que la respuesta suba despacio, como una burbuja. · · ·',
    'Respira con el lago quieto y vuelve.',
  ]],
  ['La montaña de luz', 'Energía', 10, 'Subir paso a paso y llenarte de luz en la cima.', [
    'Estás al pie de una montaña. Hay un sendero que sube en curvas suaves. · · ·',
    'Empiezas a caminar. Cada paso es fácil. El aire es fresco. · · ·',
    'A medida que subes, dejas atrás el ruido. La vista se abre. · · ·',
    'Llegas a la cima. El sol está saliendo. · · ·',
    'Abres los brazos. La luz dorada te envuelve y entra con cada inhalación. · · ·',
    'Sientes energía en el pecho, los brazos, las piernas. · · ·',
    'Bajas despacio, guardando esa luz. Abre los ojos.',
  ]],
  ['La biblioteca interior', 'Intuición', 10, 'Un lugar donde guardas tu propia sabiduría.', [
    'Imagina una puerta antigua. Al abrirla, encuentras una biblioteca silenciosa y cálida. · · ·',
    'Hay estanterías altas, una lámpara y un sillón cómodo. Huele a papel y a madera. · · ·',
    'Camina entre los libros. Uno de ellos brilla un poco más. Tómalo. · · ·',
    'En la portada está escrita tu pregunta. Ábrelo por cualquier página. · · ·',
    'Lee lo primero que veas: una palabra, una frase, una imagen. No la juzgues. · · ·',
    'Cierra el libro y dale las gracias. · · ·',
    'Sal de la biblioteca y abre los ojos. Escribe lo que leíste.',
  ]],
  ['Tu yo del futuro', 'Propósito', 12, 'Una conversación con la persona que serás.', [
    'Respira y relájate. Imagina un camino iluminado que se adentra en el tiempo. · · ·',
    'Al final del camino te espera tu yo de dentro de cinco años. · · ·',
    'Obsérvalo: ¿cómo viste? ¿Cómo se mueve? ¿Qué expresión tiene? · · ·',
    'Te sonríe. Pregúntale: «¿Qué necesito saber ahora?». · · ·',
    'Escucha su respuesta. Puede ser una palabra, un gesto o un abrazo. · · ·',
    'Pregúntale qué te agradece de lo que estás haciendo hoy. · · ·',
    'Despídete y vuelve por el camino. Abre los ojos y escribe lo que te dijo.',
  ]],
  ['El refugio de la lluvia', 'Descanso', 10, 'Para noches inquietas: estar a salvo mientras llueve fuera.', [
    'Imagina una cabaña pequeña y cálida. Fuera llueve suavemente. · · ·',
    'Escucha el sonido de la lluvia en el tejado y en los cristales. · · ·',
    'Dentro hay una manta, una luz suave y una taza caliente entre tus manos. · · ·',
    'Cada gota que cae se lleva un pensamiento del día. · · ·',
    'Nada tienes que hacer. Solo descansar aquí, a salvo. · · ·',
    'Tu respiración se vuelve lenta como la lluvia. · · ·',
    'Si es de noche, quédate aquí y déjate dormir.',
  ]],
  ['La vela y la luz', 'Concentración', 6, 'Una llama imaginada como punto de atención.', [
    'Imagina una vela encendida delante de ti, en una habitación oscura y tranquila. · · ·',
    'Observa la llama: su forma, sus colores, cómo se mueve un poco. · · ·',
    'Si la mente se va, vuelve a la llama. · · ·',
    'Imagina que la llama está ahora en tu pecho, cálida y estable. · · ·',
    'Con cada inhalación brilla un poco más. · · ·',
    'Lleva esa luz contigo al abrir los ojos.',
  ]],
  ['El cielo de estrellas', 'Perspectiva', 10, 'Mirar lo grande para ver lo pequeño con calma.', [
    'Imagina que te tumbas en un prado de noche. El suelo es suave. · · ·',
    'Sobre ti, un cielo lleno de estrellas. Miles de ellas. · · ·',
    'Busca la más brillante y obsérvala un rato. · · ·',
    'Piensa en algo que hoy te parecía enorme. Ponlo bajo este cielo. ¿Qué tamaño tiene ahora? · · ·',
    'Siente que formas parte de todo esto: la tierra bajo tu espalda, el cielo encima. · · ·',
    'Respira con calma bajo las estrellas. · · ·',
    'Cuando quieras, levántate despacio y abre los ojos.',
  ]],
  ['La casa interior', 'Hogar', 12, 'Recorrer tu casa interior y ordenarla con cariño.', [
    'Imagina una casa que eres tú. Llegas a la puerta y entras. · · ·',
    'Recorre las habitaciones. Unas están luminosas y ordenadas; otras, un poco olvidadas. · · ·',
    'Elige una habitación que necesite cariño. Abre la ventana y deja entrar el aire. · · ·',
    'Ordena algo pequeño. Saca algo que ya no necesitas. · · ·',
    'Pon una flor, una luz o un objeto que te guste. · · ·',
    'Siéntate en la habitación que más te gusta y descansa. · · ·',
    'Sal de la casa sabiendo que siempre puedes volver. Abre los ojos.',
  ]],
];

const B = book('Viajes interiores · Luminanima', door, 3200);
const { page, head, divider } = B;

page('dark', `
  <div class="center" style="margin-top:28mm">${door(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Cuaderno imprimible · Luminanima</div>
    <h1 style="font-size:42pt">Viajes <em style="font-style:italic">interiores</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">12 visualizaciones guiadas para leer o grabar</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Bosque, mar, jardín, biblioteca, tu yo del futuro y más,<br>cada una con su página para escribir lo que descubras</p>
  </div>`, 3201);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Cerrar los ojos y viajar</h2>
  <p>Una visualización es una meditación con imágenes: cierras los ojos y recorres un lugar imaginado con todos los sentidos. Es una de las formas más fáciles de meditar para quien se aburre con la respiración, y una manera muy bonita de escuchar lo que sabes por dentro.</p>
  <p>No hace falta «ver» con nitidez. Hay quien ve colores, quien oye sonidos, quien solo siente. Todo vale.</p>
  <div class="orn">${door(16)}</div>
  ${steps([
    ['Lee o graba', 'Lee el guion despacio o grábalo con tu voz, dejando 15–20 segundos en cada · · ·'],
    ['Ponte cómoda o cómodo', 'Sentada o sentado, o tumbada o tumbado. Para las de noche, en la cama.'],
    ['Escribe al volver', 'Cada visualización tiene una página de preguntas. Escribe antes de que se borren las imágenes.'],
  ])}
  <div class="box gold" style="margin-top:5mm"><b>Importante:</b> si una imagen te incomoda, abre los ojos, respira y cambia de visualización. Si has vivido un trauma, practica con acompañamiento profesional. Estas prácticas son de bienestar y no sustituyen la ayuda médica ni psicológica. No las escuches conduciendo.</div>`);

B.toc([['Doce viajes', ''], ...V.map((v, i) => [`${i + 1}. ${v[0]}`, `${v[2]} min · ${v[1]}`]), ['Mis viajes', ''], ['Escribe tu propia visualización', '']]);

divider('Doce viajes', 'Cierra los ojos', 'Elige el lugar que hoy te llame.');
const QS = ['¿Qué vi, oí o sentí?', '¿Qué detalle me llamó más la atención?', '¿Qué me llevo de este viaje?'];
V.forEach(([name, theme, min, intro, ls], i) => {
  page('light', `
    ${head(`Viaje ${i + 1} · ${theme}`, name, '')}
    <div style="display:flex;gap:3mm;margin:1mm 0 3mm"><span style="border:.3mm solid #e4d6ad;border-radius:99px;padding:1mm 3.5mm;font-size:8.8pt">${min} min</span><span style="border:.3mm solid #e4d6ad;border-radius:99px;padding:1mm 3.5mm;font-size:8.8pt">${theme}</span></div>
    <p class="muted" style="margin:0 0 4mm">${esc(intro)}</p>
    <div style="font-family:Literata;font-size:12.6pt;line-height:1.7;color:#2b2140">${ls.map((t) => `<p style="margin:0 0 3.4mm">${esc(t).replace(/· · ·/g, '<span style="color:#d6af5b;letter-spacing:.2em">· · ·</span>')}</p>`).join('')}</div>
    <h3>Un dibujo de lo que vi</h3><div style="height:82mm;border:.3mm dashed #d9ccaa;border-radius:3mm"></div>`);
  page('light', `
    ${head(`Al volver · ${name}`, 'Lo que descubrí', '')}
    ${QS.map((q) => `<h3>${q}</h3>${lines(7, 'tight')}`).join('')}`);
});

page('light', `
  ${head('Mis viajes', 'Registro', 'Una fila por cada viaje.')}
  <table style="width:100%;border-collapse:collapse;font-size:8.8pt;margin-top:2mm">
    <tr style="background:#f6ecd5"><th style="padding:1.8mm;width:18mm">Fecha</th><th style="padding:1.8mm;width:34mm">Viaje</th><th style="padding:1.8mm">Cómo estaba antes → después</th></tr>
    ${('<tr style="height:17mm">' + '<td style="border-bottom:.2mm solid #e8dfc8;border-left:.2mm solid #f0e8d4"></td>'.repeat(3) + '</tr>').repeat(12)}
  </table>`);
page('light', `
  ${head('Tu turno', 'Escribe tu propia visualización', 'Un lugar que te dé paz, real o inventado.')}
  ${steps([['El lugar', '¿Dónde estás?'], ['Los sentidos', '¿Qué ves, oyes, hueles y tocas?'], ['La acción', '¿Qué haces allí: sentarte, caminar, soltar algo, recibir algo?'], ['La vuelta', '¿Qué te llevas al volver?']])}
  <h3>Mi guion</h3>${lines(16, 'tight')}`);

B.closing('Cierra los ojos.<br><em>Ya estás en camino.</em>', 'Para meditar con temporizador y más meditaciones guiadas gratis, visita');
L.toPdf(L.doc('Viajes interiores', B.P), path.join(__dirname, 'out', 'visualizaciones-guiadas.pdf')).then(() => console.log('vis pages', B.count()));
