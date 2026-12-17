// Producto de pago: «Kit Visión 2027: tu tablero de sueños y el plan para caminarlos» → out/kit-vision-2027.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines, data, localParts } = L;
const MONTHS = L.MONTHS.map((m) => m[0].toUpperCase() + m.slice(1));
const { book, dots, steps } = require('./bookkit');

function compass(size = 60, halo = false) {
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><linearGradient id="vg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#d6af5b"/></linearGradient>
  <radialGradient id="vh" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#vh)"/>' : ''}
  <circle cx="50" cy="50" r="38" fill="none" stroke="url(#vg)" stroke-width="2"/>
  <circle cx="50" cy="50" r="31" fill="none" stroke="#e7cf8f" stroke-width=".7" opacity=".7"/>
  <path d="M50 8 L56 44 L50 50 L44 44Z" fill="url(#vg)"/><path d="M50 92 L56 56 L50 50 L44 56Z" fill="#e7cf8f" opacity=".55"/>
  <path d="M8 50 L44 44 L50 50 L44 56Z" fill="#e7cf8f" opacity=".55"/><path d="M92 50 L56 44 L50 50 L56 56Z" fill="#e7cf8f" opacity=".55"/>
  <path d="M50 2 l2.4 5 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4-3.9-3.8 5.4-.8z" fill="#f3e2b0"/>
  <circle cx="50" cy="50" r="3" fill="#fffaf0"/></svg>`;
}

const B = book('Kit Visión 2027 · Luminanima', compass, 1400);
const { page, head, divider } = B;
const AREAS = ['Salud y cuerpo', 'Familia', 'Amistades', 'Amor', 'Trabajo o estudios', 'Dinero y orden', 'Casa', 'Crecimiento personal'];

/* ---------- helpers ---------- */
const wheel = (title, sub, note) => {
  const cx = 85, cy = 85, R = 72;
  const seg = AREAS.map((a, i) => {
    const t = (i / AREAS.length) * 2 * Math.PI - Math.PI / 2;
    const x = cx + Math.cos(t) * R, y = cy + Math.sin(t) * R;
    const lt = t + Math.PI / AREAS.length, lx = cx + Math.cos(lt) * (R + 11), ly = cy + Math.sin(lt) * (R + 11);
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#d6af5b" stroke-width=".4"/><text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" font-size="4.6" text-anchor="middle" font-family="Manrope" fill="#5b4a7a">${a}</text>`;
  }).join('');
  const rings = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((k) => `<circle cx="${cx}" cy="${cy}" r="${(R * k / 10).toFixed(1)}" fill="none" stroke="#e8dfc8" stroke-width="${k % 5 ? .25 : .5}"/>`).join('');
  return page('light', `
    ${head('Rueda de la vida', title, sub)}
    <div class="center"><svg width="148mm" height="148mm" viewBox="-12 -8 194 190">${rings}${seg}<circle cx="${cx}" cy="${cy}" r="1.4" fill="#d6af5b"/></svg></div>
    <p class="muted" style="font-size:9pt">${note}</p>
    <h3>El área que más me pide atención</h3>${lines(2, 'tight')}`);
};

