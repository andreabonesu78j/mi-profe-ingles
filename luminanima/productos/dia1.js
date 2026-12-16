// Guía «El ritual del día 1 · 12 inicios de mes 2027» (PDF de pago). node dia1.js → out/guia-ritual-dia-1-2027.pdf
const fs = require('fs');
const path = require('path');
const L = require('./lib');
const { data, esc, moon, stars, lines, fmt, MONTHS, fullMoons, foot, localParts } = L;

const BRAND = 'El ritual del día 1 · Luminanima';

// A cinnamon-stick flower ornament in gold, drawn in SVG.
function flower(size = 60, halo = false) {
  let petals = '';
  for (let i = 0; i < 8; i++) petals += `<ellipse cx="50" cy="24" rx="9" ry="22" transform="rotate(${i * 45} 50 50)" fill="url(#fg)" stroke="#c9a14f" stroke-width=".7" opacity=".95"/>`;
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">`
    + '<defs><radialGradient id="fg" cx="50%" cy="30%" r="80%"><stop offset="0" stop-color="#fff4da"/><stop offset=".7" stop-color="#ecd096"/><stop offset="1" stop-color="#c9963f"/></radialGradient>'
    + '<radialGradient id="fh" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>'
    + (halo ? '<circle cx="50" cy="50" r="62" fill="url(#fh)"/>' : '')
    + petals + '<circle cx="50" cy="50" r="9" fill="#b07a2c" stroke="#f3e2b0" stroke-width="1"/></svg>';
}

const M = [
  ['Comienzos', 'Claridad', 'Abre el año con una sola intención clara. Antes de soplar la canela, escribe en un papel la frase «Este año elijo…» y déjala junto a la puerta todo el día.', 'Doy la bienvenida a un año claro, sereno y lleno de oportunidades.', ['¿Qué quiero que sea distinto este año?', '¿Qué es lo primero que voy a hacer para conseguirlo?']],
  ['Amor propio', 'Ternura', 'Después del ritual, escríbete una nota de cariño y pégala en el espejo del baño. Léela cada mañana del mes.', 'Abro la puerta al cariño, empezando por el que me doy a mí.', ['¿Cómo me hablo cuando me equivoco?', '¿Qué gesto de cariño me debo este mes?']],
  ['Renacer', 'Aire nuevo', 'Marzo trae la primavera en el norte y el otoño en el sur. Abre todas las ventanas diez minutos antes de soplar la canela, para que entre aire nuevo.', 'Entra aire nuevo en mi casa y en mi forma de mirar.', ['¿Qué parte de mí quiere despertar?', '¿Qué rutina me pide un cambio?']],
  ['Crecer', 'Constancia', 'Planta una semilla o compra una planta pequeña el día 1. Cada vez que la riegues este mes, recuerda tu intención.', 'Lo que cuido con constancia, crece.', ['¿Qué quiero ver crecer de aquí a fin de mes?', '¿Qué pequeño hábito diario me acerca?']],
  ['Florecer', 'Alegría', 'Pon unas flores o una rama verde en la entrada de casa el día 1, junto a la canela. Que lo primero que veas al volver sea algo bonito.', 'Recibo la alegría que llega y la comparto.', ['¿Qué me hace reír de verdad?', '¿Qué plan alegre voy a hacer este mes?']],
  ['Luz', 'Energía', 'Haz el ritual a primera hora, con la luz de la mañana. Junio es el mes de San Juan y del solsticio: el día más largo en el norte, el más corto en el sur.', 'Dejo entrar la luz y la energía que necesito.', ['¿Dónde estoy gastando energía que no me devuelve nada?', '¿Qué me recarga?']],
  ['Descanso', 'Calma', 'En lugar de proponerte metas, elige una forma de descansar mejor este mes. Sopla la canela despacio, como si soplaras una vela de cumpleaños.', 'Mi casa es un lugar de descanso y de calma.', ['¿Cuándo descanso de verdad?', '¿Qué puedo dejar de hacer este mes?']],
  ['Valentía', 'Coraje', 'Escribe en un papel algo que te da un poco de miedo y que quieres hacer este mes. Dóblalo y guárdalo en tu cartera hasta que lo hayas hecho.', 'Entra el coraje para dar el paso que vengo posponiendo.', ['¿Qué haría si no tuviera miedo?', '¿Quién me puede acompañar?']],
  ['Orden', 'Foco', 'Septiembre es un segundo enero. Antes del ritual, limpia la entrada de casa: zapatos, llaves, papeles. Que la puerta esté despejada.', 'Hago espacio y pongo foco en lo que importa.', ['¿Qué quiero terminar antes de fin de año?', '¿Qué tengo que ordenar para lograrlo?']],
  ['Soltar', 'Ligereza', 'Elige un objeto que ya no usas y sácalo de casa el día 1: regálalo, dónalo o recíclalo. Luego sopla la canela en el hueco que deja.', 'Suelto lo que ya no necesito y hago sitio a lo nuevo.', ['¿Qué carga llevo que no es mía?', '¿Qué puedo regalar o soltar este mes?']],
  ['Gratitud', 'Abundancia', 'Antes de soplar, di en voz alta tres cosas por las que das gracias en tu casa. La gratitud es la forma más honesta de abundancia.', 'Agradezco todo lo que ya tengo y abro la puerta a más.', ['¿Qué tengo hoy que hace un año deseaba?', '¿A quién quiero dar las gracias este mes?']],
  ['Cierre', 'Celebración', 'El último día 1 del año. Haz el ritual y, por la noche, repasa las once intenciones anteriores: marca las que se han cumplido y celebra.', 'Cierro el año con gratitud y celebro todo lo vivido.', ['¿Qué intención de este año me ha cambiado más?', '¿Qué quiero llevarme a 2028?']],
];

