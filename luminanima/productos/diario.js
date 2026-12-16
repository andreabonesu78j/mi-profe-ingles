// Diario de 13 lunas 2027 (PDF de pago), una edición por zona horaria.
// node diario.js [zona] → out/diario-13-lunas-2027-<zona>.pdf
const fs = require('fs');
const path = require('path');
const L = require('./lib');
const { data, esc, moon, stars, lines, MONTHS, localParts, phaseRow } = L;

const YEAR = 2027;
const EDITIONS = [
  { slug: 'espana', label: 'España', tz: 'Europe/Madrid' },
  { slug: 'mexico', label: 'México', tz: 'America/Mexico_City' },
  { slug: 'argentina', label: 'Argentina y Uruguay', tz: 'America/Argentina/Buenos_Aires' },
  { slug: 'colombia', label: 'Colombia, Perú y Ecuador', tz: 'America/Bogota' },
];

// One theme per lunation, with its own questions.
const THEMES = [
  { t: 'Comienzos', w: 'Empezar sin prisa', nm: ['¿Qué quiero que sea distinto este año, en una sola frase?', '¿Qué hábito pequeño puede sostener ese cambio?', '¿Qué me ha funcionado otras veces para empezar algo?'], fm: ['¿Qué he empezado de verdad este mes?', '¿Qué me ha costado más de lo que pensaba?', '¿Qué me digo para seguir?'] },
  { t: 'Amor propio', w: 'Tratarme bien', nm: ['¿Cómo me hablo cuando me equivoco?', '¿Qué haría hoy alguien que se quiere de verdad?', '¿Qué límite necesito poner este mes?'], fm: ['¿Cuándo me he tratado con cariño este mes?', '¿Qué parte de mí he aprendido a aceptar?', '¿Qué me regalo para celebrarlo?'] },
  { t: 'Despertar', w: 'Volver a sentir curiosidad', nm: ['¿Qué me daba curiosidad de pequeña o pequeño?', '¿Qué quiero aprender este mes?', '¿Dónde puedo cambiar la rutina por un camino nuevo?'], fm: ['¿Qué he descubierto que no sabía?', '¿Qué conversación me ha abierto la mente?', '¿Qué quiero explorar más?'] },
  { t: 'Crecer', w: 'Paso a paso', nm: ['¿Qué proyecto quiero hacer crecer?', '¿Cuál es el siguiente paso, por pequeño que sea?', '¿Quién puede acompañarme?'], fm: ['¿Qué ha crecido desde la luna nueva?', '¿Qué obstáculo he superado?', '¿Qué aprendí de la paciencia?'] },
  { t: 'Florecer', w: 'Dejarme ver', nm: ['¿Qué talento escondo por miedo al juicio?', '¿Dónde quiero mostrarme más este mes?', '¿Qué me haría sentir orgullo dentro de cuatro semanas?'], fm: ['¿Cuándo me he dejado ver tal como soy?', '¿Qué reacciones me han sorprendido?', '¿Qué belleza he notado a mi alrededor?'] },
  { t: 'Raíces', w: 'Cuidar lo que me sostiene', nm: ['¿Qué personas y lugares me hacen sentir en casa?', '¿Cómo quiero cuidar mi cuerpo este mes?', '¿Qué tradición familiar quiero mantener o cambiar?'], fm: ['¿Qué me ha dado seguridad este mes?', '¿A quién quiero dar las gracias?', '¿Qué raíz nueva he plantado?'] },
  { t: 'Alegría', w: 'Jugar y disfrutar', nm: ['¿Qué me hace reír de verdad?', '¿Qué plan alegre puedo poner en el calendario?', '¿Qué me tomo demasiado en serio?'], fm: ['¿Cuál ha sido el mejor momento del mes?', '¿Qué me ha dado energía?', '¿Qué quiero repetir?'] },
  { t: 'Valentía', w: 'Atreverme', nm: ['¿Qué llevo tiempo posponiendo por miedo?', '¿Cuál es la versión más pequeña de ese paso?', '¿Qué es lo peor que podría pasar, y cómo lo resolvería?'], fm: ['¿En qué me he atrevido este mes?', '¿Qué miedo resultó más pequeño de lo que parecía?', '¿Qué me enseña mi valentía sobre mí?'] },
  { t: 'Orden', w: 'Hacer espacio', nm: ['¿Qué rincón de mi casa o mi agenda pide orden?', '¿Qué compromiso ya no tiene sentido?', '¿Cómo sería un día sencillo y tranquilo?'], fm: ['¿Qué he soltado este mes?', '¿Qué espacio nuevo siento?', '¿Qué quiero mantener simple?'] },
  { t: 'Equilibrio', w: 'Dar y recibir', nm: ['¿Dónde doy más de lo que puedo?', '¿Qué necesito pedir este mes?', '¿Cómo repartiría mi energía ideal entre trabajo, descanso y gente?'], fm: ['¿He pedido lo que necesitaba?', '¿Qué relación se ha equilibrado?', '¿Qué ajuste quiero hacer para el próximo mes?'] },
  { t: 'Transformación', w: 'Soltar la piel vieja', nm: ['¿Qué versión de mí estoy dejando atrás?', '¿Qué creencia ya no me sirve?', '¿Qué me ayudaría a atravesar este cambio con calma?'], fm: ['¿Qué ha cambiado dentro de mí?', '¿Qué duelo, grande o pequeño, he vivido?', '¿Qué nace de lo que terminó?'] },
  { t: 'Gratitud', w: 'Ver lo que ya está', nm: ['¿Qué doy por hecho y en realidad es un regalo?', '¿A quién quiero agradecer algo este mes?', '¿Cómo puedo practicar la gratitud a diario?'], fm: ['Diez cosas que agradezco de este año.', '¿Qué persona me ha cambiado la vida para bien?', '¿Qué me agradezco a mí?'] },
  { t: 'Cierre de año', w: 'Recoger la cosecha', nm: ['Si este año fuera un libro, ¿qué título tendría?', '¿Qué quiero cerrar antes de que termine?', '¿Qué deseo para el año que viene?'], fm: ['¿Qué he aprendido en estas trece lunas?', '¿De qué estoy más orgullosa u orgulloso?', '¿Qué me llevo y qué dejo aquí?'] },
];

