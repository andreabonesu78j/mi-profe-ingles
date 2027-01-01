// Producto de pago: «Los 12 signos del zodiaco» → out/guia-12-signos.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps } = require('./bookkit');
const { SIGNS, EL, g, wheel } = require('./astrokit');

// Extra per sign, written for this guide.
const X = {
  aries: ['Me permito empezar, y también me permito terminar.', '¿Qué empezaría hoy si no tuviera miedo de equivocarme?', 'Enciende una vela roja un martes y escribe una sola cosa que vas a empezar esta semana. Hazla al día siguiente.', 'Leo, Sagitario', 'Géminis, Acuario'],
  tauro: ['Me doy permiso para disfrutar sin culpa.', '¿Qué me da seguridad de verdad, más allá de lo material?', 'Prepara una comida despacio, con ingredientes que te gusten, y cómela sin pantallas. Agradece cada sabor.', 'Virgo, Capricornio', 'Cáncer, Piscis'],
  geminis: ['Mi curiosidad es un regalo; elijo hacia dónde la llevo.', '¿Qué idea me ronda desde hace tiempo y merece que la termine?', 'Escribe durante diez minutos sin parar todo lo que tienes en la cabeza. Después subraya una sola idea.', 'Libra, Acuario', 'Aries, Leo'],
  cancer: ['Me cuido como cuido a quien quiero.', '¿Qué necesito yo, hoy, para sentirme en casa?', 'Una noche de luna, date un baño o una ducha lenta y escribe una carta de cariño a ti misma o a ti mismo.', 'Escorpio, Piscis', 'Tauro, Virgo'],
  leo: ['Brillo sin pedir permiso, y dejo brillar a los demás.', '¿Qué haría por puro gusto si nadie me mirara?', 'Ponte tu ropa favorita, haz algo creativo una hora y celébralo, aunque sea a solas.', 'Aries, Sagitario', 'Géminis, Libra'],
  virgo: ['Hacerlo bien es suficiente. No necesito hacerlo perfecto.', '¿Dónde me exijo más de lo que le exigiría a otra persona?', 'Ordena un solo cajón con calma. Al terminar, escribe tres cosas que hiciste bien hoy.', 'Tauro, Capricornio', 'Cáncer, Escorpio'],
  libra: ['Mi paz también cuenta cuando busco el equilibrio.', '¿Qué decisión estoy aplazando por no incomodar?', 'Prepara un rincón bonito con una flor y una vela. Siéntate allí y escribe lo que tú quieres, sin pensar en los demás.', 'Géminis, Acuario', 'Leo, Sagitario'],
  escorpio: ['Suelto lo que ya no me pertenece y me quedo con lo que soy.', '¿Qué estoy guardando que me pesa más de lo que me protege?', 'Escribe en un papel lo que quieres soltar, rómpelo en trozos y tíralo. Después respira hondo tres veces.', 'Cáncer, Piscis', 'Virgo, Capricornio'],
  sagitario: ['La aventura también está en lo que ya tengo cerca.', '¿Qué me gustaría aprender este año, solo por el placer de saber?', 'Sal a caminar por un sitio donde nunca has estado, aunque sea en tu ciudad, y anota tres descubrimientos.', 'Aries, Leo', 'Libra, Acuario'],
  capricornio: ['Avanzo paso a paso, y también descanso.', '¿Qué logro mío no he celebrado todavía?', 'Escribe tus metas del año en tres niveles: lo de este mes, lo de este año, lo de toda la vida. Elige un primer paso pequeño.', 'Tauro, Virgo', 'Escorpio, Piscis'],
  acuario: ['Ser diferente es mi forma de aportar.', '¿Qué cambio quiero ver en el mundo, y qué parte empieza en mí?', 'Haz algo por tu comunidad esta semana: ayudar a un vecino, donar algo, compartir lo que sabes.', 'Géminis, Libra', 'Aries, Sagitario'],
  piscis: ['Confío en mi intuición y también en mis límites.', '¿Qué sueño, de noche o de día, se repite últimamente?', 'Antes de dormir, escucha música suave con los ojos cerrados y deja una libreta junto a la cama para tus sueños.', 'Cáncer, Escorpio', 'Tauro, Capricornio'],
};


