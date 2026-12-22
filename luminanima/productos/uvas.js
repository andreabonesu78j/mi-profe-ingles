// Regalo gratis (lead magnet): «12 uvas, 12 deseos» → out/12-uvas-12-deseos.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps } = require('./bookkit');

// Racimo de 12 uvas (4+3+2+2+1) con una hoja y una estrella.
function grapes(size = 60, light = false) {
  const c = light ? '#e2c47c' : '#b8913f';
  const rows = [[4, 0], [3, 1], [3, 2], [2, 3]];
  let dotsSvg = '';
  rows.forEach(([n, r]) => {
    for (let i = 0; i < n; i++) {
      const x = 50 + (i - (n - 1) / 2) * 15;
      const y = 40 + r * 13;
      dotsSvg += `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="${c}" stroke-width="2.2"/>`;
    }
  });
  dotsSvg += `<circle cx="50" cy="92" r="7" fill="none" stroke="${c}" stroke-width="2.2"/>`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 104" style="display:inline-block">
    <path d="M50 32 C50 22 54 16 60 12" fill="none" stroke="${c}" stroke-width="2.2"/>
    <path d="M58 14 C66 6 80 8 84 16 C74 20 64 20 58 14Z" fill="none" stroke="${c}" stroke-width="2.2"/>
    <path d="M24 12 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2z" fill="${c}"/>
    ${dotsSvg}</svg>`;
}

const SHOP = 'luminanima.com/producto/';
const MONTHS = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const HINTS = ['Un comienzo', 'Algo que cuidar', 'Algo que aprender', 'Algo que sembrar', 'Algo que celebrar', 'Un lugar al que ir',
  'Un descanso', 'Una alegría pequeña', 'Un orden nuevo', 'Un vínculo', 'Un logro', 'Un agradecimiento'];

const B = book('12 uvas, 12 deseos · Luminanima', grapes, 7300);
const { page, head } = B;

page('dark', `
  <div class="center" style="margin-top:30mm">${grapes(210, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Regalo de Luminanima · Nochevieja 2026</div>
    <h1 style="font-size:46pt">12 uvas, <em style="font-style:italic">12 deseos</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">Un pequeño ritual para empezar 2027</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Las tradiciones de fin de año explicadas con calma,<br>tu hoja de 12 deseos y una mirada al año 11</p>
  </div>`, 7301);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Una tradición que cabe en un minuto</h2>
  <p>Cuando suenan las campanadas de medianoche, millones de personas en España, México, Colombia, Perú, Venezuela y medio mundo hispano comen una uva con cada una. Doce uvas, doce campanadas, doce meses.</p>
  <p>La costumbre se hizo popular en España a principios del siglo XX y viajó por toda Latinoamérica, donde cada familia le ha ido sumando sus propios gestos: la maleta para viajar, las lentejas para la abundancia, la ropa de color… No hace falta creer en nada para disfrutarla: es una forma bonita de pararse un momento, mirar el año que empieza y decir en voz baja lo que deseas.</p>
  <p>En esta pequeña guía encontrarás:</p>
  ${dots(['Cómo preparar tus <strong>12 deseos</strong> para que no se te olviden a mitad de campanadas.', 'Tu <strong>hoja de deseos</strong>, una por mes, para escribirla antes de la cena.', 'Otras <strong>tradiciones de Nochevieja</strong> y qué simboliza cada una.', 'Qué significa que 2027 sea un <strong>año universal 11</strong> en numerología.', 'Un <strong>ritual de cierre</strong> sencillo para despedir 2026.'])}
  <div class="box" style="margin-top:6mm"><strong>Todo esto es simbólico.</strong> Las tradiciones no cambian el futuro por sí solas: te ayudan a tener claro lo que quieres y a empezar el año con intención. Lo demás lo haces tú, día a día.</div>`);

page('light', `
  ${head('El ritual', 'Cómo hacer tus 12 deseos', 'Lo difícil no es comerse las uvas: es acordarse de los deseos. Por eso conviene prepararlos antes.')}
  ${steps([
    ['Escribe tus deseos esa tarde. ', 'Usa la hoja de la página siguiente: un deseo para cada mes, en pocas palabras.'],
    ['Resume cada uno en una palabra. ', '«Viaje», «calma», «trabajo», «salud»… Una palabra se recuerda mejor que una frase cuando las campanadas van rápido.'],
    ['Prepara las uvas. ', 'Mejor sin pepitas, lavadas y secas. En un vasito o en una brocheta, para no buscarlas a tientas.'],
    ['Con cada campanada, una uva y una palabra. ', 'Piensa en tu palabra mientras masticas. Si te quedas atrás, no pasa nada: el deseo cuenta igual.'],
    ['Después del brindis, guarda tu hoja. ', 'Dóblala y guárdala en tu agenda o en un cajón. Léela el 31 de diciembre de 2027 y marca lo que se cumplió.'],
  ])}
  <div class="box" style="margin-top:6mm"><strong>Con niños pequeños:</strong> corta las uvas en cuartos a lo largo y que coman sentados. Las uvas enteras pueden atragantar a menores de 5 años. Nadie tiene que comerse las doce a la velocidad de las campanadas.</div>`);

page('light', `
  ${head('Tu hoja', 'Mis 12 deseos para 2027', 'Un deseo para cada mes. Escríbelo en positivo, como si ya estuviera en camino. Debajo, la palabra que dirás por dentro.')}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:2.6mm 7mm;margin-top:2mm">
  ${MONTHS.map((m, i) => `<div style="border:.3mm solid #e2d3ad;border-radius:2.5mm;padding:2.4mm 3.4mm;break-inside:avoid">
      <div style="display:flex;align-items:baseline;gap:2mm"><span style="font-family:Literata;font-size:14pt;color:#9a7a35">${i + 1}</span><span style="font-family:Literata;font-size:12pt">${m}</span><span class="muted" style="margin-left:auto;font-size:7.6pt">${HINTS[i]}</span></div>
      ${lines(1)}<div class="muted" style="font-size:7.6pt;margin-top:1mm">Mi palabra: ______________</div></div>`).join('')}
  </div>`);

page('light', `
  ${head('Más tradiciones', 'Otros gestos de Nochevieja', 'Costumbres populares de España y Latinoamérica. Elige solo las que te hagan ilusión: no hace falta hacerlas todas.')}
  <table class="tbl" style="width:100%;border-collapse:collapse;font-size:9.8pt;margin-top:2mm">
  ${[
    ['Ropa interior de color', 'Amarilla para la alegría y la abundancia, roja para el amor. Muy extendida en México, Colombia y España.'],
    ['La maleta', 'Dar una vuelta a la manzana con una maleta, para pedir viajes en el año nuevo. Muy típica en Colombia y México.'],
    ['Lentejas', 'Un puñado de lentejas crudas en el bolsillo o un plato a medianoche, símbolo de prosperidad.'],
    ['Barrer hacia fuera', 'Barrer la casa de dentro hacia la puerta antes de medianoche, para sacar simbólicamente lo viejo.'],
    ['Pie derecho', 'Empezar el año con el pie derecho: el primer paso después de las campanadas.'],
    ['Dinero en el zapato', 'Un billete o una moneda dentro del zapato durante la cena, por la abundancia.'],
    ['Abrir puertas y ventanas', 'Un minuto antes de la medianoche, para que entre aire nuevo.'],
    ['Canela el día 1', 'El primer día del mes, soplar un poco de canela desde la puerta hacia dentro. Gesto popular de bienvenida a lo bueno.'],
  ].map(([a, b]) => `<tr><td style="padding:2.6mm 3mm 2.6mm 0;border-bottom:.2mm solid #e8dfc8;font-family:Literata;font-size:11pt;width:43mm;vertical-align:top">${esc(a)}</td><td style="padding:2.6mm 0;border-bottom:.2mm solid #e8dfc8;vertical-align:top">${esc(b)}</td></tr>`).join('')}
  </table>
  <p class="muted" style="font-size:8.8pt;margin-top:4mm">Son tradiciones populares, no reglas. Su fuerza está en la intención y en compartirlas con la gente que quieres.</p>`);

page('light', `
  ${head('Antes de las uvas', 'Ritual de cierre de 2026', 'Para soltar el año que termina antes de pedir el nuevo. Diez minutos, a solas o en familia.')}
  ${steps([
    ['Tres cosas que agradezco de 2026. ', 'Escríbelas aquí abajo. Pueden ser grandes o muy pequeñas.'],
    ['Una cosa que suelto. ', 'Un hábito, un miedo, una espera. Escríbela en un papel aparte.'],
    ['Rompe el papel. ', 'Rómpelo en trozos pequeños y tíralo a la basura o al reciclaje. No hace falta quemarlo.'],
    ['Un vaso de agua. ', 'Bébelo despacio, como un gesto de empezar limpia o limpio.'],
  ])}
  <div style="margin-top:4mm"><div class="kicker" style="margin-bottom:1mm">Agradezco de 2026</div>${lines(4)}</div>
  <div class="box" style="margin-top:5mm"><strong>Si usas velas:</strong> nunca las dejes encendidas sin vigilancia, lejos de cortinas, adornos y niños. Si quieres quemar el papel, hazlo solo en un recipiente metálico, al aire libre o junto a un fregadero, y con agua cerca.</div>`);

page('light', `
  ${head('Numerología', '2027, un año universal 11', 'Una lectura simbólica para inspirarte, no una predicción.')}
  <p>En numerología se suman los dígitos del año: 2 + 0 + 2 + 7 = <strong>11</strong>. El 11 es uno de los llamados <em>números maestros</em> y se suele asociar a la intuición, la inspiración y la sensibilidad. Algunas personas lo llaman «el año de la Luna».</p>
  <p>Si 2026 fue un año 10, de cerrar ciclos y volver a empezar, 2027 invita a escuchar más lo que sientes, a cuidar los vínculos y a dar forma a una idea que te ilusiona.</p>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-top:4mm">
    <div class="box"><strong>Para tus deseos, el 11 sugiere:</strong>${dots(['Algo creativo que quieres empezar.', 'Una relación que quieres cuidar.', 'Un espacio de calma en tu semana.'])}</div>
    <div class="box"><strong>¿Y tu año personal?</strong><p style="margin:1.5mm 0 0">Además del año universal, cada persona tiene su propio número para 2027, que se calcula con su fecha de nacimiento. Te enseñamos a calcularlo, mes a mes, en <strong>Numerología 2027</strong>.</p></div>
  </div>`);

page('light', `
  <div class="kicker">Para seguir</div>
  <h2>Empieza 2027 con más luz</h2>
  <p>Si te ha gustado este regalo, en la tienda de Luminanima tienes guías completas en PDF para todo el año. Se descargan al momento y se pueden imprimir.</p>
  ${[
    ['Guía Año Nuevo 2027', '5,90 €', 'Rituales completos de fin y principio de año, paso a paso.', 'guia-ano-nuevo-2027'],
    ['Ritual del día 1 de 2027', '6,90 €', 'Un ritual guiado para el primer día del año, con hojas para escribir.', 'ritual-dia-1-2027'],
    ['Kit Visión 2027', '8,90 €', 'Tu tablero de sueños para imprimir y completar.', 'kit-vision-2027-tablero-de-suenos'],
    ['Numerología 2027', '9,90 €', 'Tu año personal, mes a mes, y el número de tu nombre.', 'numerologia-2027'],
    ['Horóscopo 2027', '12,90 €', 'Los 12 signos, mes a mes, con amor, trabajo y bienestar.', 'horoscopo-2027'],
    ['Pack Año Nuevo', '14,90 €', 'Las guías de Año Nuevo y de rituales lunares juntas, con descuento.', 'pack-ano-nuevo-rituales-lunares'],
  ].map(([t, p, d, s]) => `<a href="https://${SHOP}${s}/" style="text-decoration:none;color:inherit;display:flex;gap:4mm;align-items:baseline;padding:3mm 0;border-bottom:.2mm solid #e8dfc8">
      <span style="font-family:Literata;font-size:12.5pt;flex:0 0 58mm">${esc(t)}</span><span style="font-size:9.6pt;flex:1">${esc(d)}</span><span style="font-family:Literata;color:#9a7a35;font-size:12pt">${p}</span></a>`).join('')}
  <div class="box" style="margin-top:6mm"><strong>¿Lo quieres todo?</strong> La <a href="https://${SHOP}biblioteca-luminanima-todas-las-guias/">Biblioteca Luminanima</a> reúne las 33 guías, más de 1.050 páginas, por 79,90 €.</div>`);

B.closing('Feliz <em>2027</em>', 'Que tus doce deseos encuentren su camino. Rituales lunares, tarot y meditación gratis en');
L.toPdf(L.doc('12 uvas, 12 deseos', B.P), path.join(__dirname, 'out', '12-uvas-12-deseos.pdf')).then(() => console.log('uvas pages', B.count()));
