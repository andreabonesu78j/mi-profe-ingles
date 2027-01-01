// Producto de pago: «Numerología 2027» → out/numerologia-2027.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps } = require('./bookkit');
const { NUM, YEAR, PAIRS } = require('./numerologia-data');

// Icon: a circle with nine points joined by a nine-pointed star; outline only when big.
function nine(size = 60, halo = false) {
  const big = size >= 400;
  const pts = Array.from({ length: 9 }, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 9;
    return [50 + 40 * Math.cos(a), 50 + 40 * Math.sin(a)];
  });
  const star = Array.from({ length: 9 }, (_, i) => pts[(i * 4) % 9]).map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ');
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><radialGradient id="nh" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#nh)"/>' : ''}
  <circle cx="50" cy="50" r="40" fill="none" stroke="#d6af5b" stroke-width="${big ? 1.2 : 2}"/>
  <polygon points="${star}" fill="none" stroke="#e2c47c" stroke-width="${big ? 1 : 1.5}" opacity=".85"/>
  ${pts.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${big ? 2 : 3.6}" fill="${big ? 'none' : '#f3e2b0'}" stroke="#d6af5b" stroke-width="${big ? 1.2 : 0}"/>`).join('')}
  ${big ? '' : '<circle cx="50" cy="50" r="5" fill="#d6af5b"/>'}</svg>`;
}

const red = (n) => { while (n > 9) n = String(n).split('').reduce((a, d) => a + +d, 0); return n; };
const MES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const big = (n) => `<div style="flex:0 0 26mm;height:26mm;border-radius:50%;background:radial-gradient(circle at 35% 30%,#4a3a73,#2b2140);color:#f3e2b0;font-family:Literata;font-size:${n > 9 ? 30 : 38}pt;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 1.2mm #f3e2b0,0 0 0 1.6mm #d6af5b">${n}</div>`;
const chips = (list) => `<div style="display:flex;gap:2.5mm;flex-wrap:wrap;margin:2mm 0 3mm">${list.map((t) => `<span style="border:.3mm solid #e4d6ad;border-radius:99px;padding:1.1mm 3.4mm;font-size:9pt">${esc(t)}</span>`).join('')}</div>`;
const boxes = (n, w = 9) => `<span style="display:inline-flex;gap:1.4mm;vertical-align:middle">${`<span style="display:inline-block;width:${w}mm;height:${w + 1}mm;border:.3mm solid #d6af5b;border-radius:1.2mm;background:#fff"></span>`.repeat(n)}</span>`;

const B = book('Numerología 2027 · Luminanima', nine, 3300);
const { page, head, divider } = B;

/* ---------- Apertura ---------- */
page('dark', `
  <div class="center" style="margin-top:28mm">${nine(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Guía imprimible · Luminanima</div>
    <h1 style="font-size:44pt">Numerología <em style="font-style:italic">2027</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">Tu número de vida y tu año personal</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Cómo calcular tus números, el significado del 1 al 9 y de los números maestros,<br>tu año personal 2027 mes a mes y páginas para escribir</p>
  </div>`, 3301);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Los números que te acompañan</h2>
  <p>Desde Pitágoras, muchas tradiciones han visto en los números algo más que cantidades: un lenguaje de símbolos. La numerología toma tu fecha de nacimiento y tu nombre y los convierte en unos pocos números, cada uno con su carácter.</p>
  <p>En Luminanima la usamos como una <b>herramienta de reflexión</b>, no para predecir el futuro ni para tomar decisiones importantes de salud, dinero o trabajo. Tus números no te limitan: te dan preguntas para conocerte mejor y una forma bonita de ordenar el año.</p>
  <div class="orn">${nine(16)}</div>
  <h3>Qué encontrarás</h3>
  ${dots(['<b>Cómo calcular</b> tu número de vida, paso a paso y con ejemplos.', '<b>Parte 1 · Los números:</b> del 1 al 9 y los números maestros 11, 22 y 33, con su luz, su sombra, el amor, el trabajo, una afirmación y una pregunta.', '<b>Parte 2 · Tu año personal 2027:</b> el tema de tu año, qué sembrar y qué soltar, un ritual y tus meses personales.', '<b>Parte 3 · Más números:</b> tu nombre, tu alma, la numerología en pareja y fichas para tu gente.'])}
  <div class="box gold" style="margin-top:5mm"><b>Consejo:</b> ten a mano un lápiz. Hay fichas para calcular tus números y los de las personas que quieres.</div>`);

B.toc([
  ['Cómo calcular tu número de vida', 'pág. 4'], ['Mis números', 'pág. 5'],
  ['Parte 1 · Los números', ''], ...NUM.filter((x) => x[0] < 10).map(([n, name]) => [`El ${n} · ${name}`, `pág. ${6 + n}`]), ['Los números maestros 11, 22 y 33', 'págs. 16-18'],
  ['Parte 2 · Tu año personal 2027', ''], ['2027, un año maestro 11', 'pág. 20'], ['Años personales 1 a 9', 'pág. 21'], ['Tus meses personales', 'pág. 30'],
  ['Parte 3 · Más números', ''], ['Tu nombre y tu alma', 'pág. 34'], ['Números en pareja', 'pág. 36'],
]);

page('light', `
  ${head('Paso a paso', 'Cómo calcular tu número de vida', 'Es el número más importante: habla de tu camino y de lo que vienes a aprender.')}
  ${steps([['Escribe tu fecha de nacimiento completa. ', 'Por ejemplo, el 14 de julio de 1990: 14 / 07 / 1990.'], ['Suma todas las cifras una a una. ', '1 + 4 + 0 + 7 + 1 + 9 + 9 + 0 = 31.'], ['Reduce hasta una sola cifra. ', '3 + 1 = 4. Su número de vida es el 4.'], ['Ojo con los números maestros. ', 'Si en algún paso te sale 11, 22 o 33, detente: es un número maestro y se lee tal cual.']])}
  <div class="box"><b>Ejemplo con número maestro:</b> 28 de febrero de 1979 → 2 + 8 + 0 + 2 + 1 + 9 + 7 + 9 = 38 → 3 + 8 = <b>11</b>. Se detiene aquí: número de vida 11.<br>
  <b>Otro:</b> 2 de enero de 1981 → 0 + 2 + 0 + 1 + 1 + 9 + 8 + 1 = <b>22</b>. Número de vida 22.<br>
  <b>Y uno sin maestro:</b> 29 de noviembre de 1985 → 2 + 9 + 1 + 1 + 1 + 9 + 8 + 5 = 36 → 9.</div>
  <h3>Los números maestros</h3>
  <p>El 11, el 22 y el 33 tienen una vibración especial: son el 2, el 4 y el 6 con una intensidad mayor. Si tienes uno, lee su página y también la del número reducido (2, 4 o 6), porque vivirás las dos energías.</p>
  <div class="box gold"><b>Truco:</b> hay distintas escuelas para hacer la suma. Aquí sumamos todas las cifras sueltas, que es lo más sencillo. Si otra fuente te da un número distinto, quédate con el que más te diga.</div>`);

page('light', `
  ${head('Ficha', 'Mis números', 'Rellénala con calma. La volverás a usar en toda la guía.')}
  <table style="font-size:10.5pt;margin-top:3mm">
    <tr><td style="padding:3.2mm 0;width:62mm"><b>Fecha de nacimiento</b></td><td>${boxes(2)} / ${boxes(2)} / ${boxes(4)}</td></tr>
    <tr><td style="padding:3.2mm 0"><b>Suma de las cifras</b></td><td>${boxes(2)} → ${boxes(1)}</td></tr>
    <tr><td style="padding:3.2mm 0"><b>Mi número de vida</b></td><td>${boxes(2, 12)}</td></tr>
    <tr><td style="padding:3.2mm 0"><b>Mi año personal 2027</b> (pág. 20)</td><td>${boxes(1, 12)}</td></tr>
    <tr><td style="padding:3.2mm 0"><b>Mi número del nombre</b> (pág. 34)</td><td>${boxes(2, 12)}</td></tr>
    <tr><td style="padding:3.2mm 0"><b>Mi número del alma</b> (pág. 34)</td><td>${boxes(2, 12)}</td></tr>
  </table>
  <h3>Lo primero que siento al leer mi número de vida</h3>${lines(4, 'tight')}
  <h3>En qué me reconozco y en qué no</h3>${lines(6, 'tight')}`);

/* ---------- 1. Los números ---------- */
divider('Parte 1', 'Los números', 'Del 1 al 9 y los tres números maestros.');
NUM.forEach(([n, name, kw, ess, luz, sombra, amor, trabajo, af, preg]) => {
  page('light', `
    <div style="display:flex;gap:7mm;align-items:center;margin-bottom:3mm">${big(n)}<div><div class="kicker" style="margin:0">Número ${n}${n > 9 ? ' · Maestro' : ''}</div><h2 style="margin:0">${esc(name)}</h2><p class="muted" style="margin:1mm 0 0;font-size:10pt">${esc(kw)}</p></div></div>
    <p style="font-size:10.8pt;line-height:1.6">${esc(ess)}</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:5mm">
      <div class="box" style="margin:0"><div class="kicker" style="margin:0 0 1.5mm">Su luz</div>${dots(luz.map(esc))}</div>
      <div class="box" style="margin:0"><div class="kicker" style="margin:0 0 1.5mm">Su sombra</div>${dots(sombra.map(esc))}</div>
    </div>
    <p style="margin:4mm 0 1.5mm"><b>En el amor.</b> ${esc(amor)}</p>
    <p style="margin:0 0 3mm"><b>En el trabajo.</b> ${esc(trabajo)}</p>
    <div class="box gold" style="font-family:Literata;font-style:italic;font-size:12pt;text-align:center">«${esc(af)}»</div>
    <p style="margin:3mm 0 1mm"><b>Para tu diario:</b> ${esc(preg)}</p>${lines(7, 'tight')}`);
});

/* ---------- 2. Año personal ---------- */
divider('Parte 2', 'Tu año personal 2027', 'El tema de tu año, mes a mes.');
const yr = [[14, 7], [29, 11], [3, 2]].map(([d, m]) => [d, m, red(red(d) + red(m) + 11)]);
page('light', `
  ${head('El año universal', '2027, un año maestro 11', '2 + 0 + 2 + 7 = 11. Un año para la intuición, la inspiración y las ideas nuevas.')}
  <p>Cada año tiene un número para todo el mundo, el <b>año universal</b>. El de 2027 es el <b>11</b>, un número maestro: un año sensible, creativo y con mucha intuición en el ambiente. Es buen momento para escuchar las corazonadas, cuidar los nervios y buscar proyectos con sentido.</p>
  <h3>Cómo calcular tu año personal 2027</h3>
  ${steps([['Suma tu día y tu mes de nacimiento ', '(reducidos a una cifra) y el 11 del año 2027.'], ['Reduce el resultado ', 'hasta una sola cifra, del 1 al 9.']])}
  <table style="margin-top:3mm"><tr style="background:#f6ecd5"><th style="padding:2mm">Nacimiento</th><th>Día</th><th>Mes</th><th>Año 2027</th><th>Suma</th><th>Año personal</th></tr>
    ${yr.map(([d, m, r]) => `<tr><td style="padding:2mm;border-bottom:.2mm solid #e8dfc8">${d} de ${MES[m - 1].toLowerCase()}</td><td style="text-align:center;border-bottom:.2mm solid #e8dfc8">${red(d)}</td><td style="text-align:center;border-bottom:.2mm solid #e8dfc8">${red(m)}</td><td style="text-align:center;border-bottom:.2mm solid #e8dfc8">11</td><td style="text-align:center;border-bottom:.2mm solid #e8dfc8">${red(d) + red(m) + 11}</td><td style="text-align:center;border-bottom:.2mm solid #e8dfc8"><b>${r}</b></td></tr>`).join('')}
  </table>
  <p style="margin-top:4mm"><b>Mi año personal 2027:</b> ${boxes(1)} + ${boxes(1)} + 11 = ${boxes(2)} → ${boxes(1, 12)}</p>
  <h3>El ciclo de nueve años</h3>
  <div style="display:grid;grid-template-columns:repeat(9,1fr);gap:1.6mm;text-align:center;font-size:8.2pt">${YEAR.map(([n, t]) => `<div style="border:.3mm solid #e4d6ad;border-radius:2mm;padding:2mm 1mm;background:#fff"><div style="font-family:Literata;font-size:16pt;color:#8a6a2a">${n}</div>${esc(t.replace('Año ', '').replace('de ', '').replace('del ', ''))}</div>`).join('')}</div>
  <p class="muted" style="font-size:9pt;margin-top:3mm">Tu año personal cambia cada 1 de enero, siguiendo este ciclo. El año que viene sumarás uno más.</p>`);

YEAR.forEach(([n, title, tema, sembrar, soltar, consejo, ritual]) => {
  page('light', `
    <div style="display:flex;gap:7mm;align-items:center;margin-bottom:3mm">${big(n)}<div><div class="kicker" style="margin:0">Año personal ${n} · 2027</div><h2 style="margin:0">${esc(title)}</h2></div></div>
    <p style="font-size:10.8pt;line-height:1.6">${esc(tema)}</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:5mm">
      <div class="box" style="margin:0"><div class="kicker" style="margin:0 0 1.5mm">Qué sembrar</div>${dots(sembrar.map(esc))}</div>
      <div class="box" style="margin:0"><div class="kicker" style="margin:0 0 1.5mm">Qué soltar</div>${dots(soltar.map(esc))}</div>
    </div>
    <p style="margin:4mm 0 2mm"><b>El consejo del año.</b> ${esc(consejo)}</p>
    <div class="box gold"><b>Ritual del año:</b> ${esc(ritual)}</div>
    <p style="margin:2mm 0 1mm"><b>Con el 11 del año universal:</b> escucha tu intuición en cada decisión de este año ${n}.</p>
    <h3>Mi intención para mi año ${n}</h3>${lines(8, 'tight')}`);
});

const MESN = ['Empezar', 'Colaborar', 'Expresar', 'Ordenar', 'Cambiar', 'Cuidar', 'Reflexionar', 'Conseguir', 'Cerrar'];
page('light', `
  ${head('Tabla', 'Tus meses personales', 'Busca la fila de tu año personal: cada casilla es el número de ese mes para ti.')}
  <table style="font-size:9pt;text-align:center;margin-top:2mm">
    <tr style="background:#f6ecd5"><th style="padding:1.8mm">Año</th>${MES.map((m) => `<th style="padding:1.8mm 0">${m.slice(0, 3)}</th>`).join('')}</tr>
    ${YEAR.map(([y]) => `<tr><td style="padding:2.1mm;border-bottom:.2mm solid #e8dfc8"><b>${y}</b></td>${MES.map((_, i) => `<td style="border-bottom:.2mm solid #e8dfc8">${red(y + i + 1)}</td>`).join('')}</tr>`).join('')}
  </table>
  <p class="muted" style="font-size:9pt;margin-top:2mm">Se calcula sumando tu año personal y el número del mes (enero 1, febrero 2… octubre 10 = 1, noviembre 11 = 2, diciembre 12 = 3).</p>
  <h3>Qué pide cada mes personal</h3>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:2.5mm;font-size:9.2pt">${MESN.map((t, i) => `<div style="border:.3mm solid #e4d6ad;border-radius:2mm;padding:2.2mm 3mm;background:#fff"><b style="font-family:Literata;font-size:13pt;color:#8a6a2a">${i + 1}</b> · ${t}</div>`).join('')}</div>
  <div class="box gold" style="margin-top:4mm"><b>Para usarla:</b> al empezar cada mes, mira su número y elige una sola acción que vaya con él. Anótala en la página siguiente.</div>`);

for (const half of [[0, 6], [6, 12]]) {
  page('light', `
    ${head('Mi año mes a mes', half[0] === 0 ? 'De enero a junio' : 'De julio a diciembre', 'Anota tu número de cada mes, tu intención y lo que pasó.')}
    ${MES.slice(...half).map((m) => `<div style="border-bottom:.2mm solid #e8dfc8;padding:2.6mm 0 2mm;display:flex;gap:4mm;align-items:flex-start">
      <div style="flex:0 0 32mm"><div style="font-family:Literata;font-size:13pt">${m}</div><div style="font-size:8.6pt" class="muted">Mes personal ${boxes(1, 6)}</div></div>
      <div style="flex:1">${lines(3, 'tight')}</div></div>`).join('')}`);
}

/* ---------- 3. Más números ---------- */
divider('Parte 3', 'Más números', 'Tu nombre, tu alma y tu gente.');
const TAB = [[1, 'A J S'], [2, 'B K T'], [3, 'C L U'], [4, 'D M Ñ V'], [5, 'E N W'], [6, 'F O X'], [7, 'G P Y'], [8, 'H Q Z'], [9, 'I R']];
page('light', `
  ${head('Tu nombre', 'El número del nombre y del alma', 'Cada letra tiene un número. Usa tu nombre completo, tal como lo usas en tu vida.')}
  <div style="display:grid;grid-template-columns:repeat(9,1fr);gap:1.6mm;text-align:center;margin:2mm 0 4mm">${TAB.map(([n, l]) => `<div style="border:.3mm solid #e4d6ad;border-radius:2mm;background:#fff;padding:2mm 1mm"><div style="font-family:Literata;font-size:16pt;color:#8a6a2a">${n}</div><div style="font-size:9pt;letter-spacing:.06em">${l}</div></div>`).join('')}</div>
  ${dots(['<b>Número del nombre</b> (o de expresión): suma todas las letras. Habla de tus talentos y de cómo te muestras.', '<b>Número del alma</b>: suma solo las vocales (A, E, I, O, U). Habla de lo que deseas en lo más profundo.', 'Las tildes no cambian el valor de la letra. La Ñ vale 4 en esta guía; algunas escuelas la cuentan como N (5).'])}
  <div class="box"><b>Ejemplo · LUNA GARCÍA</b><br>Letras: L3 U3 N5 A1 · G7 A1 R9 C3 I9 A1 = 42 → <b>6</b> (nombre).<br>Vocales: U3 A1 · A1 I9 A1 = 15 → <b>6</b> (alma).</div>
  <p>Lee la página de cada número en la Parte 1 pensando en esta pregunta: ¿cómo me muestro y qué deseo de verdad?</p>
  <h3>Lo que me dicen mis números del nombre y del alma</h3>${lines(5, 'tight')}`);

page('light', `
  ${head('Ficha', 'Calcula tu nombre', 'Una letra por casilla. Debajo, su número.')}
  ${[0, 1, 2].map((r) => `<div style="margin:4mm 0"><div class="muted" style="font-size:8.6pt;margin-bottom:1.5mm">${['Nombre', 'Primer apellido', 'Segundo apellido'][r]}</div>
    <div style="display:grid;grid-template-columns:repeat(14,1fr);gap:1.2mm">${'<div style="border:.3mm solid #d6af5b;border-radius:1mm;height:10mm;background:#fff"></div>'.repeat(14)}${'<div style="border-bottom:.3mm solid #e8dfc8;height:7mm"></div>'.repeat(14)}</div></div>`).join('')}
  <table style="font-size:10.5pt;margin-top:4mm">
    <tr><td style="padding:3mm 0;width:70mm"><b>Suma de todas las letras</b></td><td>${boxes(3)} → ${boxes(2)} → ${boxes(1, 12)}</td></tr>
    <tr><td style="padding:3mm 0"><b>Suma de las vocales</b></td><td>${boxes(3)} → ${boxes(2)} → ${boxes(1, 12)}</td></tr>
  </table>
  <p class="muted" style="font-size:9pt">Recuerda: si te sale 11, 22 o 33, es un número maestro.</p>
  <h3>Cómo me muestro y qué deseo de verdad</h3>${lines(8, 'tight')}`);

page('light', `
  ${head('Relaciones', 'Números en pareja', 'Una forma de entender vuestra manera de querer, no una regla.')}
  <p>Reduce los números de vida de las dos personas a una cifra (11 → 2, 22 → 4, 33 → 6). Los números del mismo grupo suelen entenderse con facilidad; los de grupos distintos se complementan y aprenden más el uno del otro.</p>
  ${PAIRS.map(([t, n, d]) => `<div class="box" style="margin:2.5mm 0"><b>${t} · ${n}.</b> ${d}</div>`).join('')}
  <div class="box gold">Ninguna combinación está destinada al fracaso ni garantiza el éxito. Lo que hace que una relación funcione es el respeto, la comunicación y el cuidado. Si una relación te hace daño, ningún número lo justifica: busca apoyo.</div>
  <h3>Nuestros números</h3>
  <table style="font-size:10pt"><tr><td style="padding:2.6mm 0;width:60mm">Mi número de vida</td><td>${boxes(2)}</td><td style="width:50mm">Su número de vida</td><td>${boxes(2)}</td></tr></table>
  <h3>Lo que aprendemos juntos</h3>${lines(5, 'tight')}`);

page('light', `
  ${head('Ficha', 'Los números de mi gente', 'Familia, pareja, amistades. Una fila por persona.')}
  <table style="font-size:9pt;margin-top:2mm">
    <tr style="background:#f6ecd5"><th style="padding:1.8mm;width:38mm">Nombre</th><th style="padding:1.8mm;width:30mm">Nacimiento</th><th style="padding:1.8mm;width:18mm">Vida</th><th style="padding:1.8mm;width:22mm">Año 2027</th><th style="padding:1.8mm">Lo que nos une</th></tr>
    ${('<tr style="height:15mm">' + '<td style="border-bottom:.2mm solid #e8dfc8;border-left:.2mm solid #f0e8d4"></td>'.repeat(5) + '</tr>').repeat(13)}
  </table>`);

page('light', `
  ${head('Para terminar', 'Mis intenciones para 2027', 'Con tu número de vida, tu año personal y el 11 del año universal.')}
  <h3>Lo que quiero cultivar de mi número de vida</h3>${lines(4, 'tight')}
  <h3>Lo que siembro en mi año personal</h3>${lines(4, 'tight')}
  <h3>Una corazonada que quiero escuchar este año 11</h3>${lines(4, 'tight')}
  <h3>Mi palabra para 2027</h3>${lines(2, 'tight')}
  <div class="box gold" style="font-family:Literata;font-style:italic;text-align:center;font-size:12pt">«Los números me dan preguntas; las respuestas son mías.»</div>`);

B.closing('Cuenta contigo.<br><em>Siempre suma.</em>', 'Para tu horóscopo, tu carta natal y más guías, visita');
L.toPdf(L.doc('Numerología 2027', B.P), path.join(__dirname, 'out', 'numerologia-2027.pdf')).then(() => console.log('num pages', B.count()));