// Simple line icons for the cut-out sheet (drawn here, no external art).
const ICONS = {
  sol: '<circle cx="20" cy="20" r="7"/><path d="M20 4v5M20 31v5M4 20h5M31 20h5M8.7 8.7l3.5 3.5M27.8 27.8l3.5 3.5M8.7 31.3l3.5-3.5M27.8 12.2l3.5-3.5"/>',
  luna: '<path d="M26 6a14 14 0 1 0 8 22A12 12 0 0 1 26 6z"/>',
  corazon: '<path d="M20 33C8 25 5 18 8 12c3-5 9-5 12 0 3-5 9-5 12 0 3 6 0 13-12 21z"/>',
  casa: '<path d="M6 19L20 7l14 12M10 16v17h20V16M17 33v-9h6v9"/>',
  libro: '<path d="M20 10c-4-3-9-3-14-2v23c5-1 10-1 14 2 4-3 9-3 14-2V8c-5-1-10-1-14 2zM20 10v23"/>',
  avion: '<path d="M4 22l32-14-10 26-6-10-16-2zM20 24l6-8"/>',
  planta: '<path d="M20 34V16M20 24c-8 0-12-5-12-12 8 0 12 5 12 12zM20 19c0-7 4-11 12-11 0 7-4 11-12 11z"/>',
  estrella: '<path d="M20 5l4.5 9.5 10.5 1.3-7.7 7.2 2 10.4L20 28.3l-9.3 5.1 2-10.4L5 15.8l10.5-1.3z"/>',
  montana: '<path d="M3 33l12-20 7 11 5-7 10 16zM12 18l3 2 3-2"/>',
  ola: '<path d="M4 16c4-4 8-4 12 0s8 4 12 0 6-4 8-2M4 25c4-4 8-4 12 0s8 4 12 0 6-4 8-2"/>',
  taza: '<path d="M8 14h20v10a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8zM28 17h3a4 4 0 0 1 0 8h-3M13 6c0 3 2 3 2 6M19 6c0 3 2 3 2 6"/>',
  llave: '<circle cx="12" cy="20" r="6"/><path d="M18 20h16M29 20v5M33 20v4"/>',
  musica: '<path d="M15 30V9l16-4v21"/><circle cx="11" cy="30" r="4"/><circle cx="27" cy="26" r="4"/>',
  manos: '<path d="M8 22c3-3 7-4 10-1l2 2 2-2c3-3 7-2 10 1M6 26l8 6h12l8-6"/>',
  pincel: '<path d="M30 5l5 5-15 15-5-5zM15 20c-5 0-8 3-8 8 0 3-2 5-3 6 6 0 14-1 14-9"/>',
  brujula: '<circle cx="20" cy="20" r="14"/><path d="M26 14l-3.5 8.5L14 26l3.5-8.5z"/>',
};
const icon = (k, s = 14) => `<svg width="${s}mm" height="${s}mm" viewBox="0 0 40 40" fill="none" stroke="#b08a3e" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]}</svg>`;

const WORDS = ['Calma', 'Valentía', 'Hogar', 'Salud', 'Viajar', 'Aprender', 'Crear', 'Amor', 'Raíces', 'Libertad', 'Equilibrio', 'Alegría', 'Confianza', 'Orden', 'Familia', 'Amistad', 'Naturaleza', 'Descanso', 'Fuerza', 'Ternura', 'Abundancia de tiempo', 'Claridad', 'Movimiento', 'Gratitud', 'Hogar en paz', 'Nuevos comienzos', 'Escuchar', 'Sembrar', 'Florecer', 'Ser yo'];
const PHRASES = ['Paso a paso también se llega', 'Este año elijo cuidarme', 'Lo pequeño, cada día, es lo que cambia', 'Me permito soñar en grande y empezar en pequeño', 'Mi casa es un lugar de calma', 'Aprendo algo nuevo cada mes', 'Me rodeo de gente que me suma', 'Mi cuerpo es mi aliado', 'Digo sí a lo que me importa', 'Hago espacio para lo nuevo', 'Confío en mi propio ritmo', 'Celebro cada avance', 'Mi tiempo vale', 'Vuelvo a empezar las veces que haga falta', 'Hoy siembro lo que quiero cosechar', 'La calma también es productiva'];

// New moons of 2027, Spain time; America can be one day earlier.
const NEW_MOONS = data.phases.filter((p) => p.phase === 0 && localParts(p.ts, 'Europe/Madrid').y === 2027).map((p) => localParts(p.ts, 'Europe/Madrid'));
const nmFor = (m) => NEW_MOONS.filter((d) => d.m === m).map((d) => d.d).join(' y ');