// Luz, sombra y cómo cuidar a cada signo.
const Y = {
  aries: [['Valentía para dar el primer paso', 'Sinceridad sin rodeos', 'Energía que contagia'], ['Impaciencia', 'Enfado rápido', 'Dejar cosas a medias'], 'Dale retos y espacio para decidir. Cuando se enfada, espera a que se enfríe: se le pasa pronto.'],
  tauro: [['Constancia y lealtad', 'Calma que da seguridad', 'Sentido del placer y de la belleza'], ['Terquedad', 'Miedo al cambio', 'Apego a lo conocido'], 'Dale tiempo, rutinas y gestos que se puedan tocar: una comida rica, un abrazo largo.'],
  geminis: [['Curiosidad infinita', 'Humor y agilidad mental', 'Facilidad para conectar'], ['Dispersión', 'Nerviosismo', 'Cambiar de idea sin avisar'], 'Conversa con ella o con él, sorpréndele con algo nuevo y no le pidas que decida todo hoy.'],
  cancer: [['Ternura y cuidado', 'Memoria emocional', 'Intuición para lo que otros sienten'], ['Susceptibilidad', 'Encerrarse en su caparazón', 'Cuidar de todos menos de sí'], 'Hazle sentir en casa. Recuerda las fechas importantes y pregúntale de verdad cómo está.'],
  leo: [['Generosidad y calidez', 'Creatividad', 'Lealtad a quien quiere'], ['Orgullo', 'Necesidad de aprobación', 'Dramatizar'], 'Reconoce lo que hace bien, en voz alta. Celebra sus logros y ríe con sus historias.'],
  virgo: [['Atención al detalle', 'Ganas de ayudar', 'Sentido práctico'], ['Autoexigencia', 'Preocupación', 'Crítica, sobre todo hacia sí'], 'Agradécele lo que hace por ti y ayúdale a descansar. Un plan claro le da paz.'],
  libra: [['Diplomacia', 'Sentido de la belleza', 'Capacidad de ver los dos lados'], ['Indecisión', 'Evitar el conflicto', 'Depender de la opinión ajena'], 'Cuida las formas, crea ambientes bonitos y anímale a decir lo que quiere de verdad.'],
  escorpio: [['Profundidad', 'Lealtad total', 'Capacidad de transformarse'], ['Celos', 'Desconfianza', 'Guardar rencor'], 'Sé honesta u honesto con ella o con él, siempre. Respeta su intimidad y sus silencios.'],
  sagitario: [['Optimismo', 'Espíritu libre', 'Sed de aprender'], ['Prometer de más', 'Impaciencia con la rutina', 'Franqueza sin filtro'], 'Comparte aventuras y conversaciones sobre la vida. No intentes atarle: vuelve si es libre.'],
  capricornio: [['Responsabilidad', 'Paciencia', 'Constancia para lograr metas'], ['Frialdad aparente', 'Trabajar sin descanso', 'Pesimismo'], 'Respeta sus metas y recuérdale que también merece descansar y celebrar.'],
  acuario: [['Originalidad', 'Amistad sincera', 'Visión de futuro'], ['Distancia emocional', 'Rebeldía por sistema', 'Terquedad en sus ideas'], 'Dale libertad, comparte sus causas y valora lo que le hace diferente.'],
  piscis: [['Empatía y compasión', 'Imaginación y arte', 'Intuición'], ['Evadirse', 'Dificultad para poner límites', 'Confusión'], 'Escúchale sin juzgar, cuida sus sueños y ayúdale con lo práctico, con cariño.'],
};

const B = book('Los 12 signos del zodiaco · Luminanima', wheel, 4100);
const { page, head, divider } = B;
const bigG = (s, size = 64) => `<span style="font-family:'DejaVu Sans',sans-serif;font-size:${size}pt;color:${EL[s.element]};line-height:1">${s.glyph}\uFE0E</span>`;

