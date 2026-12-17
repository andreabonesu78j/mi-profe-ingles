// Producto de pago: «Cuaderno de Meditaciones guiadas» → out/cuaderno-meditaciones-guiadas.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps } = require('./bookkit');

// Icon: a lotus over a small moon; outline only when it is a big watermark.
function lotus(size = 60, halo = false) {
  const big = size >= 400;
  const f = (c) => (big ? 'fill="none" stroke="#d6af5b" stroke-width="1.5"' : `fill="${c}"`);
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#d6af5b"/></linearGradient>
  <radialGradient id="lh" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#lh)"/>' : ''}
  <circle cx="50" cy="16" r="8" ${f('#f3e2b0')}/>
  <path d="M50 84C38 76 32 64 32 50c8 3 14 9 18 18 4-9 10-15 18-18 0 14-6 26-18 34z" ${f('url(#lg)')}/>
  <path d="M50 70c-4-10-4-22 0-34 4 12 4 24 0 34z" ${f('#fffaf0')}/>
  <path d="M30 58c-8-2-14 0-18 4 6 9 18 16 38 22M70 58c8-2 14 0 18 4-6 9-18 16-38 22" fill="none" stroke="#d6af5b" stroke-width="${big ? 1.5 : 2}" stroke-linecap="round"/></svg>`;
}

const B = book('Meditaciones guiadas · Luminanima', lotus, 2700);
const { page, head, divider } = B;

page('dark', `
  <div class="center" style="margin-top:28mm">${lotus(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Cuaderno imprimible · Luminanima</div>
    <h1 style="font-size:42pt">Meditaciones <em style="font-style:italic">guiadas</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">Doce guiones para leer, grabar y practicar</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Cómo empezar, doce meditaciones paso a paso,<br>un reto de 30 días y páginas para anotar lo que notas</p>
  </div>`, 2701);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Volver, una y otra vez</h2>
  <p>Meditar no es dejar la mente en blanco. Es elegir dónde apoyar la atención, darte cuenta cuando se va y volver con amabilidad. Ese volver, repetido cada día, es lo que poco a poco cambia cómo te sientes.</p>
  <p>Este cuaderno reúne doce meditaciones escritas como guiones. Puedes leerlas antes de practicar, pedir a alguien que te las lea o grabarte leyéndolas despacio con tu propia voz y escucharlas después. Las pausas están marcadas con <b>· · ·</b>.</p>
  <div class="orn">${lotus(16)}</div>
  <h3>Cómo usar este cuaderno</h3>
  ${dots(['<b>Parte 1 · Empezar:</b> postura, dónde y cuándo, y qué hacer con las distracciones.', '<b>Parte 2 · Doce meditaciones:</b> de 3 a 15 minutos, para distintos momentos.', '<b>Parte 3 · Practicar:</b> un reto de 30 días y páginas para anotar después de meditar.'])}
  <div class="box gold" style="margin-top:5mm"><b>Importante:</b> la meditación es una práctica de bienestar y no sustituye el tratamiento médico ni psicológico. Si alguna práctica te hace sentir peor, para y respira con normalidad. Si has vivido un trauma o estás pasando un momento muy difícil, practica con el acompañamiento de un profesional. Si piensas en hacerte daño, en España llama gratis al 024 y en México a la Línea de la Vida (800 911 2000).</div>
  <p class="muted" style="font-size:8.8pt;margin-top:3mm">En luminanima.com/espiritualidad-practica/meditacion tienes gratis un temporizador con campana para practicar.</p>`);

const MEDS = [
  ['Respiración ancla', '5 min', 'Para empezar', 'La base de todas las demás: la respiración como lugar al que volver.', [
    'Siéntate con la espalda recta pero sin rigidez. Apoya las manos sobre los muslos. · · ·',
    'Cierra los ojos o baja la mirada. Toma tres respiraciones un poco más profundas y, al soltar el aire, deja caer los hombros. · · ·',
    'Ahora deja que la respiración vaya a su ritmo. No la cambies. Solo obsérvala. · · ·',
    'Busca dónde la notas mejor: en la nariz, en el pecho o en la barriga. Quédate ahí. · · ·',
    'Cuando te des cuenta de que estás pensando en otra cosa, dite en silencio «pensando» y vuelve a la respiración. Sin enfadarte. Volver es la práctica. · · ·',
    'Sigue así unos minutos: respirar, notar, distraerte, volver. · · ·',
    'Para terminar, toma una respiración más profunda, mueve los dedos y abre los ojos despacio.',
  ]],
  ['Contar respiraciones', '5 min', 'Mente inquieta', 'Si la cabeza va muy deprisa, contar le da algo que hacer.', [
    'Ponte cómoda o cómodo y cierra los ojos. · · ·',
    'Al soltar el aire, cuenta «uno». En la siguiente exhalación, «dos». Así hasta diez. · · ·',
    'Al llegar a diez, vuelve a empezar en uno. · · ·',
    'Si te pierdes o te pasas de diez, no pasa nada: vuelve a uno. A todo el mundo le pasa. · · ·',
    'Deja que los números sean suaves, como un susurro interior. · · ·',
    'En el último minuto, deja de contar y simplemente respira. · · ·',
    'Abre los ojos cuando estés lista o listo.',
  ]],
  ['Escaneo corporal', '10 min', 'Tensión', 'Un recorrido lento por el cuerpo para notar y aflojar.', [
    'Túmbate boca arriba o siéntate con apoyo. Cierra los ojos y respira hondo tres veces. · · ·',
    'Lleva la atención a los pies: los dedos, las plantas, los talones. ¿Qué notas? Temperatura, peso, hormigueo. Al soltar el aire, imagina que se aflojan. · · ·',
    'Sube a los tobillos, las pantorrillas y las rodillas. · · ·',
    'Los muslos y las caderas. Nota el peso del cuerpo apoyado. · · ·',
    'La barriga, que sube y baja. La espalda, de abajo arriba. · · ·',
    'El pecho y los hombros. Si encuentras tensión, respira hacia ella. · · ·',
    'Los brazos, las manos, cada dedo. · · ·',
    'El cuello, la mandíbula, los ojos, la frente. Afloja la cara entera. · · ·',
    'Ahora siente el cuerpo completo, respirando. Quédate así un momento antes de volver.',
  ]],
  ['Los cinco sentidos', '3 min', 'Nervios', 'Para volver al presente cuando la ansiedad sube. Con los ojos abiertos.', [
    'Apoya los pies en el suelo y nota el contacto. · · ·',
    'Respira despacio: toma aire contando cuatro y suéltalo contando seis. Tres veces. · · ·',
    'Nombra en silencio cinco cosas que ves. · · ·',
    'Cuatro cosas que puedes tocar: la ropa, la silla, tus manos. · · ·',
    'Tres sonidos, cercanos o lejanos. · · ·',
    'Dos olores, aunque sean muy suaves. Y un sabor. · · ·',
    'Termina diciéndote: «Estoy aquí. Ahora mismo, estoy bien».',
  ]],
  ['Bondad amorosa', '10 min', 'Corazón', 'Repetir buenos deseos, primero para ti y luego para los demás.', [
    'Siéntate y pon una mano en el pecho si te ayuda. Respira con calma. · · ·',
    'Repite despacio, para ti: «Que esté bien. Que esté en paz. Que me trate con cariño. Que viva con tranquilidad». · · ·',
    'Repite las frases varias veces. Si aparece resistencia, nótala y sigue. · · ·',
    'Piensa en alguien que te haga sonreír y dirige las frases hacia esa persona: «Que estés bien. Que estés en paz…». · · ·',
    'Ahora alguien a quien ves a menudo pero no conoces bien. · · ·',
    'Amplía el deseo a todas las personas: «Que todos estén bien. Que todos estén en paz». · · ·',
    'Vuelve a ti una última vez y abre los ojos despacio.',
  ]],
  ['El lugar tranquilo', '10 min', 'Descanso', 'Una visualización para crear un refugio interior al que volver.', [
    'Cierra los ojos y respira lento unas cuantas veces. · · ·',
    'Imagina un lugar donde te sientas a salvo. Puede ser real o inventado: una playa, un bosque, una habitación. · · ·',
    'Mira a tu alrededor. ¿Qué colores ves? ¿Qué luz hay? · · ·',
    '¿Qué sonidos se oyen? ¿Qué temperatura hace? ¿Hay algún olor? · · ·',
    'Busca un sitio donde sentarte o tumbarte en ese lugar. Nota cómo el cuerpo se relaja. · · ·',
    'Dale a este lugar una palabra que te ayude a volver: «mar», «calma», «casa». · · ·',
    'Despídete sabiendo que puedes volver cuando quieras, solo con esa palabra. Abre los ojos.',
  ]],
  ['Para dormir', '10 min', 'Noche', 'Ya en la cama, para soltar el día.', [
    'Túmbate como sueles dormir. Deja que la cama te sostenga. · · ·',
    'Toma aire contando cuatro y suéltalo contando seis. Diez veces, sin esfuerzo. · · ·',
    'Imagina el día como una película que pasa deprisa. No te detengas en nada. Al final, apaga la pantalla. · · ·',
    'Con cada exhalación, nota que pesan un poco más los pies, las piernas, la espalda, los brazos, la cabeza. · · ·',
    'Si llega un pensamiento, imagina que lo dejas en una caja para mañana y cierras la tapa. · · ·',
    'Vuelve a la respiración, lenta y tranquila, y déjate llevar.',
  ]],
  ['Caminar despacio', '10 min', 'Movimiento', 'Para quien no puede estar quieto. Elige un recorrido corto y seguro.', [
    'De pie, siente el peso del cuerpo sobre los pies. · · ·',
    'Levanta un pie muy despacio, muévelo hacia delante y apóyalo: talón, planta, dedos. Luego el otro. · · ·',
    'Si te ayuda, dite en silencio: «levanto, muevo, apoyo». · · ·',
    'Al final del recorrido, para, respira y gira despacio. · · ·',
    'Sigue unos minutos. Si la mente se va, vuelve a la sensación de los pies. · · ·',
    'Al final, camina a tu ritmo normal y nota los sonidos y el aire.',
  ]],
  ['La montaña', '10 min', 'Estabilidad', 'Para los días en que todo se mueve: sentirte firme como una montaña.', [
    'Siéntate con la espalda recta y la base bien apoyada. · · ·',
    'Imagina una montaña grande y hermosa. Mira su cima, sus laderas, su base ancha. · · ·',
    'Imagina que te conviertes en esa montaña. Tu base es tu asiento; tu cima, tu cabeza. · · ·',
    'Pasan las estaciones: sol, lluvia, nieve, viento. La montaña cambia por fuera, pero sigue ahí. · · ·',
    'Tus pensamientos y emociones son el clima. Tú eres la montaña. · · ·',
    'Quédate unos minutos sintiendo esa estabilidad. · · ·',
    'Antes de abrir los ojos, recuerda que puedes volver a ser montaña en cualquier momento del día.',
  ]],
  ['Luna nueva: sembrar', '10 min', 'Luna', 'Para el inicio del ciclo lunar: elegir una intención.', [
    'Siéntate en penumbra. Si quieres, enciende una vela y mírala unos segundos. · · ·',
    'Cierra los ojos e imagina un cielo oscuro, sin luna, lleno de estrellas. · · ·',
    'Pregúntate: ¿qué quiero sembrar en este ciclo? Deja que llegue una palabra o una imagen. · · ·',
    'Imagina esa intención como una semilla que colocas en tierra fértil. · · ·',
    'Respira hacia ella, como si la regaras con cada exhalación. · · ·',
    'Dite: «Siembro esta intención con paciencia y confianza». · · ·',
    'Abre los ojos y escríbela. Apaga la vela.',
  ]],
  ['Luna llena: agradecer y soltar', '10 min', 'Luna', 'Cuando la luna está llena: mirar lo vivido.', [
    'Si puedes, mira la luna unos instantes. Si no, imagínala grande y brillante. · · ·',
    'Cierra los ojos. Al tomar aire, imagina que su luz plateada entra y te llena. · · ·',
    'Piensa en tres cosas que han ido bien desde la última luna nueva. Por cada una, «gracias». · · ·',
    'Pregúntate qué te pesa ahora: una preocupación, un hábito, un enfado. · · ·',
    'Al soltar el aire, imagina que eso sale de ti como una sombra y la luz lo disuelve. · · ·',
    'Quédate unos minutos sintiéndote ligera o ligero.',
  ]],
  ['Buenos días', '5 min', 'Mañana', 'Antes de mirar el móvil, para empezar el día con intención.', [
    'Estírate y bosteza si te apetece. Luego siéntate. · · ·',
    'Tres respiraciones profundas. Nota cómo está tu energía hoy, sin juzgarla. · · ·',
    'Agradece una cosa pequeña: la cama, la luz, alguien que te quiere. · · ·',
    'Imagina tu día y cómo te gustaría vivirlo, incluso los momentos difíciles. · · ·',
    'Elige una palabra para hoy: «calma», «paciencia», «paso a paso». Repítela tres veces. · · ·',
    'Abre los ojos, bebe agua y llévate tu palabra.',
  ]],
];

B.toc([
  ['Parte 1 · Empezar', ''], ['Postura, lugar y momento', ''], ['Cuando la mente se va', ''],
  ['Parte 2 · Doce meditaciones', ''], ...MEDS.map((m, i) => [`${i + 1}. ${m[0]}`, `${m[1]} · ${m[2]}`]),
  ['Parte 3 · Practicar', ''], ['Reto de 30 días', ''], ['Después de meditar', 'Ocho páginas'], ['Mi práctica', ''],
]);

/* ---------- 1. Empezar ---------- */
divider('Parte 1', 'Empezar', 'Poco, cada día y sin juzgarte.');
page('light', `
  ${head('Lo básico', 'Postura, lugar y momento', 'No hace falta sentarse en el suelo ni cruzar las piernas.')}
  <div class="two">
    <div><h3 style="margin-top:2mm">Tres posturas</h3>${steps([
      ['En una silla', 'Los pies apoyados en el suelo, la espalda separada del respaldo y las manos sobre los muslos. La más fácil para empezar.'],
      ['En un cojín', 'Sentada o sentado en el borde de un cojín firme, con las rodillas más bajas que las caderas.'],
      ['Tumbada o tumbado', 'Ideal para el escaneo corporal o para dormir. De día puede darte sueño.'],
    ])}</div>
    <div><h3 style="margin-top:2mm">Lugar y momento</h3>${dots([
      'Un rincón tranquilo, siempre el mismo si puedes.',
      'Mejor a la misma hora: después del café, al llegar a casa, antes de dormir.',
      'Avisa en casa o pon el móvil en silencio.',
      'Empieza con 5 minutos. Ya subirás.',
      'Un temporizador con un sonido suave para no mirar el reloj.',
    ])}</div>
  </div>
  <div class="box" style="margin-top:6mm"><b>Grabar tus guiones:</b> lee el guion despacio con el móvil grabando. En cada <b>· · ·</b> deja unos 15 o 20 segundos de silencio. Tu propia voz suele ser la que mejor te calma.</div>
  <h3>Mi rincón y mi hora</h3>${lines(4, 'tight')}`);
page('light', `
  ${head('Sin juzgarte', 'Cuando la mente se va', 'Las dificultades más comunes y qué hacer con ellas.')}
  ${[
    ['«No paro de pensar»', 'Es lo normal: la mente piensa. Meditar no es parar los pensamientos, es darte cuenta y volver. Cada vuelta cuenta.'],
    ['«Me aburro»', 'Pon curiosidad: ¿cómo es exactamente esta respiración? ¿Es igual que la anterior? El aburrimiento también se puede observar.'],
    ['«Me duermo»', 'Siéntate más recta o recto, abre un poco los ojos o medita a otra hora del día.'],
    ['«Me pica, me duele»', 'Observa la molestia unos segundos. Si sigue, muévete despacio y con atención. No tienes que aguantar.'],
    ['«No tengo tiempo»', 'Tres minutos valen. Mejor poco cada día que mucho de vez en cuando.'],
    ['«Me pongo nerviosa o nervioso»', 'Abre los ojos, apoya los pies y prueba la meditación de los cinco sentidos. Si te pasa a menudo, habla con un profesional.'],
  ].map(([t, x]) => `<div class="box"><b style="font-family:Literata;font-size:12pt">${t}</b><p style="margin:1.5mm 0 0;font-size:9.8pt">${x}</p></div>`).join('')}`);

/* ---------- 2. Meditaciones ---------- */
divider('Parte 2', 'Doce meditaciones', 'Léelas, grábalas o pide que te las lean.');
MEDS.forEach(([name, dur, theme, intro, lines_], i) => {
  page('light', `
    ${head(`Meditación ${i + 1} · ${theme}`, name, '')}
    <div style="display:flex;gap:4mm;margin:1mm 0 3mm"><span style="border:.3mm solid #e4d6ad;border-radius:99px;padding:1mm 3.5mm;font-size:8.8pt">${dur}</span><span style="border:.3mm solid #e4d6ad;border-radius:99px;padding:1mm 3.5mm;font-size:8.8pt">${theme}</span></div>
    <p class="muted" style="margin:0 0 3mm">${esc(intro)}</p>
    <div style="font-family:Literata;font-size:${lines_.length > 7 ? 11.2 : 12}pt;line-height:1.62;color:#2b2140">${lines_.map((t) => `<p style="margin:0 0 2.8mm">${esc(t).replace(/· · ·/g, '<span style="color:#d6af5b;letter-spacing:.2em">· · ·</span>')}</p>`).join('')}</div>
    <h3 style="margin-top:4mm">Lo que noté</h3>${lines(lines_.length > 7 ? 7 : 10, 'tight')}`);
});

/* ---------- 3. Practicar ---------- */
divider('Parte 3', 'Practicar', 'Lo que se repite, se queda.');
page('light', `
  ${head('Reto', '30 días meditando', 'Colorea un círculo cada día que medites. Anota los minutos dentro.')}
  <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:4mm;margin-top:4mm">${Array.from({ length: 30 }, (_, k) => `<div style="text-align:center"><div style="width:22mm;height:22mm;margin:0 auto;border:.4mm solid #d6af5b;border-radius:50%;display:grid;place-items:center;font-family:Literata;font-size:13pt;color:#8a6a2a">${k + 1}</div><div style="font-size:7.6pt;margin-top:1mm" class="muted">___ min</div></div>`).join('')}</div>
  <div class="box gold" style="margin-top:7mm"><b>Si fallas un día</b>, no empieces de cero: sigue al día siguiente. La regla es sencilla: nunca dos días seguidos sin meditar.</div>
  <h3>Mi premio al terminar el reto</h3>${lines(2, 'tight')}`);
for (let w = 1; w <= 8; w++) {
  page('light', `
    ${head('Después de meditar', `Semana ${w}`, 'Una línea por día basta.')}
    <table style="width:100%;border-collapse:collapse;font-size:8.8pt;margin-top:2mm">
      <tr style="background:#f6ecd5"><th style="padding:1.8mm;width:16mm">Día</th><th style="padding:1.8mm;width:40mm">Meditación</th><th style="padding:1.8mm;width:12mm">Min</th><th style="padding:1.8mm">Antes → después · lo que noté</th></tr>
      ${['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'].map((d) => `<tr style="height:25mm"><td style="border-bottom:.2mm solid #e8dfc8;font-family:Literata;font-size:10.4pt;color:#8a6a2a">${d}</td>${'<td style="border-bottom:.2mm solid #e8dfc8;border-left:.2mm solid #f0e8d4"></td>'.repeat(3)}</tr>`).join('')}
    </table>
    <h3>Esta semana he aprendido</h3>${lines(2, 'tight')}`);
}
page('light', `
  ${head('Mi práctica', 'Lo que me funciona', 'Después de un mes, mira tus páginas.')}
  <h3>Mis meditaciones favoritas y por qué</h3>${lines(4, 'tight')}
  <h3>El mejor momento del día para mí</h3>${lines(2, 'tight')}
  <h3>Lo que ha cambiado desde que medito</h3>${lines(5, 'tight')}
  <h3>Mi compromiso para el próximo mes</h3>${lines(3, 'tight')}
  <h3>Mi propio guion: una meditación escrita por mí</h3>${lines(7, 'tight')}`);

B.closing('Respira.<br><em>Vuelve. Otra vez.</em>', 'Para meditar con temporizador y campana, y más meditaciones guiadas gratis, visita');
L.toPdf(L.doc('Meditaciones guiadas', B.P), path.join(__dirname, 'out', 'cuaderno-meditaciones-guiadas.pdf')).then(() => console.log('med pages', B.count()));