/* ---------- opening ---------- */
page('dark', `
  <div class="center" style="margin-top:28mm">${compass(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Kit imprimible · Luminanima</div>
    <h1 style="font-size:46pt">Kit <em style="font-style:italic">Visión</em> 2027</h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">Tu tablero de sueños y el plan para caminarlos</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Rueda de la vida, preguntas por áreas, láminas para recortar,<br>metas por trimestres y un plan para cada luna nueva del año</p>
  </div>`, 1401);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Soñar con los pies en la tierra</h2>
  <p>Un tablero de visión es una forma bonita de responder a una pregunta importante: <em>¿qué quiero que haya en mi vida este año?</em> Ponerlo en imágenes y palabras, y tenerlo a la vista, ayuda a recordarlo cuando el día a día se lo come todo.</p>
  <p>Pero el tablero no trabaja solo. Lo que acerca las cosas son las decisiones pequeñas que tomas cada semana. Por eso este kit tiene dos mitades: una para soñar y otra para convertir esos sueños en pasos.</p>
  <div class="orn">${compass(16)}</div>
  <h3>Cómo usar este kit</h3>
  ${steps([
    ['Mira dónde estás', 'Rueda de la vida y repaso de tu 2026. Una tarde tranquila.'],
    ['Sueña por áreas', 'Responde las preguntas de cada área sin censurarte.'],
    ['Crea tu tablero', 'Con las láminas de este kit, revistas o fotos tuyas.'],
    ['Elige tres metas', 'Y conviértelas en pasos por trimestres.'],
    ['Vuelve cada luna nueva', 'Una hoja al mes para revisar y elegir el siguiente paso.'],
  ])}
  <div class="box gold" style="margin-top:5mm"><b>Una nota honesta:</b> ningún tablero, ritual ni escritura hace que algo ocurra por sí solo, y nadie puede garantizarte dinero, pareja o éxito. Lo que sí hace este kit es ayudarte a tener claro qué quieres y a dar pasos hacia ello. Eso ya es mucho.</div>`);

B.toc([
  ['Dónde estoy', ''], ['Mi rueda de la vida', 'Punto de partida'], ['Mi 2026 en repaso', ''], ['Mi palabra del año', ''],
  ['Mi visión', ''], ['Preguntas por áreas', '8 áreas'], ['Cómo crear tu tablero', 'Paso a paso'], ['Mi tablero', 'Plantilla'], ['Láminas para recortar', 'Palabras, frases e iconos'],
  ['Del sueño al paso', ''], ['Mis tres metas', ''], ['Hoja de cada meta', ''], ['Escritura 3·6·9', ''], ['Mis hábitos 2027', 'Tracker'],
  ['Mes a mes', ''], ['Una hoja por luna nueva', '12 meses'], ['Revisiones trimestrales', ''], ['Carta a mi yo de diciembre', ''],
]);

/* ---------- 1. Dónde estoy ---------- */
divider('Parte 1', 'Dónde estoy', 'Antes de decidir a dónde vas, mira con cariño desde dónde sales.');
wheel('Mi punto de partida', 'Puntúa cada área del 0 al 10 según cómo te sientes hoy.', 'Del centro (0) al borde (10): colorea cada porción hasta tu número. No es un examen: es una foto de hoy. Al final del año la repetirás.');
page('light', `
  ${head('Repaso', 'Mi 2026 en repaso', 'Para empezar un año, primero hay que despedir el anterior.')}
  <div class="two">
    <div><h3>Lo que conseguí</h3>${lines(5, 'tight')}<h3>Lo que aprendí</h3>${lines(5, 'tight')}</div>
    <div><h3>Momentos que quiero recordar</h3>${lines(5, 'tight')}<h3>Lo que no quiero repetir</h3>${lines(5, 'tight')}</div>
  </div>
  <h3>Lo que suelto al cerrar 2026</h3>${lines(3, 'tight')}
  <h3>Gracias, 2026, por…</h3>${lines(2, 'tight')}`);
page('light', `
  ${head('Intención', 'Mi palabra del año', 'Una sola palabra que resuma cómo quieres vivir 2027.')}
  <p>Una palabra es más fácil de recordar que una lista. Cuando dudes, pregúntate: <em>¿esto va en la dirección de mi palabra?</em></p>
  <div class="box gold center" style="height:30mm;display:grid;place-items:center"><span class="muted" style="font-size:9pt">Escribe aquí tu palabra, grande</span></div>
  <h3>¿Por qué esta palabra?</h3>${lines(3, 'tight')}
  <h3>Mis valores (elige cinco)</h3>
  <p class="muted" style="font-size:9.2pt;line-height:1.7">honestidad · libertad · familia · creatividad · calma · aventura · justicia · amor · aprendizaje · salud · belleza · humor · lealtad · independencia · espiritualidad · comunidad · seguridad · disfrute · naturaleza · generosidad</p>
  <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:3mm;margin-top:2mm">${[1, 2, 3, 4, 5].map((n) => `<div class="box" style="height:14mm;padding:2mm 3mm"><span class="muted" style="font-size:8pt">${n}</span></div>`).join('')}</div>
  <h3>Cómo quiero sentirme en diciembre de 2027</h3>${lines(3, 'tight')}`);

/* ---------- 2. Mi visión ---------- */
divider('Parte 2', 'Mi visión', 'Sueña por áreas, sin pensar todavía en el cómo.');
const AQ = {
  'Salud y cuerpo': ['¿Cómo quiero sentirme en mi cuerpo?', '¿Qué hábito me gustaría tener?'],
  Familia: ['¿Qué quiero vivir con mi familia este año?', '¿Qué relación quiero cuidar más?'],
  Amistades: ['¿Con quién quiero pasar más tiempo?', '¿Qué amistad nueva o recuperada me gustaría?'],
  Amor: ['¿Cómo quiero amar y ser amada o amado?', '¿Qué necesito dar y pedir?'],
  'Trabajo o estudios': ['¿Qué quiero aprender o lograr?', '¿Cómo quiero que sea mi día de trabajo?'],
  'Dinero y orden': ['¿Qué orden quiero en mis cuentas?', '¿Para qué quiero ahorrar?'],
  Casa: ['¿Cómo quiero que se sienta mi casa?', '¿Qué rincón quiero cambiar?'],
  'Crecimiento personal': ['¿Qué quiero explorar en mí?', '¿Qué miedo quiero atravesar?'],
};
for (let i = 0; i < 8; i += 4) {
  page('light', `
    ${head('Preguntas por áreas', i ? 'Mi visión (2 de 2)' : 'Mi visión (1 de 2)', 'Escribe en presente, como si ya lo estuvieras viviendo.')}
    <div class="two" style="row-gap:3mm">${AREAS.slice(i, i + 4).map((a) => `<div class="box" style="padding:3mm 4mm;margin:0">
      <div class="kicker" style="margin:0 0 1mm">${esc(a)}</div>
      ${AQ[a].map((q) => `<div style="font-size:9.2pt;font-weight:600;margin-top:1.6mm">${esc(q)}</div>${lines(4, 'tight')}`).join('')}
    </div>`).join('')}</div>`);
}
page('light', `
  ${head('Paso a paso', 'Cómo crear tu tablero', 'Una tarde, una mesa grande y buena música.')}
  <div class="two">
    <div><h3>Necesitas</h3>${dots(['Una cartulina A3 o un corcho (o la plantilla de la página siguiente)', 'Tijeras y pegamento o chinchetas', 'Revistas, fotos tuyas, postales', 'Las láminas para recortar de este kit', 'Rotuladores'])}</div>
    <div><h3>Versión digital</h3>${dots(['Una carpeta de fotos en el móvil', 'Un fondo de pantalla con tus imágenes', 'Fotografía tu tablero de papel y úsalo de fondo'])}</div>
  </div>
  ${steps([
    ['Relee tus respuestas', 'Subraya las frases que te emocionan. Esas son tu tablero.'],
    ['Busca imágenes que lo sientan', 'No hace falta que sean literales: un color o una luz pueden decir «calma».'],
    ['Pon tu palabra del año en el centro', 'Y alrededor, una zona para cada área que te importe.'],
    ['Deja espacio vacío', 'Un tablero respira mejor con huecos. También es sitio para lo inesperado.'],
    ['Ponlo donde lo veas', 'Junto al espejo, en el escritorio o como fondo del móvil.'],
    ['Míralo un minuto al día', 'Y pregúntate: ¿qué paso pequeño puedo dar hoy?'],
  ])}
  <div class="box"><b>Consejo:</b> elige imágenes de cómo quieres <em>sentirte</em>, no solo de cosas. Una persona riendo con amigos dice más que la foto de un coche.</div>`);
page('light', `
  ${head('Plantilla', 'Mi tablero 2027', 'Pega, dibuja o escribe en cada recuadro. En el centro, tu palabra.')}
  <div style="display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,62mm);gap:3mm;margin-top:2mm">
    ${[0, 1, 2, 3, 'c', 4, 5, 6, 7].map((k) => (k === 'c'
    ? `<div style="border-radius:3mm;background:linear-gradient(160deg,#2b2140,#4a3a73);display:grid;place-items:center;text-align:center;color:#f4efe2"><div>${compass(26)}<div style="font-family:Literata;font-size:12pt;margin-top:2mm">Mi palabra</div><div style="margin:3mm auto 0;width:40mm;border-bottom:.3mm solid #e2c47c"></div></div></div>`
    : `<div style="border:.35mm dashed #d6af5b;border-radius:3mm;padding:2.4mm 3mm;background:#fffaf0"><div class="kicker" style="margin:0;font-size:6.6pt">${esc(AREAS[k])}</div></div>`)).join('')}
  </div>`);

// cut-out sheets
page('light', `
  ${head('Para recortar', 'Palabras para tu tablero', 'Recorta las que te hablen. Hay recuadros en blanco para las tuyas.')}
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:2.4mm;margin-top:2mm">${WORDS.concat(['', '', '', '', '', '']).map((w) => `<div style="border:.35mm dashed #d6af5b;border-radius:2mm;height:20mm;display:grid;place-items:center;text-align:center;font-family:Literata;font-size:${w.length > 14 ? 11 : 14}pt;color:#2b2140;background:#fffaf0">${esc(w)}</div>`).join('')}</div>`);
page('light', `
  ${head('Para recortar', 'Frases para tu tablero', 'Elige las que sientas verdad. Cámbialas si hace falta.')}
  <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:3mm;margin-top:2mm">${PHRASES.map((p, i) => `<div style="border:.35mm dashed #d6af5b;border-radius:2mm;height:25mm;display:grid;place-items:center;text-align:center;padding:3mm 5mm;font-family:Literata;font-style:italic;font-size:12.5pt;color:${i % 3 === 1 ? '#f4efe2' : '#2b2140'};background:${i % 3 === 1 ? 'linear-gradient(160deg,#2b2140,#4a3a73)' : '#fffaf0'}">${esc(p)}</div>`).join('')}</div>`);