page('dark', `
  <div class="center" style="margin-top:26mm">${wheel(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Guía ilustrada · Luminanima</div>
    <h1 style="font-size:42pt">Los 12 signos <em style="font-style:italic">del zodiaco</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">Conócete, y entiende mejor a quien quieres</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Personalidad, amor, trabajo, retos, afirmaciones<br>y un pequeño ritual para cada signo</p>
  </div>`, 4101);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Un lenguaje para conocerte</h2>
  <p>La astrología es uno de los lenguajes simbólicos más antiguos: durante miles de años, las personas han mirado el cielo para ponerle nombre a lo que sentían por dentro. En esta guía la usamos así, como un espejo para reflexionar, no como una forma de predecir el futuro ni de encasillar a nadie.</p>
  <p>Tu signo solar es solo una parte de ti. La Luna, el ascendente y los demás planetas de tu carta natal añaden matices: por eso dos personas del mismo signo pueden ser muy distintas. Si quieres conocer tu carta completa, puedes calcularla gratis en luminanima.com.</p>
  <div class="orn">${wheel(16)}</div>
  ${steps([
    ['Lee primero tu signo', 'Después el de tu Luna y tu ascendente, si los conoces.'],
    ['Lee los signos de las personas que quieres', 'Te ayudará a entender cómo aman, cómo hablan y qué necesitan.'],
    ['Usa las preguntas y los rituales', 'Cada signo tiene una pregunta para tu diario y un pequeño ritual para cuando el Sol pase por él.'],
  ])}
  <div class="box gold" style="margin-top:5mm"><b>Recuerda:</b> nada de lo que leas aquí es un destino. Eres libre de elegir cómo vives cada parte de ti.</div>`);

B.toc([
  ['Parte 1 · Las bases', ''], ['Los cuatro elementos', ''], ['Las tres modalidades', ''], ['Los regentes', ''],
  ['Parte 2 · Los doce signos', ''], ...SIGNS.map((s) => [s.name, s.dates]),
  ['Parte 3 · Relaciones', ''], ['Compatibilidad por elementos', ''], ['Mis personas y sus signos', ''],
]);

divider('Parte 1', 'Las bases', 'Elementos, modalidades y planetas regentes: las tres claves que explican cada signo.');

const ELS = [
  ['Fuego', 'Aries, Leo, Sagitario', 'Entusiasmo, acción, inspiración. El fuego necesita moverse, crear y sentirse vivo. En exceso: impaciencia. En falta: desánimo.'],
  ['Tierra', 'Tauro, Virgo, Capricornio', 'Constancia, sentido práctico, cuidado del cuerpo. La tierra necesita resultados que se puedan tocar. En exceso: rigidez. En falta: dispersión.'],
  ['Aire', 'Géminis, Libra, Acuario', 'Ideas, palabras, relaciones. El aire necesita conversar, aprender y compartir. En exceso: vivir en la cabeza. En falta: dificultad para explicar lo que sientes.'],
  ['Agua', 'Cáncer, Escorpio, Piscis', 'Emoción, intuición, empatía. El agua necesita sentir y conectar. En exceso: dejarse arrastrar. En falta: distancia emocional.'],
];
page('light', `
  ${head('Las bases', 'Los cuatro elementos', 'Cada signo pertenece a un elemento. Es su temperamento.')}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-top:4mm">${ELS.map(([n, s, t]) => `
    <div class="box" style="border-top:1.4mm solid ${EL[n]}"><h3 style="margin:0 0 1mm;color:${EL[n]}">${n}</h3><div class="kicker" style="margin:0 0 2mm">${s}</div><p style="font-size:10pt;margin:0">${t}</p></div>`).join('')}</div>
  <h3>¿Qué elemento sientes más fuerte en ti? ¿Cuál te falta?</h3>${lines(5, 'tight')}`);

