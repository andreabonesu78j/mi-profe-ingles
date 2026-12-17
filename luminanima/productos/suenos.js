// Producto de pago: «Diario de Sueños» → out/diario-de-suenos.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps } = require('./bookkit');

// Icon: a crescent moon resting on a cloud; outline only when it is a big watermark.
function dreamIcon(size = 60, halo = false) {
  const big = size >= 400;
  const fill = big ? 'none' : 'url(#dg)';
  const st = big ? 'stroke="#d6af5b" stroke-width="1.6"' : '';
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><linearGradient id="dg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#d6af5b"/></linearGradient>
  <radialGradient id="dh" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#dh)"/>' : ''}
  <path d="M58 8a26 26 0 1 0 24 38A21 21 0 0 1 58 8z" fill="${fill}" ${st}/>
  <path d="M18 84h60a12 12 0 0 0 0-24 16 16 0 0 0-30-6 12 12 0 0 0-18 8A11 11 0 0 0 18 84z" fill="${big ? 'none' : '#efe3c2'}" stroke="#d6af5b" stroke-width="${big ? 1.6 : 1.4}"/>
  ${[[86, 14, 2], [92, 28, 1.4], [76, 4, 1.2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${big ? 'none' : '#f3e2b0'}" ${big ? 'stroke="#d6af5b"' : ''}/>`).join('')}</svg>`;
}

const B = book('Diario de Sueños · Luminanima', dreamIcon, 2300);
const { page, head, divider } = B;

/* ---------- opening ---------- */
page('dark', `
  <div class="center" style="margin-top:28mm">${dreamIcon(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Diario imprimible · Luminanima</div>
    <h1 style="font-size:46pt">Diario de <em style="font-style:italic">Sueños</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">Lo que la noche te cuenta</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Trucos para recordar lo que sueñas, preguntas para explorarlo,<br>30 símbolos frecuentes y 30 noches para escribir</p>
  </div>`, 2301);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Escuchar la noche</h2>
  <p>Cada noche soñamos varias veces, aunque casi siempre lo olvidamos en cuanto abrimos los ojos. Los sueños mezclan recuerdos, emociones, preocupaciones y deseos, y lo hacen con imágenes, no con palabras. Por eso a veces parecen tan raros.</p>
  <p>Este diario te ayuda a recordarlos, a anotarlos y a mirarlos con curiosidad. No hay un diccionario universal: el agua, una casa o un perro significan cosas distintas para cada persona. Aquí aprenderás a encontrar lo que significan para ti.</p>
  <div class="orn">${dreamIcon(16)}</div>
  <h3>Cómo usar este diario</h3>
  ${dots(['<b>Parte 1 · Recordar:</b> trucos para que los sueños no se escapen y cómo anotarlos.', '<b>Parte 2 · Explorar:</b> preguntas, 30 símbolos frecuentes y tu propio diccionario.', '<b>Parte 3 · 30 noches:</b> una página para cada sueño.', '<b>Parte 4 · Mirar atrás:</b> sueños que se repiten y lo que has descubierto.'])}
  <div class="box gold" style="margin-top:5mm"><b>Para tu tranquilidad:</b> soñar algo no significa que vaya a pasar. Este diario es para conocerte mejor, no para predecir ni diagnosticar nada. Si tienes pesadillas muy a menudo, te cuesta dormir durante semanas o un sueño te deja muy afectada o afectado, habla con tu médico o con un profesional de la salud mental. Si lo estás pasando mal, en España puedes llamar gratis al 024 y en México a la Línea de la Vida (800 911 2000).</div>`);

B.toc([
  ['Parte 1 · Recordar', ''], ['Siete trucos para recordar', ''], ['Antes de dormir', 'Un pequeño ritual'], ['Cómo anotar un sueño', ''],
  ['Parte 2 · Explorar', ''], ['Preguntas para un sueño', ''], ['30 símbolos frecuentes', ''], ['Mi diccionario de sueños', ''], ['Pesadillas', 'Qué hacer'],
  ['Parte 3 · 30 noches', ''], ['Una página para cada sueño', ''],
  ['Parte 4 · Mirar atrás', ''], ['Sueños que se repiten', ''], ['Lo que he descubierto', ''],
]);

/* ---------- 1. Recordar ---------- */
divider('Parte 1', 'Recordar', 'Los sueños se van en pocos minutos. Atrápalos.');
page('light', `
  ${head('Recordar', 'Siete trucos para recordar tus sueños', 'Con una o dos semanas de práctica, la mayoría de las personas recuerdan mucho más.')}
  ${steps([
    ['Decide recordar', 'Antes de dormir, dite: «Esta noche recordaré lo que sueñe». Parece poco, pero ayuda.'],
    ['Deja el diario junto a la cama', 'Con un bolígrafo que funcione. Si tienes que levantarte a buscarlo, el sueño se va.'],
    ['No te muevas al despertar', 'Quédate unos segundos con los ojos cerrados en la misma postura. Pregúntate: ¿qué estaba soñando?'],
    ['Empieza por el final', 'Recuerda la última escena y tira del hilo hacia atrás, como quien rebobina.'],
    ['Escribe aunque sea poco', 'Una palabra, un color o una emoción ya cuentan. Muchas veces el resto vuelve mientras escribes.'],
    ['Duerme lo suficiente', 'Los sueños más largos llegan al final de la noche. Con prisas o pocas horas, se recuerdan menos.'],
    ['Sé constante', 'Escribe cada mañana, aunque no recuerdes nada. Anota «nada» y la fecha: también es entrenar.'],
  ])}`);
page('light', `
  ${head('Antes de dormir', 'Un pequeño ritual para la noche', 'Cinco minutos para preparar la mente.')}
  ${steps([
    ['Apaga las pantallas', 'Unos 30 minutos antes de dormir, si puedes. Baja la luz.'],
    ['Respira despacio', 'Toma aire contando 4 y suéltalo contando 6, durante un par de minutos.'],
    ['Escribe tu intención', 'Una frase corta en la página de la noche. Por ejemplo: «Quiero recordar mis sueños» o «Me gustaría soñar con algo que me dé calma».'],
    ['Haz una pregunta (opcional)', 'Si algo te preocupa, escríbelo como pregunta: «¿Qué necesito saber sobre…?». No esperes una respuesta literal; mira qué emociones o imágenes aparecen.'],
    ['Suelta', 'Deja el diario abierto en la página siguiente y duerme sin esforzarte por soñar.'],
  ])}
  <h3>Mis intenciones para dormir</h3>${lines(7, 'tight')}`);
page('light', `
  ${head('Escribir', 'Cómo anotar un sueño', 'Lo que vas a encontrar en cada página de la Parte 3.')}
  ${dots([
    '<b>Título:</b> ponle un nombre, como a una película. Ayuda a recordarlo después.',
    '<b>El sueño:</b> escríbelo en presente («Estoy en una casa…»). Así se recuerdan más detalles.',
    '<b>Emociones:</b> lo más importante. Rodea las que sentiste. A veces la emoción dice más que la historia.',
    '<b>Personas, lugares y símbolos:</b> lo que más te llamó la atención.',
    '<b>Conexión con tu vida:</b> ¿qué pasó ayer? ¿Qué te preocupa estos días? ¿A qué te recuerda?',
    '<b>Al despertar:</b> cómo te sentiste, de 1 a 5.',
  ])}
  <div class="box" style="margin-top:6mm"><b>Ejemplo</b>
    <p style="margin:2mm 0 0;font-size:9.6pt"><i>Título:</i> El tren que no paraba. <i>Sueño:</i> Estoy en un tren lleno de gente y no encuentro mi asiento. Veo mi estación por la ventana, pero el tren no se detiene. <i>Emociones:</i> nervios, prisa. <i>Conexión:</i> esta semana siento que el trabajo va demasiado rápido y no tengo mi sitio. <i>Lo que me dice:</i> quizá necesito parar y pedir lo que necesito.</p></div>`);

/* ---------- 2. Explorar ---------- */
divider('Parte 2', 'Explorar', 'Tus sueños hablan tu idioma.');
page('light', `
  ${head('Explorar', 'Ocho preguntas para un sueño', 'Elige dos o tres. No hace falta responderlas todas.')}
  ${steps([
    ['¿Qué sentí?', 'Empieza siempre por la emoción. ¿Dónde más la estoy sintiendo en mi vida?'],
    ['¿Qué pasó ayer?', 'Muchos sueños usan restos del día. ¿Qué parte del sueño viene de algo reciente?'],
    ['Si yo fuera ese personaje…', 'Cada persona del sueño puede ser una parte de ti. ¿Qué parte de mí es?'],
    ['¿Qué haría ese objeto si hablara?', 'Dale voz a un símbolo: «Soy la puerta cerrada y estoy aquí porque…».'],
    ['¿Qué quería y no conseguía?', 'Los sueños de no llegar o no encontrar hablan muchas veces de un deseo.'],
    ['¿A qué me recuerda?', 'Un lugar de la infancia, una canción, una película. Deja que vengan asociaciones.'],
    ['¿Cómo terminó?', 'Si pudieras cambiar el final, ¿cuál elegirías? Escríbelo.'],
    ['¿Qué me pide?', 'Si el sueño tuviera un mensaje sencillo, ¿cuál sería? Una sola frase.'],
  ])}`);

const SYMBOLS = [
  ['Agua', 'Las emociones. Agua tranquila: calma. Agua revuelta o inundaciones: algo que sientes con fuerza.'],
  ['Mar', 'Lo grande y desconocido de ti, lo que todavía no ves del todo.'],
  ['Casa', 'Tú misma o tú mismo. Cada habitación puede ser una parte de tu vida.'],
  ['Habitación nueva', 'Descubrir algo de ti: una capacidad, un deseo, un espacio que no usabas.'],
  ['Caer', 'Inseguridad, perder el control o miedo a fallar en algo.'],
  ['Volar', 'Libertad, ganas de mirar las cosas desde arriba, sentirte capaz.'],
  ['Ser perseguido', 'Algo que evitas: una conversación, una emoción, una tarea pendiente.'],
  ['Dientes que se caen', 'Muy frecuente. Puede hablar de la imagen que das, de inseguridad o de un cambio.'],
  ['Llegar tarde', 'Presión, sensación de no llegar a todo o miedo a perder una oportunidad.'],
  ['Examen', 'Sentirte evaluada o evaluado. ¿Dónde te estás exigiendo demasiado?'],
  ['Estar sin ropa', 'Sentirte expuesta o expuesto, o miedo a que vean cómo eres de verdad.'],
  ['Perderse', 'Duda sobre el camino a seguir o sobre una decisión.'],
  ['Puerta', 'Oportunidad o paso a otra etapa. Cerrada: algo que aún no estás lista o listo para abrir.'],
  ['Escaleras', 'Subir: avanzar, crecer. Bajar: mirar hacia dentro o volver a lo básico.'],
  ['Puente', 'Un cambio, pasar de una etapa a otra, unir dos partes de tu vida.'],
  ['Tren o autobús', 'El rumbo de tu vida. ¿Lo conduces tú o te llevan? ¿Lo pierdes?'],
  ['Coche', 'El control sobre tu camino. ¿Quién conduce? ¿Frena bien?'],
  ['Viaje o maleta', 'Cambio, deseo de algo nuevo, lo que cargas contigo.'],
  ['Bebé', 'Algo que está naciendo: un proyecto, una idea, una nueva etapa que necesita cuidado.'],
  ['Boda', 'Unión o compromiso, no siempre con una persona: también con una decisión.'],
  ['Muerte', 'Casi nunca habla de morir. Suele significar un final que deja sitio a un comienzo.'],
  ['Expareja', 'Una emoción o una parte de ti de esa época, más que la persona en sí.'],
  ['Perro', 'Lealtad, amistad, protección. ¿Era amistoso o daba miedo?'],
  ['Gato', 'Independencia, intuición, tu lado más libre.'],
  ['Serpiente', 'Transformación, algo que cambia de piel. También un miedo o una alerta.'],
  ['Fuego', 'Pasión, energía, rabia o algo que se transforma.'],
  ['Luna', 'Intuición, ciclos, tu mundo interior y emocional.'],
  ['Sol o luz', 'Claridad, alegría, ver algo por fin con nitidez.'],
  ['Teléfono', 'Comunicación: algo que quieres decir o escuchar. ¿Funcionaba?'],
  ['Dinero', 'Valor propio, seguridad, lo que sientes que mereces.'],
];
const symCol = (list) => list.map(([n, t]) => `<p style="margin:0 0 2.8mm;font-size:9.2pt;line-height:1.42"><b style="font-family:Literata;font-size:11.4pt;color:#8a6a2a">${n}</b><br>${esc(t)}</p>`).join('');
page('light', `
  ${head('Símbolos', 'Treinta símbolos frecuentes (I)', 'Son lecturas posibles, no reglas. Si para ti un símbolo significa otra cosa, manda lo tuyo.')}
  <div class="two">${[SYMBOLS.slice(0, 8), SYMBOLS.slice(8, 16)].map((c) => `<div>${symCol(c)}</div>`).join('')}</div>`);
page('light', `
  ${head('Símbolos', 'Treinta símbolos frecuentes (II)', '')}
  <div class="two">${[SYMBOLS.slice(16, 23), SYMBOLS.slice(23)].map((c) => `<div>${symCol(c)}</div>`).join('')}</div>
  <div class="box gold" style="margin-top:4mm"><b>Recuerda:</b> el mismo símbolo puede ser bonito en un sueño y angustioso en otro. Fíjate siempre en cómo te sentiste.</div>`);
page('light', `
  ${head('Mi diccionario', 'Mi diccionario de sueños', 'Anota los símbolos que aparecen en tus sueños y lo que significan para ti.')}
  <table style="width:100%;border-collapse:collapse;font-size:9pt;margin-top:2mm">
    <tr style="background:#f6ecd5"><th style="padding:2mm;text-align:left;width:38mm">Símbolo</th><th style="padding:2mm;text-align:left">Lo que significa para mí</th><th style="padding:2mm;width:22mm">Veces</th></tr>
    ${'<tr style="height:11.6mm"><td style="border-bottom:.2mm solid #e8dfc8"></td><td style="border-bottom:.2mm solid #e8dfc8;border-left:.2mm solid #f0e8d4"></td><td style="border-bottom:.2mm solid #e8dfc8;border-left:.2mm solid #f0e8d4"></td></tr>'.repeat(19)}
  </table>`);
page('light', `
  ${head('Cuando el sueño asusta', 'Pesadillas', 'Todas las personas las tenemos a veces. Aquí tienes qué hacer.')}
  ${steps([
    ['Vuelve al presente', 'Enciende una luz suave, toca algo de tu alrededor y nombra en voz baja tres cosas que ves.'],
    ['Respira', 'Toma aire contando 4 y suéltalo contando 6. Hazlo hasta que el corazón vaya más despacio.'],
    ['Recuerda que fue un sueño', 'Dite: «Estoy a salvo, estoy en mi cama, fue un sueño».'],
    ['Escríbelo por la mañana, no a oscuras', 'Si te altera, déjalo para el día. A la luz se ve distinto.'],
    ['Cambia el final', 'De día, reescribe el sueño con un final que te dé calma. Léelo un par de veces antes de dormir. A muchas personas les ayuda a que la pesadilla pierda fuerza.'],
  ])}
  <div class="box gold" style="margin-top:4mm">Si las pesadillas se repiten muchas noches, tienen que ver con algo muy doloroso que viviste o no te dejan descansar, consulta con tu médico o con un profesional de la salud mental. Hay ayuda y funciona.</div>
  <h3>Mi nuevo final</h3>${lines(5, 'tight')}`);

/* ---------- 3. 30 noches ---------- */
divider('Parte 3', '30 noches', 'Una página para cada sueño.');
const EMO = ['alegría', 'calma', 'amor', 'sorpresa', 'curiosidad', 'nervios', 'miedo', 'tristeza', 'enfado', 'confusión', 'vergüenza', 'nostalgia'];
for (let k = 1; k <= 30; k++) {
  page('light', `
    <div style="display:flex;align-items:center;gap:5mm">${dreamIcon(44)}<div style="flex:1"><div class="kicker" style="margin:0">Noche ${k}</div>
      <div style="display:flex;gap:5mm;font-size:9pt;margin-top:1mm"><span>Fecha: __________</span><span>Horas dormidas: ____</span><span>Luna: ○ ◐ ● ◑</span></div></div></div>
    <div style="margin-top:4mm;font-size:9.4pt">Intención de la noche: ________________________________________________</div>
    <h3 style="margin-top:4mm">Título</h3>${lines(1, 'tight')}
    <h3>El sueño</h3>${lines(10, 'tight')}
    <h3>Emociones <span class="muted" style="font-size:8.6pt;font-weight:400">rodea las que sentiste</span></h3>
    <div style="display:flex;flex-wrap:wrap;gap:2mm">${EMO.map((e) => `<span style="border:.3mm solid #e4d6ad;border-radius:99px;padding:1mm 3mm;font-size:8.6pt">${e}</span>`).join('')}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:5mm;margin-top:3mm">${['Personas', 'Lugares', 'Símbolos'].map((t) => `<div><h3 style="margin:2mm 0 1mm;font-size:11pt">${t}</h3>${lines(3, 'tight')}</div>`).join('')}</div>
    <h3>Conexión con mi vida y lo que creo que me dice</h3>${lines(4, 'tight')}
    <div style="display:flex;align-items:center;gap:4mm;margin-top:3mm;font-size:9.2pt">Al despertar me sentí: ${[1, 2, 3, 4, 5].map((n) => `<span style="width:7mm;height:7mm;border:.3mm solid #d6af5b;border-radius:50%;display:inline-grid;place-items:center;font-size:8pt">${n}</span>`).join('')}<span class="muted" style="font-size:8pt">1 = mal · 5 = muy bien</span></div>`);
}

/* ---------- 4. Mirar atrás ---------- */
divider('Parte 4', 'Mirar atrás', 'Los sueños cobran sentido cuando los ves juntos.');
page('light', `
  ${head('Repeticiones', 'Sueños que se repiten', 'Si un sueño vuelve, suele estar señalando algo que todavía está pendiente.')}
  ${[1, 2, 3].map((n) => `<div class="box"><b style="font-family:Literata;font-size:12pt">Sueño ${n}</b>
    <div style="display:flex;gap:6mm;font-size:9pt;margin-top:1.5mm"><span>Veces que lo he soñado: ____</span><span>Desde cuándo: __________</span></div>
    <p style="margin:2mm 0 0;font-size:9pt">De qué trata y qué cambia cada vez</p>${lines(2, 'tight')}
    <p style="margin:2mm 0 0;font-size:9pt">Qué puede estar pidiéndome</p>${lines(2, 'tight')}</div>`).join('')}`);
page('light', `
  ${head('Resumen', 'Lo que he descubierto', 'Después de 30 noches, mira tus páginas con calma.')}
  <h3>Los símbolos que más aparecen</h3>${lines(3, 'tight')}
  <h3>Las emociones que más se repiten</h3>${lines(3, 'tight')}
  <h3>Lo que pasaba en mi vida cuando soñaba eso</h3>${lines(4, 'tight')}
  <h3>El sueño más bonito</h3>${lines(3, 'tight')}
  <h3>Lo que me han enseñado mis sueños</h3>${lines(5, 'tight')}`);

B.closing('Buenas noches.<br><em>Te escuchas mejor.</em>', 'Para respiraciones guiadas antes de dormir, rituales de luna y más prácticas gratis, visita');
L.toPdf(L.doc('Diario de Sueños', B.P), path.join(__dirname, 'out', 'diario-de-suenos.pdf')).then(() => console.log('suenos pages', B.count()));