page('light', `
  ${head('Para recortar', 'Iconos y sellos', 'Para marcar cada área de tu tablero, o para colorear.')}
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin-top:2mm">${Object.keys(ICONS).map((k) => `<div style="border:.35mm dashed #d6af5b;border-radius:50%;aspect-ratio:1;display:grid;place-items:center;background:#fffaf0">${icon(k, 20)}</div>`).join('')}</div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin-top:5mm">${['2027', 'Sí, puedo', 'Paso a paso', 'Gracias'].map((t) => `<div style="border-radius:3mm;height:18mm;display:grid;place-items:center;background:linear-gradient(160deg,#2b2140,#4a3a73);color:#e2c47c;font-family:Literata;font-size:14pt">${t}</div>`).join('')}</div>`);

/* ---------- 3. Del sueño al paso ---------- */
divider('Parte 3', 'Del sueño al paso', 'Tres metas, pasos pequeños y un plan para cuando las cosas se tuerzan.');
page('light', `
  ${head('Elegir', 'Mis tres metas para 2027', 'Relee tu visión y elige solo tres. Menos es más.')}
  <p>Una buena meta es <b>concreta</b> (sabrás cuándo la has cumplido), <b>tuya</b> (no la de otra persona), <b>posible</b> con lo que tienes y <b>con fecha</b>.</p>
  ${[1, 2, 3].map((n) => `<div class="box" style="padding:3mm 5mm"><div style="display:flex;gap:4mm;align-items:baseline"><span style="font-family:Literata;font-size:26pt;color:#d6af5b;line-height:1">${n}</span><div style="flex:1">${lines(2, 'tight')}</div></div><div style="font-size:8.6pt" class="muted">Área: ____________________ &nbsp; Fecha: ____________ &nbsp; Sabré que lo he logrado cuando: ________________________</div></div>`).join('')}
  <h3>Lo que dejo fuera este año (y está bien)</h3>${lines(2, 'tight')}`);
