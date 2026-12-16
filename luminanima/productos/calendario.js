// Calendario Lunar 2027 (PDF de pago), una edición por zona horaria.
// node calendario.js → out/calendario-lunar-2027-<zona>.pdf
const fs = require('fs');
const path = require('path');
const L = require('./lib');
const { data, esc, moon, stars, MONTHS, localParts } = L;

const YEAR = 2027;
const EDITIONS = [
  { slug: 'espana', label: 'España (península y Baleares)', tz: 'Europe/Madrid', note: 'Canarias: resta una hora a todas las horas.' },
  { slug: 'mexico', label: 'México (hora del centro)', tz: 'America/Mexico_City', note: 'Zonas del Pacífico y noroeste: resta una o dos horas.' },
  { slug: 'argentina', label: 'Argentina y Uruguay', tz: 'America/Argentina/Buenos_Aires', note: 'También válido para Uruguay y el sur de Brasil.' },
  { slug: 'colombia', label: 'Colombia, Perú y Ecuador', tz: 'America/Bogota', note: 'También válido para Panamá y la costa este de EE. UU. en invierno.' },
];
const DOW = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const PH = ['Luna nueva', 'Cuarto creciente', 'Luna llena', 'Cuarto menguante'];
const PHSHORT = ['Nueva', 'Creciente', 'Llena', 'Menguante'];
const FR = [0, 0.25, 0.5, 0.75];
const ECLIPSES = [
  { m: 2, d: 6, txt: 'Eclipse anular de Sol (visible en Sudamérica y África)' },
  { m: 2, d: 20, txt: 'Eclipse penumbral de Luna' },
  { m: 7, d: 18, txt: 'Eclipse penumbral de Luna' },
  { m: 8, d: 2, txt: 'Eclipse total de Sol (visible en el sur de España y el norte de África)' },
  { m: 8, d: 17, txt: 'Eclipse penumbral de Luna' },
];
const TIPS = {
  0: ['Escribe tres intenciones para este mes.', 'Elige una palabra guía para el ciclo.', 'Empieza algo pequeño: una página, un paseo, una llamada.', 'Ordena tu mesa y siembra una idea nueva.'],
  2: ['Escribe diez cosas que agradeces.', 'Escribe lo que sueltas y rompe el papel.', 'Deja un vaso de agua bajo la luna.', 'Celebra un logro, aunque sea pequeño.'],
};

const CSS = `@page{size:A4 landscape;margin:0}
.page{width:297mm;height:210mm;padding:15mm 16mm}
.page.light::before{inset:7mm}.page.light::after{inset:8.4mm}
.foot{left:16mm;right:16mm;bottom:9.5mm}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:1.6mm}
.cal .dow{font-size:7pt;letter-spacing:.2em;color:#b48c35;font-weight:700;text-align:center;padding-bottom:1mm}
.cal .c{background:#fff;border:.25mm solid #eadfc4;border-radius:2mm;position:relative;padding:1.2mm 1.6mm}
.cal .c.out{background:transparent;border-color:transparent}
.cal .c .n{font-family:Literata;font-size:10.5pt;color:#2b2140}
.cal .c .mo{position:absolute;right:1.5mm;top:1.5mm}
.cal .c.key{background:linear-gradient(180deg,#fff8e6,#fbf1d8);border-color:#e1c98a}
.cal .c .lab{position:absolute;left:1.6mm;bottom:1.1mm;font-size:6.6pt;line-height:1.2;color:#6b4f9a;font-weight:600}
.cal .c .lab i{font-style:normal;color:#8a8297;font-weight:500}
.cal .c.ecl{box-shadow:inset 0 0 0 .5mm #6b4f9a}
.cal .c.we .n{color:#8a7d5b}
.side h1{font-size:34pt;text-transform:capitalize}
.ph{display:flex;align-items:center;gap:2.5mm;padding:1.5mm 0;border-bottom:.2mm solid #e8dfc8;font-size:9pt}
.ph b{font-weight:600}
.year{display:grid;grid-template-columns:22mm repeat(31,1fr);row-gap:3.2mm;align-items:center}
.year .m{font-family:Literata;font-size:9.5pt;text-transform:capitalize}
.year .h{font-size:6pt;text-align:center;color:#b48c35;font-weight:700}
.year .d{display:flex;justify-content:center}
`;