let n = 0;
const P = [];
const page = (cls, inner, seed) => {
  n++;
  const wm = cls.includes('light') ? `<div class="wm" style="opacity:.07">${flower(560)}</div>` : '';
  P.push(`<section class="page ${cls}">${cls.includes('dark') ? stars(seed || n * 17) : ''}${wm}${inner}${n > 1 ? foot(BRAND, n) : ''}</section>`);
};
const dots = (list) => `<ul class="dots">${list.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const steps = (list) => `<ol class="steps">${list.map(([a, b]) => `<li><b>${esc(a)}</b>${esc(b)}</li>`).join('')}</ol>`;
const TZ = 'Europe/Madrid';
const phases27 = data.phases.filter((p) => localParts(p.ts, TZ).y === 2027);
const fulls = fullMoons(2027);
const weekday = (m) => new Intl.DateTimeFormat('es-ES', { weekday: 'long', timeZone: TZ }).format(new Date(Date.UTC(2027, m, 1, 12)));

// 1. Portada
page('dark', `
  <div class="center" style="margin-top:30mm">${flower(220, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Guía práctica · Luminanima</div>
    <h1 style="font-size:46pt">El ritual <em style="font-style:italic">del día 1</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:18pt;color:#e2c47c;margin-top:2mm">12 inicios de mes · 2027</p>
    <p class="muted" style="font-size:12pt;margin-top:6mm">El ritual de la canela paso a paso, un tema para cada mes<br>y una hoja para abrir y cerrar cada mes con intención</p>
  </div>`, 61);

// 2. Bienvenida
page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Doce puertas al año</h2>
  <p>Cada mes tiene un día 1. Es una pequeña puerta que se abre doce veces al año y nos invita a empezar de nuevo, sin esperar a enero. El ritual de la canela se ha hecho muy popular por eso: es sencillo, huele de maravilla y nos recuerda, una vez al mes, que podemos elegir qué queremos que entre en nuestra vida.</p>
  <p>En esta guía encontrarás el ritual explicado con cuidado, alternativas si tienes mascotas o vives en un piso, y un tema para cada mes de 2027 con su gesto especial, su frase y una hoja para escribir tu intención y revisar cómo fue el mes.</p>
  <div class="orn">${flower(16)}</div>
  <h3>Cómo usar esta guía</h3>
  ${dots([
    '<b>Lee primero «El ritual paso a paso»</b> y elige tu versión: canela en polvo, en rama o sin canela.',
    '<b>Cada día 1, abre la hoja del mes:</b> lee el tema, haz el gesto especial y escribe tu intención.',
    '<b>El último día del mes,</b> vuelve a la misma hoja y rellena la parte de «Cierre del mes».',
    '<b>Imprime las hojas</b> o escribe en ellas desde una tableta. Puedes imprimirlas tantas veces como quieras para tu uso personal.',
  ])}
  <div class="box gold" style="margin-top:6mm"><b>Una nota honesta:</b> la canela no atrae dinero ni suerte por sí misma. Lo que hace este ritual es ayudarte a pararte cada mes, decidir qué quieres y dar el primer paso. Esa es su fuerza real, y es mucha.</div>`);

// 3. El ritual
page('light', `
  <div style="display:flex;gap:6mm;align-items:center">${flower(62)}<div><div class="kicker" style="margin:0">Día 1 de cada mes · 5 minutos</div><h2 style="margin:0">El ritual paso a paso</h2></div></div>
  <div class="two" style="margin-top:4mm"><div><h3>Qué necesitas</h3>${dots(['Una cucharadita de canela en polvo', 'La puerta de tu casa', 'Tu hoja del mes y un bolígrafo'])}</div>
  <div><h3>Cuándo</h3><p style="font-size:10.4pt">El día 1, por la mañana, antes de salir de casa. Si se te olvida, hazlo cuando te acuerdes ese mismo día o el siguiente.</p></div></div>
  ${steps([
    ['Elige tu intención', 'Lee el tema del mes en tu hoja y escribe una sola intención: qué quieres que entre en tu vida estos treinta días.'],
    ['Canela en la mano', 'Pon una pizca de canela en la palma de la mano derecha.'],
    ['En el umbral', 'Abre la puerta y colócate en el umbral, mirando hacia dentro de tu casa.'],
    ['Di tu frase', 'Di la frase del mes o la tuya, en voz alta o en silencio.'],
    ['Sopla', 'Sopla la canela suavemente hacia el interior.'],
    ['Deja reposar y recoge', 'Déjala hasta la noche o hasta el día siguiente y después barre o aspira. Empieza tu mes.'],
  ])}
  <div class="box gold"><div class="kicker" style="margin-bottom:1mm">Frases para cualquier mes</div>
    <div style="font-family:Literata;font-style:italic;font-size:11.5pt;color:#6b4f9a;line-height:1.7">«Cuando esta canela sople, lo bueno entrará en mi casa.»<br>«Abro la puerta a un mes sereno, sano y lleno de oportunidades.»<br>«Lo que deseo, lo acompaño con mis pasos.»</div></div>`);

// 4. Variantes y cuidados
page('light', `
  <div class="kicker">A tu manera</div>
  <h2>Variantes y cuidados</h2>
  <div class="two">
    <div class="box" style="margin:0"><h3 style="margin-top:0">Con mascotas o niños pequeños</h3><p style="font-size:10pt">El polvo de canela irrita ojos y nariz. Usa una rama de canela en un vasito junto a la puerta y cámbiala cada día 1. El gesto y la intención son los mismos.</p></div>
    <div class="box" style="margin:0"><h3 style="margin-top:0">En un piso con escalera</h3><p style="font-size:10pt">Sopla siempre hacia dentro de tu casa, nunca hacia el rellano de tus vecinos. Si lo prefieres, hazlo en la puerta de tu habitación o en una ventana.</p></div>
    <div class="box" style="margin:0"><h3 style="margin-top:0">Sin canela</h3><p style="font-size:10pt">Abre la puerta, respira hondo tres veces y di tu frase. También puedes encender una vela o poner una flor en la entrada.</p></div>
    <div class="box" style="margin:0"><h3 style="margin-top:0">En compañía</h3><p style="font-size:10pt">Si vivís varias personas, cada una dice su intención antes de soplar. A los niños les encanta: pueden dibujar la suya.</p></div>
  </div>
  <h3>Para que funcione de verdad</h3>
  ${dots([
    '<b>Una sola intención.</b> Mejor una cumplida que cinco olvidadas.',
    '<b>Con un primer paso.</b> Escribe qué vas a hacer tú esa misma semana.',
    '<b>Con revisión.</b> El último día del mes, mira cómo ha ido: ahí está el aprendizaje.',
    '<b>Sin culpa.</b> Si un mes no te apetece o no puedes, no pasa nada. El ritual es una ayuda, no una obligación.',
  ])}
  <div class="box" style="font-size:9.4pt"><b>Seguridad:</b> no soples canela cerca de la cara de nadie. Si usas velas, no las dejes encendidas sin vigilancia.</div>`);

// 5. Año de un vistazo
page('light', `
  <div class="kicker">Tu año</div>
  <h2>Los 12 días 1 de 2027</h2>
  <table style="margin-top:3mm"><thead><tr><th>Mes</th><th>Día 1</th><th>Tema</th><th style="width:60mm">Mi intención en una palabra</th></tr></thead>
  <tbody>${MONTHS.map((m, i) => `<tr style="height:14.5mm"><td style="font-family:Literata;text-transform:capitalize">${m}</td><td>${weekday(i)}</td><td class="gold" style="font-family:Literata">${M[i][0]}</td><td></td></tr>`).join('')}</tbody></table>`);

// Monthly pages: theme page + worksheet
M.forEach(([theme, word, gesture, phrase, qs], i) => {
  const inM = (ph) => phases27.filter((p) => p.phase === ph && localParts(p.ts, TZ).m === i + 1);
  const nm = inM(0).map((p) => fmt(p.ts, TZ)).join(' · ') || '—';
  const fm = inM(2).map((p) => { const f = fulls.find((x) => x.ts === p.ts); return fmt(p.ts, TZ) + (f ? ` · ${f.name}` : ''); }).join(' / ') || '—';
  page('light', `
    <div style="display:flex;justify-content:space-between;align-items:flex-end">
      <div><div class="kicker" style="margin:0">Día 1 · ${weekday(i)}</div><h2 style="margin:0;font-size:30pt;text-transform:capitalize">${MONTHS[i]} 2027</h2></div>
      <div style="text-align:right"><div class="kicker" style="margin:0">Tema</div><div style="font-family:Literata;font-size:17pt;color:#6b4f9a">${theme}</div></div>
    </div>
    <div style="display:flex;gap:6mm;margin:4mm 0 2mm;font-size:9pt" class="muted"><span>${moon(0, 12)} Luna nueva: ${esc(nm)}</span><span>${moon(0.5, 12)} Luna llena: ${esc(fm)}</span></div>
    <div class="box gold" style="margin-top:2mm"><div class="kicker" style="margin-bottom:1mm">Gesto especial del mes · ${word}</div><div style="font-size:10.2pt">${esc(gesture)}</div>
      <div style="font-family:Literata;font-style:italic;font-size:12pt;color:#6b4f9a;margin-top:2mm">«${esc(phrase)}»</div></div>
    <h3 style="margin-top:4mm">Mi intención para ${MONTHS[i]}</h3>${lines(3, 'tight')}
    <h3>Mi primer paso esta semana</h3>${lines(2, 'tight')}
    ${qs.map((q) => `<p style="font-family:Literata;font-size:11pt;margin:3mm 0 0">${esc(q)}</p>${lines(3, 'tight')}`).join('')}
    <div style="border-top:.35mm solid #d6af5b;margin-top:4mm;padding-top:2mm"><div class="kicker">Cierre del mes · último día</div>
      <div style="display:flex;gap:5mm;align-items:center;font-size:9.4pt" class="muted"><span>¿Cómo fue mi intención?</span>${[1, 2, 3, 4, 5].map((k) => `<span style="width:6mm;height:6mm;border:.3mm solid #d6af5b;border-radius:50%;display:inline-grid;place-items:center;font-size:7.5pt">${k}</span>`).join('')}</div>
      <p style="font-size:9.4pt;margin:2mm 0 0" class="muted">Lo que agradezco de este mes y lo que me llevo al siguiente:</p>${lines(3, 'tight')}</div>`);
});

// Year review
page('light', `
  <div class="kicker">Diciembre</div>
  <h2>Mi año en 12 intenciones</h2>
  <p class="muted">Al terminar el año, copia aquí tus intenciones y marca cómo fue cada una. Verás el camino que has hecho.</p>
  <table><thead><tr><th style="width:26mm">Mes</th><th>Mi intención</th><th style="width:22mm">¿Cumplida?</th></tr></thead>
  <tbody>${MONTHS.map((m) => `<tr style="height:13mm"><td style="font-family:Literata;text-transform:capitalize">${m}</td><td></td><td>☐ sí &nbsp; ☐ casi</td></tr>`).join('')}</tbody></table>
  <h3>Lo que he aprendido este año</h3>${lines(3, 'tight')}`);

// Closing
page('dark', `
  <div class="center" style="margin-top:46mm">${flower(120, true)}</div>
  <div class="center" style="margin-top:12mm">
    <h2 style="font-size:28pt">Que cada mes<br><em>empiece contigo</em></h2>
    <p class="muted" style="max-width:130mm;margin:6mm auto 0">Para rituales de luna gratuitos, el calendario lunar y tu carta del día, visita</p>
    <p style="font-family:Literata;font-size:15pt;color:#e2c47c">luminanima.com/espiritualidad-practica</p>
  </div>
  <p class="muted center" style="position:absolute;left:22mm;right:22mm;bottom:22mm;font-size:7.6pt">© 2026 Luminanima. Guía para uso personal: puedes imprimirla tantas veces como quieras para ti, pero no revenderla ni compartirla. Contenido de reflexión y bienestar; no promete resultados económicos ni sustituye el consejo profesional.</p>`, 998);

const out = path.join(__dirname, 'out');
fs.mkdirSync(out, { recursive: true });
L.toPdf(L.doc('El ritual del día 1 · 12 inicios de mes 2027', P), path.join(out, 'guia-ritual-dia-1-2027.pdf')).then(() => console.log('pages', n));