page('light', `
  ${head('Las bases', 'Las tres modalidades', 'La modalidad dice cómo usa cada signo su energía.')}
  <div class="box" style="margin-top:4mm"><h3 style="margin:0">Cardinales · Aries, Cáncer, Libra, Capricornio</h3><p style="margin:1mm 0 0">Empiezan las estaciones, y también las cosas. Toman la iniciativa, abren caminos y proponen. Su reto es sostener lo que empiezan.</p></div>
  <div class="box" style="margin-top:4mm"><h3 style="margin:0">Fijos · Tauro, Leo, Escorpio, Acuario</h3><p style="margin:1mm 0 0">Están en el centro de cada estación. Son constantes, leales y profundos. Su reto es soltar y adaptarse cuando algo ya no funciona.</p></div>
  <div class="box" style="margin-top:4mm"><h3 style="margin:0">Mutables · Géminis, Virgo, Sagitario, Piscis</h3><p style="margin:1mm 0 0">Cierran las estaciones y preparan el cambio. Son flexibles, curiosos y adaptables. Su reto es comprometerse y no dispersarse.</p></div>
  <h3>Piensa en un proyecto reciente: ¿te costó más empezarlo, sostenerlo o cambiarlo?</h3>${lines(6, 'tight')}`);

page('light', `
  ${head('Las bases', 'Los regentes', 'Cada signo tiene un planeta que lo «gobierna» y le da su tono.')}
  <table style="width:100%;border-collapse:collapse;font-size:10pt;margin-top:3mm">
  <tr style="color:#8a6a2a;font-size:8.4pt;text-transform:uppercase;letter-spacing:.08em"><td>Signo</td><td>Fechas</td><td>Elemento</td><td>Modalidad</td><td>Regente</td></tr>
  ${SIGNS.map((s) => `<tr style="border-top:.2mm solid #e8dfc8"><td style="padding:2.2mm 0"><span style="color:${EL[s.element]}">${g(s.glyph)}</span> ${s.name}</td><td>${s.dates}</td><td>${s.element}</td><td>${s.mode}</td><td>${s.ruler}</td></tr>`).join('')}
  </table>
  <p class="muted" style="font-size:9pt;margin-top:3mm">Las fechas pueden variar un día según el año: el Sol no cambia de signo siempre a la misma hora. Si naciste en el límite entre dos signos, calcula tu carta para saber cuál es el tuyo.</p>`);

divider('Parte 2', 'Los doce signos', 'Dos páginas para cada signo: cómo brilla, cómo ama, cómo trabaja, qué le cuesta y qué le ayuda.');

SIGNS.forEach((s) => {
  const [af, q, rit, same, comp] = X[s.slug];
  const [luz, sombra, cuida] = Y[s.slug];
  page('light', `
    <div style="display:flex;gap:7mm;align-items:center">${bigG(s, 70)}<div>
      <div class="kicker" style="margin:0">${s.element} · ${s.mode} · Regente: ${s.ruler}</div>
      <h2 style="margin:0;font-size:30pt">${s.name}</h2><p class="muted" style="margin:0">${s.dates}</p></div></div>
    <div style="display:flex;gap:2mm;margin:4mm 0 2mm">${s.keys.map((k) => `<span style="border:.3mm solid ${EL[s.element]};border-radius:5mm;padding:.8mm 3.5mm;font-size:9pt">${k}</span>`).join('')}</div>
    <h3>Sol en ${s.name}</h3><p>${esc(s.sol)}</p>
    <h3>Luna en ${s.name}</h3><p>${esc(s.luna)}</p>
    <h3>Ascendente ${s.name}</h3><p>${esc(s.asc)}</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-top:3mm">
      <div class="box"><div class="kicker" style="margin:0 0 1mm">Su luz</div>${dots(luz)}</div>
      <div class="box"><div class="kicker" style="margin:0 0 1mm">Su sombra</div>${dots(sombra)}</div></div>
    <p style="margin-top:3mm"><b>Cómo cuidar a un ${s.name}:</b> ${esc(cuida)}</p>
    <div class="box" style="border-left:1.4mm solid ${EL[s.element]};margin-top:4mm"><div class="kicker" style="margin:0 0 1mm">Afirmación</div><p style="font-family:Literata;font-style:italic;font-size:14pt;margin:0">«${esc(af)}»</p></div>`);
  page('light', `
    <div class="kicker">${s.name} ${g(s.glyph)}</div>
    <div class="two" style="display:grid;grid-template-columns:1fr 1fr;gap:6mm">
      <div><h3 style="margin-top:0">En el amor</h3><p style="font-size:10.8pt">${esc(s.amor)}</p></div>
      <div><h3 style="margin-top:0">En el trabajo</h3><p style="font-size:10.8pt">${esc(s.trabajo)}</p></div></div>
    <h3>Su reto</h3><p style="font-size:10.8pt">${esc(s.reto)}</p>
    <p style="font-size:10.2pt;margin:1mm 0;line-height:1.7"><b>Mercurio en ${s.name}:</b> ${esc(s.mercurio)}<br><b>Venus en ${s.name}:</b> ${esc(s.venus)}<br><b>Marte en ${s.name}:</b> ${esc(s.marte)}</p>
    <p style="font-size:10.2pt;margin:1mm 0"><b>Se entiende fácil con</b> ${same} (mismo elemento) y con ${comp} (elemento complementario).</p>
    <div class="box gold" style="margin-top:3mm"><b>Ritual para la temporada de ${s.name}</b> (${s.dates}): ${esc(rit)}</div>
    <h3>${esc(q)}</h3>${lines(11, 'tight')}`);
});