// Moon age as a fraction of the cycle at a given instant.
const news = data.phases.filter((p) => p.phase === 0).map((p) => p.ts);
function frac(ts) {
  let i = news.findIndex((t) => t > ts);
  const a = news[i - 1], b = news[i];
  return (ts - a) / (b - a);
}
// Unix time of local noon for a date in a zone (good enough: noon ± offset).
function noon(y, m, d, tz) {
  const guess = Date.UTC(y, m - 1, d, 12) / 1000;
  const lp = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', hour12: false }).format(new Date(guess * 1000));
  return guess - (parseInt(lp, 10) - 12) * 3600;
}
const hm = (ts, tz) => new Intl.DateTimeFormat('es-ES', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(ts * 1000));
const daysIn = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
const dowMon = (y, m, d) => (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7;

function build(ed) {
  const tz = ed.tz;
  // events of the year in this zone, keyed by "m-d"
  const ev = {};
  const fulls = L.fullMoons(YEAR); // names use Madrid month; recompute per zone below
  const seen = {};
  data.phases.forEach((p) => {
    const lp = localParts(p.ts, tz);
    if (lp.y !== YEAR) return;
    let name = '';
    if (p.phase === 2) {
      name = seen[lp.m] ? 'Luna Azul' : data.full[String(lp.m)];
      seen[lp.m] = true;
    }
    (ev[`${lp.m}-${lp.d}`] = ev[`${lp.m}-${lp.d}`] || []).push({ ...p, name, time: hm(p.ts, tz) });
  });
  void fulls;
  const ecl = Object.fromEntries(ECLIPSES.map((e) => [`${e.m}-${e.d}`, e.txt]));

  let n = 0;
  const P = [];
  const foot = (t) => `<div class="foot"><span>Calendario Lunar ${YEAR} · ${esc(ed.label)}</span><span>${t}</span></div>`;
  const page = (cls, inner, seed) => { n++; P.push(`<section class="page ${cls}">${cls.includes('dark') ? stars(seed || n * 13, 140, 297, 210) : ''}${inner}${n > 1 ? foot(n) : ''}</section>`); };

  // Cover
  page('dark', `
    <div style="display:grid;grid-template-columns:1.1fr 1fr;align-items:center;height:100%">
      <div>
        <div class="kicker">Luminanima · Edición ${esc(ed.label)}</div>
        <h1 style="font-size:50pt">Calendario<br><em>Lunar</em> ${YEAR}</h1>
        <p class="muted" style="font-size:12.5pt;margin-top:5mm;max-width:120mm">La luna de cada día, las fases con su hora exacta en tu zona, las lunas llenas con su nombre y los eclipses del año.</p>
      </div>
      <div class="center">${moon(0.5, 330, { halo: true, dark: '#2b2140' })}</div>
    </div>`, 3);

  // How to use
  page('light', `
    <div class="two" style="grid-template-columns:1.2fr 1fr;gap:14mm">
      <div>
        <div class="kicker">Cómo usar este calendario</div>
        <h2>Tu año al ritmo de la luna</h2>
        <p>Cada día del calendario muestra cómo se ve la luna a mediodía en tu zona. Los días con una fase principal están marcados en dorado, con la hora exacta del momento astronómico.</p>
        <p>Todas las horas están en <b>hora local de ${esc(ed.label)}</b>, con el horario de verano ya aplicado cuando corresponde. ${esc(ed.note)}</p>
        <ul class="dots" style="margin-top:4mm">
          <li><b>Luna nueva:</b> siembra intenciones.</li>
          <li><b>Cuarto creciente:</b> pasa a la acción.</li>
          <li><b>Luna llena:</b> agradece y suelta.</li>
          <li><b>Cuarto menguante:</b> ordena y descansa.</li>
        </ul>
        <div class="box gold" style="margin-top:5mm">Cada mes incluye una idea de ritual corto para su luna nueva y su luna llena. Encontrarás los rituales completos, gratis, en <b>luminanima.com/espiritualidad-practica/rituales</b>.</div>
      </div>
      <div>
        <div class="kicker">Leyenda</div>
        ${[0, 0.25, 0.5, 0.75].map((f, i) => `<div class="ph" style="font-size:10.5pt">${moon(f, 30)}<div><b>${PH[i]}</b></div></div>`).join('')}
        <div class="ph" style="font-size:10.5pt"><span style="width:30px;height:22px;border-radius:2mm;box-shadow:inset 0 0 0 .5mm #6b4f9a;display:inline-block"></span><div><b>Día de eclipse</b></div></div>
        <p class="muted" style="font-size:8.6pt;margin-top:5mm">Fechas calculadas con los algoritmos astronómicos de Jean Meeus (precisión de un par de minutos). Nunca mires el Sol sin gafas de eclipse homologadas.</p>
      </div>
    </div>`);

  // Year at a glance
  let yr = '<div class="year"><div></div>' + Array.from({ length: 31 }, (_, i) => `<div class="h">${i + 1}</div>`).join('');
  for (let m = 1; m <= 12; m++) {
    yr += `<div class="m">${MONTHS[m - 1]}</div>`;
    for (let d = 1; d <= 31; d++) {
      if (d > daysIn(YEAR, m)) { yr += '<div></div>'; continue; }
      const key = ev[`${m}-${d}`];
      const f = key ? FR[key[0].phase] : frac(noon(YEAR, m, d, tz));
      yr += `<div class="d">${moon(f, key ? 25 : 21, { dark: '#ddd5ea' })}</div>`;
    }
  }
  yr += '</div>';
  page('light', `<div class="kicker">El año de un vistazo</div><h2 style="margin-bottom:4mm">La luna en ${YEAR}</h2>${yr}`);

  // Months
  for (let m = 1; m <= 12; m++) {
    const first = dowMon(YEAR, m, 1), dim = daysIn(YEAR, m);
    const rows = Math.ceil((first + dim) / 7);
    const cellH = rows === 6 ? 24 : 29;
    let cal = '<div class="cal">' + DOW.map((d) => `<div class="dow">${d}</div>`).join('');
    for (let i = 0; i < rows * 7; i++) {
      const d = i - first + 1;
      if (d < 1 || d > dim) { cal += `<div class="c out" style="height:${cellH}mm"></div>`; continue; }
      const e = ev[`${m}-${d}`];
      const f = e ? FR[e[0].phase] : frac(noon(YEAR, m, d, tz));
      const cls = ['c', e ? 'key' : '', ecl[`${m}-${d}`] ? 'ecl' : '', i % 7 > 4 ? 'we' : ''].join(' ');
      const lab = e ? e.map((x) => `${x.phase === 2 && x.name ? esc(x.name) : PHSHORT[x.phase]} <i>${x.time}</i>`).join('<br>') : (ecl[`${m}-${d}`] ? 'Eclipse' : '');
      cal += `<div class="${cls}" style="height:${cellH}mm"><span class="n">${d}</span><span class="mo">${moon(f, e ? 32 : 24, { dark: '#ddd5ea' })}</span>${lab ? `<span class="lab">${lab}</span>` : ''}</div>`;
    }
    cal += '</div>';
    const list = Object.entries(ev).filter(([k]) => +k.split('-')[0] === m).sort((a, b) => +a[0].split('-')[1] - +b[0].split('-')[1]).flatMap(([k, arr]) => arr.map((x) => ({ d: +k.split('-')[1], ...x })));
    const nm = list.find((x) => x.phase === 0), fm = list.find((x) => x.phase === 2);
    const e2 = ECLIPSES.filter((x) => x.m === m);
    page('light', `
      <div style="display:grid;grid-template-columns:66mm 1fr;gap:9mm;height:100%">
        <div class="side">
          <div class="kicker">${YEAR}</div>
          <h1>${MONTHS[m - 1]}</h1>
          ${fm ? `<p style="font-family:Literata;font-style:italic;color:#6b4f9a;font-size:12.5pt;margin:1mm 0 3mm">${esc(list.filter((x) => x.phase === 2).map((x) => x.name).join(' y '))}</p>` : ''}
          ${list.map((x) => `<div class="ph">${moon(FR[x.phase], 18)}<div><b>${PH[x.phase]}</b><br><span class="muted">${x.d} de ${MONTHS[m - 1]}, ${x.time}</span></div></div>`).join('')}
          ${e2.map((x) => `<p style="font-size:8.6pt;margin-top:2mm;color:#6b4f9a"><b>${x.d} de ${MONTHS[m - 1]}:</b> ${esc(x.txt)}</p>`).join('')}
          <div style="margin-top:3mm;font-size:8.6pt">
            ${nm ? `<p><b class="gold">Luna nueva:</b> ${esc(TIPS[0][m % 4])}</p>` : ''}
            ${fm ? `<p><b class="gold">Luna llena:</b> ${esc(TIPS[2][m % 4])}</p>` : ''}
          </div>
          <div class="kicker" style="margin-top:3mm">Mi intención del mes</div>${L.lines(2, 'tight')}
        </div>
        <div>${cal}</div>
      </div>`);
  }

  // Full moons + eclipses
  const fullRows = Object.entries(ev).flatMap(([k, arr]) => arr.filter((x) => x.phase === 2).map((x) => ({ m: +k.split('-')[0], d: +k.split('-')[1], ...x }))).sort((a, b) => a.ts - b.ts);
  page('light', `
    <div class="two" style="grid-template-columns:1.3fr 1fr;gap:12mm">
      <div><div class="kicker">Las lunas llenas de ${YEAR}</div><h2>Sus nombres</h2>
        <p class="muted" style="font-size:9pt">Nombres tradicionales de origen norteamericano y europeo, hoy muy usados en todo el mundo. La segunda luna llena de un mes se llama Luna Azul.</p>
        <table><tbody>${fullRows.map((x) => `<tr><td>${moon(0.5, 14)}<span style="font-family:Literata">${esc(x.name)}</span></td><td>${x.d} de ${MONTHS[x.m - 1]}</td><td>${x.time}</td></tr>`).join('')}</tbody></table>
      </div>
      <div><div class="kicker">Eclipses</div><h2>El cielo especial</h2>
        ${ECLIPSES.map((e) => `<div class="ph">${moon(e.txt.includes('Sol') ? 0 : 0.5, 18)}<div><b>${e.d} de ${MONTHS[e.m - 1]}</b><br><span class="muted">${esc(e.txt)}</span></div></div>`).join('')}
        <div class="box" style="font-size:8.8pt;margin-top:5mm">Los eclipses son buenos momentos para cerrar etapas y empezar de nuevo con calma. Para mirar un eclipse de Sol usa siempre gafas homologadas: nunca a simple vista, ni con gafas de sol normales.</div>
      </div>
    </div>`);

  // Notes
  page('light', `
    <div class="two" style="gap:12mm">
      <div><div class="kicker">${YEAR}</div><h2>Mis intenciones del año</h2>${L.lines(12, 'tight')}</div>
      <div><div class="kicker">Al final del año</div><h2>Lo que he cosechado</h2>${L.lines(12, 'tight')}</div>
    </div>`);

  // Back cover
  page('dark', `
    <div class="center" style="padding-top:28mm">${moon(0.25, 110, { halo: true, dark: '#2b2140' })}
    <h2 style="font-size:26pt;margin-top:8mm">Que la luna te acompañe<br><em>todo el año</em></h2>
    <p class="muted">Rituales gratis, carta del día y tarot en <span style="color:#e2c47c">luminanima.com/espiritualidad-practica</span></p>
    <p class="muted" style="font-size:7.6pt;margin-top:16mm">© 2026 Luminanima. Para uso personal: puedes imprimirlo para ti, pero no revenderlo ni compartirlo.</p></div>`, 77);

  return { html: L.doc(`Calendario Lunar ${YEAR} · ${ed.label}`, P).replace('</style>', CSS + '</style>'), pages: n };
}

(async () => {
  const out = path.join(__dirname, 'out');
  fs.mkdirSync(out, { recursive: true });
  const only = process.argv[2];
  for (const ed of EDITIONS.filter((e) => !only || e.slug === only)) {
    const { html, pages } = build(ed);
    await L.toPdf(html, path.join(out, `calendario-lunar-${YEAR}-${ed.slug}.pdf`));
    console.log(ed.slug, pages);
  }
})();