for (let n = 1; n <= 3; n++) {
  page('light', `
    ${head(`Meta ${n}`, `Hoja de mi meta ${n}`, 'De la idea al primer paso.')}
    <div class="box gold" style="height:16mm;padding:3mm 5mm"><span class="muted" style="font-size:8.4pt">Mi meta:</span></div>
    <div class="two">
      <div><h3>¿Por qué me importa?</h3>${lines(3, 'tight')}<h3>¿Cómo me sentiré al lograrla?</h3>${lines(3, 'tight')}</div>
      <div><h3>¿Qué me puede frenar?</h3>${lines(3, 'tight')}<h3>Si pasa eso, entonces yo…</h3>${lines(3, 'tight')}</div>
    </div>
    <h3>Pasos por trimestre</h3>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:2.4mm">${['Ene · Mar', 'Abr · Jun', 'Jul · Sep', 'Oct · Dic'].map((q) => `<div class="box" style="margin:0;padding:2.4mm 3mm;height:40mm"><div class="kicker" style="margin:0;font-size:6.6pt">${q}</div></div>`).join('')}</div>
    <h3>Mi primer paso, esta semana</h3>${lines(1, 'tight')}
    <h3>¿Quién me puede ayudar?</h3>${lines(1, 'tight')}`);
}
page('light', `
  ${head('Escritura', 'Escritura 3·6·9', 'Una práctica popular de enfoque: escribir tu intención 3, 6 y 9 veces al día.')}
  <p>Por la mañana la escribes 3 veces, por la tarde 6 y por la noche 9. Hazlo durante una semana con una sola intención. No es una fórmula mágica: es un recordatorio que te obliga a pensar en lo que quieres tres veces al día, y eso ayuda a tomar mejores decisiones.</p>
  <p class="muted" style="font-size:9pt">Escríbela en presente, en positivo y sobre algo que dependa de ti. Por ejemplo: «Salgo a caminar cada mañana», mejor que «Quiero adelgazar».</p>
  <div class="box gold" style="height:12mm;padding:2.4mm 4mm"><span class="muted" style="font-size:8.4pt">Mi intención:</span></div>
  <div class="two">
    <div><div class="kicker">Mañana · 3</div>${lines(3, 'tight')}<div class="kicker" style="margin-top:3mm">Tarde · 6</div>${lines(6, 'tight')}</div>
    <div><div class="kicker">Noche · 9</div>${lines(9, 'tight')}</div>
  </div>
  <h3>Qué he hecho hoy para acercarme</h3>${lines(2, 'tight')}`);