divider('Parte 3', 'Relaciones', 'Cómo se encuentran los elementos, y un espacio para las personas que quieres.');

page('light', `
  ${head('Relaciones', 'Compatibilidad por elementos', 'No hay combinaciones prohibidas: solo dinámicas distintas.')}
  ${dots([
    '<b>Mismo elemento</b> (Fuego con Fuego, Agua con Agua…): os entendéis sin explicaros. El reto es no potenciar los mismos defectos.',
    '<b>Fuego y Aire</b>: el aire aviva el fuego. Ideas y entusiasmo, mucha chispa. El reto es aterrizar.',
    '<b>Tierra y Agua</b>: el agua nutre la tierra. Cuidado, ternura y estabilidad. El reto es no encerrarse.',
    '<b>Fuego y Agua</b>: vapor. Mucha pasión y mucha intensidad. El reto es respetar ritmos muy distintos.',
    '<b>Tierra y Aire</b>: el aire trae ideas, la tierra las construye. El reto es valorar lo que el otro aporta.',
    '<b>Fuego y Tierra</b>: el fuego impulsa, la tierra sostiene. El reto es la paciencia mutua.',
    '<b>Aire y Agua</b>: la mente y el corazón. Pueden enseñarse mucho. El reto es sentirse comprendidos.',
  ])}
  <div class="box gold" style="margin-top:4mm">Para ver una relación de verdad hace falta comparar las cartas completas: la Luna y Venus dicen mucho más del amor que el Sol. Y, sobre todo, cuenta lo que dos personas eligen construir.</div>`);

page('light', `
  ${head('Relaciones', 'Mis personas y sus signos', 'Anota los signos de tu gente y lo que has aprendido de cada uno.')}
  <table style="width:100%;border-collapse:collapse;font-size:9.6pt;margin-top:3mm">
  <tr style="color:#8a6a2a;font-size:8pt;text-transform:uppercase;letter-spacing:.08em"><td style="width:28%">Persona</td><td style="width:18%">Sol</td><td style="width:18%">Luna</td><td>Lo que me enseña</td></tr>
  ${Array.from({ length: 14 }, () => '<tr style="border-bottom:.2mm solid #d9cba8"><td style="height:11mm"></td><td></td><td></td><td></td></tr>').join('')}</table>`);

B.closing('El cielo<br><em>dentro de ti</em>', 'Calcula gratis tu carta natal completa, con Luna y ascendente, en');
L.toPdf(L.doc('Los 12 signos del zodiaco', B.P), path.join(__dirname, 'out', 'guia-12-signos.pdf')).then(() => console.log('signos pages', B.count()));