const hm = (ts, tz) => new Intl.DateTimeFormat('es-ES', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(ts * 1000));
const dlong = (ts, tz) => { const p = localParts(ts, tz); return `${p.d} de ${MONTHS[p.m - 1]}`; };

function build(ed) {
  const tz = ed.tz;
  const ph = data.phases.slice().sort((a, b) => a.ts - b.ts);
  const newIdx = ph.map((p, i) => (p.phase === 0 && localParts(p.ts, tz).y === YEAR ? i : -1)).filter((i) => i >= 0);
  const seen = {};
  const fullName = (p) => { const { m } = localParts(p.ts, tz); const n = seen[m] ? 'Luna Azul' : data.full[String(m)]; seen[m] = true; return n; };

  let n = 0;
  const P = [];
  const BR = `Diario de 13 lunas ${YEAR} · ${ed.label}`;
  const WM = [0.5, 0.25, 0.75, 0];
  const page = (cls, inner, seed) => {
    n++;
    const wm = cls.includes('light') ? `<div class="wm">${moon(WM[n % 4], 400, { dark: '#c9b27a' })}</div>` : '';
    P.push(`<section class="page ${cls}">${cls.includes('dark') ? stars(seed || n * 17) : ''}${wm}${inner}${n > 1 ? `<div class="foot"><span>${esc(BR)}</span><span>${n}</span></div>` : ''}</section>`);
  };
  const q = (text, k = 4) => `<p style="font-family:Literata;font-size:12pt;margin:5mm 0 0">${esc(text)}</p>${lines(k, 'tight')}`;

  page('dark', `
    <div class="center" style="margin-top:22mm">${phaseRow(26)}</div>
    <div class="center" style="margin-top:22mm">${moon(0, 210, { halo: true, dark: '#3a2f55' })}</div>
    <div class="center" style="margin-top:14mm">
      <div class="kicker">Luminanima · Edición ${esc(ed.label)}</div>
      <h1 style="font-size:44pt">Diario de <em>13 lunas</em></h1>
      <p class="muted" style="font-size:13pt;margin-top:4mm">Un año para escribirte, luna a luna · ${YEAR}</p>
    </div>`, 5);

  page('light', `
    <div class="kicker">Antes de empezar</div>
    <h2>Trece lunas, trece conversaciones contigo</h2>
    <p>En ${YEAR} hay trece lunas nuevas. Este diario te propone un tema para cada una, con preguntas para sembrar en la luna nueva, revisar en el cuarto creciente, agradecer en la luna llena y soltar en el cuarto menguante.</p>
    <p>No necesitas escribir mucho. A veces bastará una frase. Lo importante es volver cada luna y, al final del año, leer todo lo que has escrito: verás el camino que has hecho.</p>
    <h3>Cómo usarlo</h3>
    <ul class="dots">
      <li>Cada luna tiene <b>cuatro páginas</b>: portada con las fechas, luna nueva, cuarto creciente y luna llena, y cuarto menguante con el cierre del ciclo.</li>
      <li>Las fechas y horas están en <b>hora local de ${esc(ed.label)}</b>.</li>
      <li>Puedes imprimirlo entero, imprimir cada luna cuando llegue o escribir en él con una tableta.</li>
      <li>Si te pierdes una luna, no pasa nada: empieza por la siguiente.</li>
    </ul>
    <div class="box gold" style="margin-top:6mm"><b>Mi palabra para ${YEAR}:</b>${lines(1, 'tight')}<b style="display:block;margin-top:4mm">Lo que deseo que este diario me ayude a ver:</b>${lines(2, 'tight')}</div>`);

  newIdx.forEach((i, k) => {
    const th = THEMES[k] || THEMES[THEMES.length - 1];
    const nm = ph[i], fq = ph[i + 1], fm = ph[i + 2], lq = ph[i + 3];
    const fname = fm && fm.phase === 2 ? fullName(fm) : '';
    page('dark', `
      <div class="kicker" style="margin-top:8mm">Luna ${k + 1} de ${newIdx.length}</div>
      <h1 style="font-size:40pt">${esc(th.t)}</h1>
      <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">${esc(th.w)}</p>
      <div class="center" style="margin:16mm 0">${moon(0.035, 150, { halo: true, dark: '#3a2f55' })}</div>
      <div class="facts" style="grid-template-columns:repeat(4,1fr)">
        ${[[nm, 'Luna nueva'], [fq, 'Cuarto creciente'], [fm, fname || 'Luna llena'], [lq, 'Cuarto menguante']].map(([p, label]) => (p ? `<div><b>${esc(label)}</b>${dlong(p.ts, tz)}<br><span class="muted">${hm(p.ts, tz)}</span></div>` : '')).join('')}
      </div>`, 300 + k);
    page('light', `
      <div style="display:flex;gap:5mm;align-items:center">${moon(0, 40)}<div><div class="kicker" style="margin:0">Luna nueva · ${dlong(nm.ts, tz)}</div><h2 style="margin:0">Sembrar</h2></div></div>
      ${th.nm.map((x) => q(x, 5)).join('')}
      <div class="box gold" style="margin-top:6mm"><b>Mi intención para esta luna:</b>${lines(3, 'tight')}</div>`);
    page('light', `
      <div style="display:flex;gap:5mm;align-items:center">${moon(0.25, 36)}<div><div class="kicker" style="margin:0">Cuarto creciente${fq ? ' · ' + dlong(fq.ts, tz) : ''}</div><h2 style="margin:0">Revisar</h2></div></div>
      ${q('¿Cómo va mi intención? ¿Qué paso doy esta semana?', 4)}
      <div class="orn">${moon(0.5, 14)}</div>
      <div style="display:flex;gap:5mm;align-items:center">${moon(0.5, 40)}<div><div class="kicker" style="margin:0">Luna llena${fm ? ' · ' + dlong(fm.ts, tz) : ''}${fname ? ' · ' + esc(fname) : ''}</div><h2 style="margin:0">Agradecer</h2></div></div>
      ${th.fm.map((x) => q(x, 4)).join('')}`);
    page('light', `
      <div style="display:flex;gap:5mm;align-items:center">${moon(0.75, 40)}<div><div class="kicker" style="margin:0">Cuarto menguante${lq ? ' · ' + dlong(lq.ts, tz) : ''}</div><h2 style="margin:0">Soltar y cerrar</h2></div></div>
      ${q('¿Qué suelto antes de la próxima luna nueva?', 3)}
      ${q('¿Qué me llevo de esta luna? Una frase.', 2)}
      <h3 style="margin-top:7mm">Cómo ha sido esta luna</h3>
      <table style="margin-top:2mm"><tbody>${['Energía', 'Calma', 'Conexión con otras personas', 'Cuidado de mí'].map((r) => `<tr><td>${r}</td>${[1, 2, 3, 4, 5].map((v) => `<td style="width:13mm;text-align:center"><span style="display:inline-block;width:5.5mm;height:5.5mm;border:.3mm solid #d6af5b;border-radius:50%;line-height:5.2mm;font-size:7pt;color:#b48c35">${v}</span></td>`).join('')}</tr>`).join('')}</tbody></table>
      <div class="box" style="margin-top:6mm"><b>Una imagen, una canción o una palabra para recordar esta luna:</b>${lines(1, 'tight')}</div><h3>Notas libres</h3>${lines(6, 'tight')}`);
  });

  page('light', `
    <div class="kicker">Al final del año</div>
    <h2>Mi año en trece lunas</h2>
    <p class="muted">Relee el diario y escribe, para cada luna, la palabra que mejor la resume.</p>
    <table style="margin-top:3mm"><tbody>${newIdx.map((i, k) => `<tr style="height:12mm"><td style="width:10mm" class="gold">${k + 1}</td><td style="width:42mm;font-family:Literata">${esc((THEMES[k] || {}).t || '')}</td><td style="width:32mm" class="muted">${dlong(ph[i].ts, tz)}</td><td></td></tr>`).join('')}</tbody></table>`);
  page('light', `
    <div class="kicker">Carta de cierre</div>
    <h2>Querida yo, querido yo, del año que viene</h2>
    ${lines(20, 'tight')}`);
  page('dark', `
    <div class="center" style="padding-top:60mm">${moon(0.5, 130, { halo: true, dark: '#2b2140' })}
    <h2 style="font-size:26pt;margin-top:10mm">Gracias por escribirte<br><em>luna a luna</em></h2>
    <p class="muted">Rituales gratis para cada fase en <span style="color:#e2c47c">luminanima.com/espiritualidad-practica/rituales</span></p>
    <p class="muted" style="font-size:7.6pt;margin-top:40mm">© 2026 Luminanima. Para uso personal: puedes imprimirlo para ti, pero no revenderlo ni compartirlo. Contenido de reflexión; no sustituye la ayuda psicológica.</p></div>`, 999);
  return { html: L.doc(`Diario de 13 lunas ${YEAR} · ${ed.label}`, P), pages: n };
}

(async () => {
  const out = path.join(__dirname, 'out');
  fs.mkdirSync(out, { recursive: true });
  const only = process.argv[2];
  for (const ed of EDITIONS.filter((e) => !only || e.slug === only)) {
    const { html, pages } = build(ed);
    await L.toPdf(html, path.join(out, `diario-13-lunas-${YEAR}-${ed.slug}.pdf`));
    console.log(ed.slug, pages);
  }
})();
