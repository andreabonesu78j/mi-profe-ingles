// Shared pieces for the Luminanima printable products (PDF): fonts, colours, moons, stars, pages.
const fs = require('fs');
const path = require('path');

const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'data.json'), 'utf8'));
const FONT = (f) => 'file://' + path.join(__dirname, 'fonts', f);

const ZONES = [
  ['España', 'Europe/Madrid'],
  ['México', 'America/Mexico_City'],
  ['Argentina', 'America/Argentina/Buenos_Aires'],
];
const PHASE_NAMES = ['Luna nueva', 'Cuarto creciente', 'Luna llena', 'Cuarto menguante'];
const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Seeded random so the same file always looks the same.
function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

let moonId = 0;
// frac: 0 new, 0.25 first quarter, 0.5 full, 0.75 last quarter.
function moon(frac, size = 60, opts = {}) {
  const id = 'mg' + moonId++;
  const c = Math.cos(2 * Math.PI * frac), rx = Math.abs(c) * 50, right = frac < 0.5;
  const outer = right ? 1 : 0, inner = (c > 0) === right ? 0 : 1;
  const d = `M50,0 A50,50 0 0,${outer} 50,100 A${rx.toFixed(2)},50 0 0,${inner} 50,0 Z`;
  const dark = opts.dark || '#3a2f55';
  const lit = frac > 0.005 && frac < 0.995;
  return `<svg class="moon" width="${size}" height="${size}" viewBox="-6 -6 112 112">`
    + `<defs><radialGradient id="${id}" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fffaf0"/><stop offset=".6" stop-color="#f3e2b0"/><stop offset="1" stop-color="#dcc07c"/></radialGradient>`
    + `<radialGradient id="${id}h" r="50%"><stop offset=".7" stop-color="#f3e2b0" stop-opacity=".35"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>`
    + (opts.halo ? `<circle cx="50" cy="50" r="56" fill="url(#${id}h)"/>` : '')
    + `<circle cx="50" cy="50" r="50" fill="${dark}"/>`
    + (lit ? `<path d="${d}" fill="url(#${id})"/>` : '')
    + `<circle cx="50" cy="50" r="50" fill="none" stroke="#d6af5b" stroke-opacity=".6" stroke-width="1.2"/></svg>`;
}

function stars(seed, n = 90, w = 210, h = 297) {
  const r = rng(seed);
  let out = `<svg class="stars" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">`;
  for (let i = 0; i < n; i++) {
    const x = (r() * w).toFixed(1), y = (r() * h).toFixed(1), s = (r() * 0.45 + 0.12).toFixed(2), o = (r() * 0.6 + 0.25).toFixed(2);
    out += `<circle cx="${x}" cy="${y}" r="${s}" fill="#fff" opacity="${o}"/>`;
  }
  // a few four-point sparkles
  for (let i = 0; i < 6; i++) {
    const x = r() * w, y = r() * h, s = r() * 1.6 + 1;
    out += `<path d="M${x},${y - s} L${x + s * 0.22},${y - s * 0.22} L${x + s},${y} L${x + s * 0.22},${y + s * 0.22} L${x},${y + s} L${x - s * 0.22},${y + s * 0.22} L${x - s},${y} L${x - s * 0.22},${y - s * 0.22} Z" fill="#f3e2b0" opacity=".8"/>`;
  }
  return out + '</svg>';
}

// Row of the 8 phases, used as an ornament.
function phaseRow(size = 16) {
  return '<div class="phaserow">' + [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875].map((f) => moon(f, size)).join('') + '</div>';
}

function lines(n, cls = '') {
  return `<div class="lines ${cls}">` + '<i></i>'.repeat(n) + '</div>';
}

function fmt(ts, tz, withTime = true) {
  const d = new Date(ts * 1000);
  const parts = Object.fromEntries(new Intl.DateTimeFormat('es-ES', {
    timeZone: tz, day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false, weekday: 'short',
  }).formatToParts(d).map((p) => [p.type, p.value]));
  const base = `${parts.weekday.replace('.', '')} ${parts.day} ${MONTHS[parts.month - 1].slice(0, 3)}`;
  return withTime ? `${base}, ${parts.hour}:${parts.minute}` : base;
}
function localParts(ts, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: 'numeric', day: 'numeric' })
    .formatToParts(new Date(ts * 1000)).map((x) => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day };
}