page('light', `
  ${head('Tracker', 'Mis hábitos 2027', 'Tres hábitos pequeños que sostengan tus metas. Colorea cada día que lo hagas.')}
  ${[1, 2, 3].map((h) => `<div style="margin-top:3mm"><div style="font-size:9pt;font-weight:600">Hábito ${h}: ______________________________________</div>
    <div style="display:grid;grid-template-columns:12mm repeat(31,1fr);gap:.5mm;margin-top:1.4mm;font-size:5.6pt;color:#8a7a5a">
      <div></div>${Array.from({ length: 31 }, (_, d) => `<div style="text-align:center">${d + 1}</div>`).join('')}
      ${MONTHS.map((m) => `<div style="font-size:6.4pt">${m.slice(0, 3)}</div>${Array.from({ length: 31 }, () => '<div style="height:3.2mm;border:.2mm solid #e2d6b8;border-radius:.6mm"></div>').join('')}`).join('')}
    </div></div>`).join('')}`);

/* ---------- 4. Mes a mes ---------- */
divider('Parte 4', 'Mes a mes', 'Una hoja para cada luna nueva: el momento de revisar y elegir el siguiente paso.');
for (let m = 1; m <= 12; m += 2) {
  page('light', `
    ${head('Mes a mes', `${MONTHS[m - 1]} y ${MONTHS[m].toLowerCase()}`, 'Rellénala el día de luna nueva (o cuando puedas: lo importante es volver).')}
    ${[m, m + 1].map((mm) => `<div class="box" style="padding:3mm 5mm;margin-bottom:4mm">
      <div style="display:flex;justify-content:space-between;align-items:baseline"><h3 style="margin:0">${MONTHS[mm - 1]}</h3><span class="muted" style="font-size:8.4pt">Luna nueva: ${nmFor(mm)} de ${MONTHS[mm - 1].toLowerCase()}</span></div>
      <div class="two" style="margin-top:1mm">
        <div><div style="font-size:8.8pt;font-weight:600">Mi foco este mes</div>${lines(3, 'tight')}<div style="font-size:8.8pt;font-weight:600;margin-top:2mm">Tres pasos pequeños</div>${lines(5, 'tight')}</div>
        <div><div style="font-size:8.8pt;font-weight:600">Lo que salió bien el mes pasado</div>${lines(3, 'tight')}<div style="font-size:8.8pt;font-weight:600;margin-top:2mm">Lo que ajusto</div>${lines(5, 'tight')}</div>
      </div></div>`).join('')}
    <p class="muted" style="font-size:8pt">Fechas de luna nueva en hora de España. En América puede caer el día anterior. Ritual de luna nueva gratis en luminanima.com/espiritualidad-practica/rituales</p>`);
}
page('light', `
  ${head('Revisión', 'Mis revisiones trimestrales', 'Cada tres meses, media hora para mirar el camino.')}
  <div class="two" style="row-gap:3mm">${['Marzo', 'Junio', 'Septiembre', 'Diciembre'].map((q) => `<div class="box" style="margin:0;padding:3mm 4mm">
    <div class="kicker" style="margin:0">Revisión de ${q.toLowerCase()}</div>
    <div style="font-size:8.8pt;font-weight:600;margin-top:1.4mm">Lo que he avanzado</div>${lines(3, 'tight')}
    <div style="font-size:8.8pt;font-weight:600">Lo que ha cambiado en mí</div>${lines(2, 'tight')}
    <div style="font-size:8.8pt;font-weight:600">¿Sigue siendo mi meta?</div>${lines(2, 'tight')}</div>`).join('')}</div>`);
