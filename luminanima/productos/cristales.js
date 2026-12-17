// Producto de pago: «Guía de Cristales y Velas» → out/guia-cristales-velas.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps, checks } = require('./bookkit');

// Icon: a candle beside a crystal point; outline only when big.
function candle(size = 60, halo = false) {
  const big = size >= 400;
  const f = (c) => (big ? 'fill="none" stroke="#d6af5b" stroke-width="1.5"' : `fill="${c}"`);
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#b9a3e3"/></linearGradient>
  <linearGradient id="cf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset="1" stop-color="#e2a84a"/></linearGradient>
  <radialGradient id="ch" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#ch)"/>' : ''}
  <path d="M34 10c6 8 8 13 0 20-8-7-6-12 0-20z" ${f('url(#cf)')}/>
  <rect x="25" y="34" width="18" height="52" rx="2" ${f('#fffaf0')}/>
  <path d="M68 24l14 22-4 40H58l-4-40z" ${f('url(#cg)')}/>
  <path d="M68 24v62M54 46h28" fill="none" stroke="#d6af5b" stroke-width="${big ? 1.2 : 1.4}" opacity=".7"/>
  <path d="M16 88h72" stroke="#d6af5b" stroke-width="${big ? 1.5 : 2}" stroke-linecap="round"/></svg>`;
}

const B = book('Cristales y Velas · Luminanima', candle, 2900);
const { page, head, divider } = B;

page('dark', `
  <div class="center" style="margin-top:28mm">${candle(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Guía imprimible · Luminanima</div>
    <h1 style="font-size:42pt">Cristales <em style="font-style:italic">y Velas</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">Colores, piedras y pequeños rituales de intención</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">El significado tradicional de 12 colores y 16 cristales,<br>ocho rituales sencillos y páginas para tu registro</p>
  </div>`, 2901);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Una llama y una piedra</h2>
  <p>Encender una vela con una intención y sostener una piedra en la mano son gestos muy antiguos. Nos ayudan a parar, a concentrarnos y a darle forma a lo que deseamos. Esta guía recoge lo que distintas tradiciones han dicho sobre los colores de las velas y los cristales, y te propone rituales sencillos para usarlos.</p>
  <p>Léela como lo que es: <b>simbolismo y tradición</b>. Los cristales y las velas no curan enfermedades ni sustituyen ningún tratamiento médico o psicológico. Su fuerza está en lo que te ayudan a recordar y en la atención que pones.</p>
  <div class="orn">${candle(16)}</div>
  <h3>Qué encontrarás</h3>
  ${dots(['<b>Parte 1 · Velas:</b> seguridad, colores, días de la semana y cómo preparar tu vela.', '<b>Parte 2 · Cristales:</b> 16 piedras con su significado tradicional, cuidados y cómo elegirlas.', '<b>Parte 3 · Ocho rituales</b> que combinan velas y cristales.', '<b>Parte 4 · Registro:</b> diario de velas y tu colección de piedras.'])}
  <div class="box gold" style="margin-top:5mm"><b>Antes de empezar:</b> lee la página de seguridad con el fuego. Nunca dejes una vela encendida sin vigilancia ni al alcance de niños o mascotas.</div>`);

const COLORS = [
  ['Blanca', '#f7f3ea', 'Comienzos, claridad, paz. La vela comodín: puede sustituir a cualquier otra.'],
  ['Amarilla', '#f2d264', 'Alegría, estudio, comunicación, confianza en una misma o uno mismo.'],
  ['Dorada', '#d6af5b', 'Éxito, celebración, gratitud por lo conseguido.'],
  ['Naranja', '#ee9b4a', 'Creatividad, entusiasmo, cambios y energía para empezar.'],
  ['Roja', '#c8473f', 'Pasión, valor, fuerza de voluntad, vitalidad.'],
  ['Rosa', '#f0a7bf', 'Amor propio, ternura, amistad, reconciliación.'],
  ['Verde', '#62a36b', 'Crecimiento, naturaleza, prosperidad, esperanza.'],
  ['Azul claro', '#8cc3e6', 'Calma, descanso, expresarse con serenidad.'],
  ['Azul oscuro', '#2f4f8f', 'Intuición, sueños, concentración profunda.'],
  ['Morada', '#7b5ea7', 'Espiritualidad, meditación, sabiduría interior.'],
  ['Marrón', '#8a6a4a', 'Hogar, estabilidad, raíces, cosas prácticas.'],
  ['Negra', '#2b2633', 'Cerrar ciclos, poner límites, protección, soltar lo que pesa.'],
];
const DAYS = [['Lunes', 'Luna', 'Blanca, plateada', 'Intuición, hogar, sueños'], ['Martes', 'Marte', 'Roja', 'Valor, acción, deporte'], ['Miércoles', 'Mercurio', 'Amarilla, naranja', 'Estudio, viajes, comunicación'], ['Jueves', 'Júpiter', 'Morada, azul', 'Crecimiento, proyectos, suerte'], ['Viernes', 'Venus', 'Rosa, verde', 'Amor, amistad, belleza'], ['Sábado', 'Saturno', 'Negra, marrón', 'Límites, cierres, orden'], ['Domingo', 'Sol', 'Dorada, amarilla', 'Éxito, alegría, vitalidad']];

const CRYSTALS = [
  ['Cuarzo transparente', '#eef2f6', 'Claridad, amplificar la intención. Considerado la piedra «maestra».', 'Agua: sí, breve'],
  ['Cuarzo rosa', '#f3c6d0', 'Amor propio, ternura, calma del corazón.', 'Agua: sí, breve. Evita sol fuerte'],
  ['Amatista', '#9a77c4', 'Calma, meditación, buen descanso. Tradicionalmente junto a la cama.', 'Evita el sol: se decolora'],
  ['Citrino', '#efc35a', 'Alegría, confianza, prosperidad, creatividad.', 'Evita el sol fuerte'],
  ['Turmalina negra', '#2d2a30', 'Protección, sentirse con los pies en la tierra, límites.', 'Agua: mejor no'],
  ['Obsidiana', '#1f1d24', 'Mirar hacia dentro, soltar, verdad.', 'Bordes cortantes: cuidado'],
  ['Selenita', '#f4f0e6', 'Limpieza energética, paz, luz. Se usa para «limpiar» otras piedras.', 'Agua: nunca, se disuelve'],
  ['Labradorita', '#5f7283', 'Intuición, transformación, magia de los cambios.', 'Agua: breve'],
  ['Piedra de luna', '#e9e6ee', 'Ciclos, feminidad, intuición, nuevos comienzos.', 'Agua: breve'],
  ['Ojo de tigre', '#a8742f', 'Valor, decisión, enfoque.', 'Agua: breve'],
  ['Cornalina', '#cf6a3b', 'Energía, creatividad, motivación.', 'Agua: sí'],
  ['Aventurina verde', '#6fa47a', 'Oportunidades, optimismo, crecimiento.', 'Agua: sí'],
  ['Lapislázuli', '#2e4a9a', 'Verdad, expresión, sabiduría.', 'Agua: mejor no'],
  ['Pirita', '#c2a75a', 'Abundancia, constancia, protección del hogar.', 'Agua: nunca, se oxida'],
  ['Cuarzo ahumado', '#7d6c5e', 'Soltar tensiones, estabilidad en momentos de cambio.', 'Agua: breve'],
  ['Fluorita', '#86b8a5', 'Orden mental, estudio, concentración.', 'Agua: mejor no; frágil'],
];

const RITUALS = [
  ['Vela de intención para la luna nueva', 'Blanca o verde', 'Cuarzo transparente', 'Luna nueva', [
    ['Prepara', 'Limpia tu espacio, ten papel y bolígrafo, y coloca el cuarzo junto a la vela.'],
    ['Escribe', 'Una sola intención en presente: «Me permito empezar…».'],
    ['Enciende', 'Lee la intención en voz alta mientras miras la llama un minuto.'],
    ['Sella', 'Coloca el papel bajo el cuarzo. Deja la vela encendida mientras estés en la habitación y apágala con un apagavelas.'],
  ]],
  ['Gratitud de luna llena', 'Dorada o blanca', 'Piedra de luna o selenita', 'Luna llena', [
    ['Mira', 'Si puedes, observa la luna unos minutos. Sostén la piedra.'],
    ['Agradece', 'Escribe diez cosas que hayan ido bien este mes.'],
    ['Suelta', 'Escribe en otro papel lo que quieres dejar atrás y rómpelo en trocitos.'],
    ['Cierra', 'Apaga la vela dando las gracias. Deja la piedra en la ventana esa noche, si no le daña la luz.'],
  ]],
  ['Calma para dormir', 'Azul claro', 'Amatista', 'Por la noche', [
    ['Ambiente', 'Luz baja, sin pantallas. Enciende la vela en un lugar seguro, lejos de la cama.'],
    ['Respira', 'Con la amatista en la mano, toma aire en 4 y suéltalo en 6, diez veces.'],
    ['Suelta', 'Di en voz baja tres cosas que dejas para mañana.'],
    ['Apaga', 'Apaga la vela <b>antes</b> de acostarte y deja la piedra en la mesilla.'],
  ]],
  ['Amor propio', 'Rosa', 'Cuarzo rosa', 'Viernes', [
    ['Espejo', 'Coloca la vela delante de un espejo, de forma segura.'],
    ['Escribe', 'Cinco cualidades tuyas que valoras, aunque cueste.'],
    ['Dite', 'Mirándote: «Me trato con cariño. Merezco cuidarme».'],
    ['Lleva', 'Guarda el cuarzo rosa en el bolso unos días como recordatorio.'],
  ]],
  ['Protección y límites', 'Negra o blanca', 'Turmalina negra', 'Sábado', [
    ['Piensa', '¿Dónde necesitas un límite? Con alguien, con el trabajo, con el móvil.'],
    ['Escribe', 'El límite en una frase amable y clara: «Desde hoy, no contesto mensajes de trabajo después de las 20 h».'],
    ['Enciende', 'Lee la frase en voz alta con la turmalina en la mano.'],
    ['Actúa', 'Decide cuándo vas a comunicar o aplicar ese límite. El ritual es el empujón; el límite lo pones tú.'],
  ]],
  ['Enfoque para estudiar o trabajar', 'Amarilla', 'Fluorita o citrino', 'Miércoles', [
    ['Ordena', 'Despeja la mesa. Deja solo lo que vas a usar.'],
    ['Define', 'Escribe la tarea concreta y el tiempo: «45 minutos para el capítulo 3».'],
    ['Enciende', 'La vela marca el inicio; la piedra se queda a la vista.'],
    ['Cierra', 'Al terminar el bloque, apaga la vela y date un descanso.'],
  ]],
  ['Abrir caminos', 'Naranja o verde', 'Aventurina verde', 'Jueves', [
    ['Imagina', 'Un camino abierto delante de ti. ¿Qué oportunidad deseas?'],
    ['Escribe', 'Tres acciones pequeñas que puedes hacer esta semana para acercarte.'],
    ['Enciende', 'Lee las acciones en voz alta mirando la llama.'],
    ['Lleva', 'Guarda la aventurina contigo el día que hagas la primera acción.'],
  ]],
  ['Hogar en calma', 'Blanca o marrón', 'Cuarzo ahumado', 'Domingo o sábado', [
    ['Ventila', 'Abre ventanas y ordena una zona de la casa.'],
    ['Recorre', 'Con la vela en un portavelas firme y estable, recorre la casa despacio, sin acercarla a cortinas.'],
    ['Desea', 'En cada habitación, di un deseo para quienes la usan.'],
    ['Coloca', 'Deja el cuarzo ahumado en la entrada o en el salón.'],
  ]],
];

B.toc([
  ['Parte 1 · Velas', ''], ['Seguridad con el fuego', ''], ['12 colores de vela', ''], ['Días de la semana', ''], ['Preparar tu vela', ''],
  ['Parte 2 · Cristales', ''], ['16 cristales', 'Cuatro páginas'], ['Cuidar y limpiar', ''], ['Elegir con conciencia', ''],
  ['Parte 3 · Ocho rituales', ''], ...RITUALS.map((r, i) => [`${i + 1}. ${r[0]}`, r[3]]),
  ['Parte 4 · Registro', ''],
]);

/* ---------- 1. Velas ---------- */
divider('Parte 1', 'Velas', 'La llama como punto de atención.');
page('light', `
  ${head('Lo primero', 'Seguridad con el fuego', 'Un ritual bonito es un ritual seguro.')}
  ${checks([
    'Nunca dejes una vela encendida sin vigilancia, ni te duermas con ella encendida.',
    'Usa siempre un portavelas firme, resistente al calor y estable.',
    'Lejos de cortinas, papeles, plantas secas, estanterías y corrientes de aire.',
    'Fuera del alcance de niños y mascotas.',
    'Recorta la mecha a unos 5 mm antes de encenderla: llama más tranquila, menos humo.',
    'No añadas hierbas secas ni aceites cerca de la mecha: pueden prender de golpe.',
    'Apágala con un apagavelas o tapándola. No soples velas grandes ni uses agua.',
    'Quema los papeles solo en un recipiente metálico o de cerámica, al aire libre o junto a un fregadero, y con agua cerca. Si no es posible, rómpelos o entiérralos.',
    'Si tienes asma o alergias, elige velas sin perfume y ventila.',
  ])}
  <h3>Mi kit seguro</h3>${checks(['Portavelas estable','Apagavelas','Mechero largo o cerillas','Recipiente de cerámica o metal','Vaso de agua cerca','Ventana para ventilar'])}
  <div class="box gold" style="margin-top:4mm"><b>Velas eléctricas:</b> una vela LED es perfectamente válida. Lo que importa es tu intención, no la llama.</div>`);
page('light', `
  ${head('Colores', 'Doce colores de vela', 'Significados tradicionales. Si un color te dice otra cosa, sigue tu intuición.')}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:3.5mm;margin-top:3mm">${COLORS.map(([n, c, t]) => `<div style="display:flex;gap:3.5mm;align-items:flex-start;border:.3mm solid #ece1c4;border-radius:2.5mm;padding:3.4mm"><span style="flex:none;width:9mm;height:27mm;border-radius:1.5mm;background:${c};border:.3mm solid #d9ccaa"></span><div><b style="font-family:Literata;font-size:11.5pt">${n}</b><div style="font-size:9.6pt;margin-top:1.2mm;line-height:1.45">${esc(t)}</div></div></div>`).join('')}</div>`);
page('light', `
  ${head('Calendario', 'Los días de la semana', 'Cada día lleva el nombre de un astro, y la tradición le asocia colores e intenciones.')}
  <table style="width:100%;border-collapse:collapse;font-size:10pt;margin-top:3mm">
    <tr style="background:#f6ecd5"><th style="padding:2.4mm;text-align:left">Día</th><th style="padding:2.4mm;text-align:left">Astro</th><th style="padding:2.4mm;text-align:left">Colores</th><th style="padding:2.4mm;text-align:left">Para</th></tr>
    ${DAYS.map((d) => `<tr>${d.map((x, j) => `<td style="padding:5.2mm 2.4mm;border-bottom:.2mm solid #e8dfc8;${j === 0 ? 'font-family:Literata;color:#8a6a2a;font-size:11pt' : ''}">${x}</td>`).join('')}</tr>`).join('')}
  </table>
  <h3 style="margin-top:7mm">Las fases de la luna</h3>
  ${dots(['<b>Luna nueva:</b> sembrar intenciones, empezar.', '<b>Creciente:</b> actuar, construir, atraer.', '<b>Luna llena:</b> agradecer, celebrar, ver con claridad.', '<b>Menguante:</b> soltar, ordenar, cerrar.'])}
  <p class="muted" style="font-size:9pt">Consulta las fases de cada mes en luminanima.com/espiritualidad-practica/rituales/calendario-lunar.</p>`);
page('light', `
  ${head('Paso a paso', 'Preparar tu vela', 'Cinco pasos tradicionales, todos opcionales.')}
  ${steps([
    ['Elige', 'El color según tu intención, o blanca si dudas. Las velas pequeñas se consumen en una sesión; las grandes, en varias.'],
    ['Limpia', 'Pásale un paño suave o sostenla un momento con los ojos cerrados para «empezar de cero».'],
    ['Graba', 'Con un palillo, escribe en la cera una palabra o tu nombre.'],
    ['Unge', 'Unas gotas de aceite (de oliva sirve) frotadas de la base hacia arriba para atraer, o de arriba hacia abajo para soltar. Sécate bien las manos y nunca pongas aceite en la mecha.'],
    ['Dedica', 'Sostén la vela, di tu intención y enciéndela con calma.'],
  ])}
  <h3>Lo que dice la llama (tradición popular)</h3>
  ${dots(['<b>Llama alta y estable:</b> se interpreta como buen momento.', '<b>Llama que baila:</b> mucha energía en movimiento.', '<b>Humo negro:</b> casi siempre, mecha larga o corriente de aire. ¡Recórtala!'])}`);

/* ---------- 2. Cristales ---------- */
divider('Parte 2', 'Cristales', 'Piedras para recordar lo que quieres cultivar.');
for (let p = 0; p < 4; p++) {
  page('light', `
    ${head('Cristales', ['Claridad y amor', 'Calma y protección', 'Intuición y valor', 'Abundancia y orden'][p], 'Significados de la tradición, no propiedades médicas.')}
    ${CRYSTALS.slice(p * 4, p * 4 + 4).map(([n, c, t, care]) => `<div style="display:flex;gap:5mm;align-items:center;border-bottom:.2mm solid #eee3c8;padding:9mm 0">
      <svg width="28mm" height="28mm" viewBox="0 0 40 40" style="flex:none"><defs><linearGradient id="g${n.length}${p}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".85"/></linearGradient></defs><path d="M20 3l11 10-3 24H12L9 13z" fill="url(#g${n.length}${p})" stroke="#c9b27a" stroke-width=".6"/><path d="M20 3v34M9 13h22" stroke="#fff" stroke-width=".5" opacity=".7"/></svg>
      <div style="flex:1"><b style="font-family:Literata;font-size:13pt">${n}</b><div style="font-size:9.8pt;margin-top:1mm">${esc(t)}</div><div style="font-size:8.4pt;margin-top:1.2mm;color:#8a6a2a">Cuidado: ${esc(care)}</div>
      <div style="font-size:8.4pt;margin-top:1.5mm" class="muted">Mi experiencia: ____________________________________________</div></div></div>`).join('')}`);
}
page('light', `
  ${head('Cuidados', 'Cuidar y «limpiar» tus piedras', 'En la tradición se «limpian» de vez en cuando. Hazlo de forma segura para la piedra.')}
  ${steps([
    ['Humo o sonido', 'Pasarlas por el humo de una vela o tocar una campana cerca. Válido para todas.'],
    ['Luz de luna', 'Dejarlas en la ventana una noche de luna llena. Apto para casi todas.'],
    ['Sobre selenita', 'Colocarlas unas horas sobre una placa de selenita.'],
    ['Tierra', 'Enterrarlas en una maceta un día. Solo piedras duras y sin grietas.'],
    ['Agua', 'Un enjuague breve, solo para las piedras que lo toleran (mira la ficha) y secado inmediato.'],
  ])}
  <div class="box gold" style="margin-top:4mm"><b>Ojo:</b> nunca metas piedras en bebidas ni las ingieras. Algunas (como la malaquita) pueden soltar polvo tóxico si se lijan o se mojan. No las pongas en agua para beber. Lávate las manos tras manipular piedras en bruto y guárdalas lejos de niños pequeños.</div>`);
page('light', `
  ${head('Con conciencia', 'Elegir tus cristales', 'Menos es más.')}
  ${dots([
    'Empieza con tres o cuatro piedras que de verdad te atraigan.',
    'Elige con la mano: sostén varias y quédate con la que te dé buena sensación.',
    'Pregunta por el origen. Busca vendedores que informen de dónde vienen y cómo se extraen.',
    'Desconfía de colores demasiado intensos o precios muy bajos: hay piedras teñidas o de cristal.',
    'Una piedra de tu paseo por la playa o la montaña también puede ser tu talismán.',
    'Recuerda: su valor está en lo que te ayudan a recordar, no en lo que cuestan.',
  ])}
  <h3>Mi lista de deseos</h3>${lines(5, 'tight')}`);

/* ---------- 3. Rituales ---------- */
divider('Parte 3', 'Ocho rituales', 'Una vela, una piedra y una intención.');
RITUALS.forEach(([name, vela, cristal, cuando, st], i) => {
  page('light', `
    ${head(`Ritual ${i + 1}`, name, '')}
    <div style="display:flex;gap:3mm;flex-wrap:wrap;margin:1mm 0 4mm">${[['Vela', vela], ['Cristal', cristal], ['Cuándo', cuando]].map(([k, v]) => `<span style="border:.3mm solid #e4d6ad;border-radius:99px;padding:1.2mm 3.5mm;font-size:9pt"><b>${k}:</b> ${esc(v)}</span>`).join('')}</div>
    ${steps(st)}
    <div class="box" style="font-size:9pt;margin-top:3mm">Recuerda: vela vigilada en un portavelas estable, y apágala con un apagavelas al terminar.</div>
    <h3>Mi intención</h3>${lines(4, 'tight')}
    <h3>Cómo me sentí</h3>${lines(6, 'tight')}`);
});

/* ---------- 4. Registro ---------- */
divider('Parte 4', 'Registro', 'Para ver qué te funciona.');
for (let p = 0; p < 3; p++) {
  page('light', `
    ${head('Registro', 'Diario de velas', 'Una fila por cada vela que enciendas.')}
    <table style="width:100%;border-collapse:collapse;font-size:8.8pt;margin-top:2mm">
      <tr style="background:#f6ecd5"><th style="padding:1.8mm;width:18mm">Fecha</th><th style="padding:1.8mm;width:22mm">Luna</th><th style="padding:1.8mm;width:22mm">Color</th><th style="padding:1.8mm;width:26mm">Cristal</th><th style="padding:1.8mm">Intención · lo que noté</th></tr>
      ${'<tr style="height:20mm">' + '<td style="border-bottom:.2mm solid #e8dfc8;border-left:.2mm solid #f0e8d4"></td>'.repeat(5) + '</tr>'.repeat(1)}${('<tr style="height:20mm">' + '<td style="border-bottom:.2mm solid #e8dfc8;border-left:.2mm solid #f0e8d4"></td>'.repeat(5) + '</tr>').repeat(9)}
    </table>`);
}
page('light', `
  ${head('Mi colección', 'Mis piedras', 'Anota cada piedra nueva que llegue a tu vida.')}
  <table style="width:100%;border-collapse:collapse;font-size:8.8pt;margin-top:2mm">
    <tr style="background:#f6ecd5"><th style="padding:1.8mm;width:34mm">Piedra</th><th style="padding:1.8mm;width:30mm">De dónde vino</th><th style="padding:1.8mm">Para qué la uso · lo que me recuerda</th></tr>
    ${('<tr style="height:18mm">' + '<td style="border-bottom:.2mm solid #e8dfc8;border-left:.2mm solid #f0e8d4"></td>'.repeat(3) + '</tr>').repeat(11)}
  </table>`);

B.closing('Enciende tu luz.<br><em>Con calma y con cuidado.</em>', 'Para más rituales y el calendario lunar gratis, visita');
L.toPdf(L.doc('Cristales y Velas', B.P), path.join(__dirname, 'out', 'guia-cristales-velas.pdf')).then(() => console.log('cri pages', B.count()));