// Full moons of the year with their traditional name; the second in a calendar month is a blue moon.
function fullMoons(year) {
  const out = [];
  const seen = {};
  for (const p of data.phases) {
    if (p.phase !== 2) continue;
    const { y, m } = localParts(p.ts, 'Europe/Madrid');
    if (y !== year) continue;
    const blue = !!seen[m];
    seen[m] = true;
    out.push({ ...p, month: m, name: blue ? 'Luna Azul' : data.full[String(m)], blue });
  }
  return out;
}

const CSS = `
@font-face{font-family:Manrope;src:url(${FONT('Manrope-VariableFont_wght.woff2')}) format('woff2');font-weight:200 800}
@font-face{font-family:Literata;src:url(${FONT('Literata72pt-Light.woff2')}) format('woff2');font-weight:300}
@font-face{font-family:Literata;src:url(${FONT('Literata72pt-LightItalic.woff2')}) format('woff2');font-weight:300;font-style:italic}
@font-face{font-family:Literata;src:url(${FONT('Literata72pt-Regular.woff2')}) format('woff2');font-weight:400}
@font-face{font-family:Literata;src:url(${FONT('Literata72pt-RegularItalic.woff2')}) format('woff2');font-weight:400;font-style:italic}
@font-face{font-family:Literata;src:url(${FONT('Literata72pt-SemiBold.woff2')}) format('woff2');font-weight:600}
@page{size:A4;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{font-family:Manrope,sans-serif;color:#2b2140;font-size:11.6pt;line-height:1.6;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;padding:24mm 22mm 22mm;background:#fbfaf3}
.page:last-child{page-break-after:auto}
.page.light::before{content:"";position:absolute;inset:9mm;border:.35mm solid rgba(214,175,91,.55);border-radius:3mm;pointer-events:none}
.page.light::after{content:"";position:absolute;inset:10.6mm;border:.15mm solid rgba(214,175,91,.35);border-radius:2.2mm;pointer-events:none}
.page.dark{background:radial-gradient(ellipse at 50% 28%,#4a3a73 0%,#2b2140 55%,#1b1430 100%);color:#f4efe2}
.stars{position:absolute;inset:0;width:100%;height:100%;z-index:0}
.page>*{position:relative;z-index:1}
.page>.stars{position:absolute}
h1,h2,h3{font-family:Literata,serif;font-weight:400;margin:0;line-height:1.15;letter-spacing:-.01em}
h1{font-size:40pt;font-weight:300}
h2{font-size:27pt;font-weight:300;margin-bottom:5mm}
h3{font-size:14pt;font-weight:600;margin:6.5mm 0 2mm}
p{margin:0 0 3mm}
em{font-family:Literata,serif}
.kicker{font-size:8pt;letter-spacing:.22em;text-transform:uppercase;color:#b48c35;font-weight:700;margin-bottom:3mm}
.dark .kicker{color:#e2c47c}
.muted{color:#6c6478}
.dark .muted{color:#cfc6e0}
.gold{color:#b48c35}
.foot{position:absolute;left:22mm;right:22mm;bottom:13.5mm;display:flex;justify-content:space-between;font-size:7.2pt;letter-spacing:.14em;text-transform:uppercase;color:#a99c80}
.dark .foot{color:#a89cc4}
.phaserow{display:flex;gap:2.4mm;align-items:center;justify-content:center}
.orn{display:flex;align-items:center;gap:4mm;justify-content:center;margin:5mm 0}
.orn::before,.orn::after{content:"";height:.3mm;flex:1;background:linear-gradient(90deg,transparent,#d6af5b)}
.orn::after{background:linear-gradient(90deg,#d6af5b,transparent)}
.lines i{display:block;height:9mm;border-bottom:.25mm solid #d9cfb4}
.dark .lines i{border-color:rgba(226,196,124,.35)}
.lines.tight i{height:7.5mm}
.box{border:.3mm solid #e4d6ad;background:#fff;border-radius:3mm;padding:5mm 6mm;margin:4mm 0}
.box.gold{background:linear-gradient(180deg,#fff8e6,#fbf1d8);border-color:#e7cf8f;color:#2b2140}
.facts{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin:6mm 0}
.facts div{border:.3mm solid rgba(226,196,124,.5);border-radius:2.5mm;padding:3mm 4mm}
.facts b{display:block;font-size:7pt;letter-spacing:.16em;text-transform:uppercase;color:#e2c47c;font-weight:700;margin-bottom:1mm}
.steps{counter-reset:s;list-style:none;padding:0;margin:0}
.steps li{position:relative;padding:0 0 5.2mm 13mm;margin:0}
.steps li::before{counter-increment:s;content:counter(s);position:absolute;left:0;top:-.4mm;width:8.4mm;height:8.4mm;border-radius:50%;border:.35mm solid #d6af5b;display:grid;place-items:center;font-family:Literata,serif;font-size:11pt;color:#b48c35;text-align:center;line-height:8mm}
.steps li b{display:block;font-family:Literata,serif;font-weight:600;font-size:11.5pt;margin-bottom:.6mm}
ul.dots{list-style:none;padding:0;margin:0}
ul.dots li{padding-left:6mm;position:relative;margin-bottom:1.6mm}
ul.dots li::before{content:"";position:absolute;left:0;top:2.1mm;width:2mm;height:2mm;border-radius:50%;background:#d6af5b}
.center{text-align:center}
.two{display:grid;grid-template-columns:1fr 1fr;gap:8mm}
table{width:100%;border-collapse:collapse;font-size:9.2pt}
th{font-size:7pt;letter-spacing:.16em;text-transform:uppercase;color:#b48c35;text-align:left;font-weight:700;padding:1.5mm 2mm;border-bottom:.35mm solid #d6af5b}
td{padding:1.7mm 2mm;border-bottom:.2mm solid #e8dfc8;vertical-align:middle}
td .moon{vertical-align:middle;margin-right:1.5mm}
.wm{position:absolute!important;right:-38mm;bottom:-38mm;opacity:.09;z-index:0!important}
.wm .moon{width:150mm;height:150mm}
`;