wheel('Mi rueda en diciembre', 'Vuelve a puntuar cada área y compárala con la de enero.', 'Usa otro color que en enero. Mira qué áreas crecieron y cuáles necesitan más cariño en 2028.');
page('light', `
  ${head('Para cerrar', 'Carta a mi yo de diciembre', 'Escríbela en enero. Guárdala. Léela el 31 de diciembre.')}
  <p class="muted" style="font-size:9.2pt">Cuéntale lo que esperas para ella, lo que le pides, lo que te da miedo y lo que le deseas. Sin juzgar lo que vaya a pasar: sea como sea el año, será tuyo.</p>
  <div style="margin-top:4mm;font-family:Literata;font-style:italic">Querida yo de diciembre (o querido yo):</div>
  ${lines(20, 'tight')}
  <div style="text-align:right;margin-top:3mm" class="muted">Con cariño, _______________ &nbsp; Fecha: __________</div>`);

B.closing('Sueña en grande,<br><em>camina en pequeño</em>', 'Vuelve a tu tablero cada luna nueva. Para rituales de luna, respiración y escritura gratis, visita');
L.toPdf(L.doc('Kit Visión 2027', B.P), path.join(__dirname, 'out', 'kit-vision-2027.pdf')).then(() => console.log('vision pages', B.count()));