// Logo + web on every page, so whoever prints a page remembers where it came from.
const LOGO = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, 'assets', 'logo.png')).toString('base64');
const MARK = `<a class="brandmark" href="https://luminanima.com"><img src="${LOGO}" alt="Luminanima"><span>luminanima.com</span></a>`;
const MARK_CSS = `.brandmark{display:flex;align-items:center;gap:2mm;text-decoration:none;font-family:Manrope,sans-serif;font-size:8.4pt;font-weight:600;letter-spacing:.1em;text-transform:none;color:#9a7a35}
.brandmark img{width:8mm;height:8mm;border-radius:50%;box-shadow:0 0 0 .25mm rgba(214,175,91,.7)}
.dark .brandmark{color:#e2c47c}
.foot{align-items:center}
.brandmark.solo{position:absolute;left:50%;bottom:11mm;transform:translateX(-50%);z-index:5}
.brandmark.cover{font-size:10pt;bottom:14mm}.brandmark.cover img{width:12mm;height:12mm}`;
function doc(title, pages) {
  const branded = pages.map((pg, i) => (pg.includes('<div class="foot"><span>')
    ? pg.replace(/(<div class="foot"><span>[\s\S]*?<\/span>)/, '$1' + MARK)
    : pg.replace(/<\/section>\s*$/, MARK.replace('class="brandmark"', `class="brandmark solo${i === 0 ? ' cover' : ''}"`) + '</section>')));
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${CSS}${MARK_CSS}</style></head><body>${branded.join('\n')}</body></html>`;
}

function foot(left, n) {
  return `<div class="foot"><span>${esc(left)}</span><span>${n}</span></div>`;
}

async function toPdf(html, out) {
  const { chromium } = require('playwright');
  const tmp = out.replace(/\.pdf$/, '.html');
  fs.writeFileSync(tmp, html);
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + tmp, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  // warn if any page overflows its A4 box
  const over = await p.evaluate(() => [...document.querySelectorAll('.page')].map((el, i) => {
    const kids = [...el.children].filter((c) => !['stars','foot','wm','brandmark'].some((k) => c.classList.contains(k)));
    const bottom = Math.max(0, ...kids.map((c) => c.getBoundingClientRect().bottom - el.getBoundingClientRect().top));
    return bottom > el.clientHeight - 70 ? i + 1 : 0;
  }).filter(Boolean));
  if (over.length) console.log('OVERFLOW pages:', over.join(','));
  await p.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close();
  return over;
}

module.exports = { data, ZONES, PHASE_NAMES, MONTHS, esc, rng, moon, stars, phaseRow, lines, fmt, localParts, fullMoons, doc, foot, toPdf };
