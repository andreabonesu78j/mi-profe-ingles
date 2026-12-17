// Shared page builders for the guides (book(), dots, steps, checks).
const L = require('./lib');
const { esc, stars, foot } = L;
const dots = (list) => `<ul class="dots">${list.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const steps = (list) => `<ol class="steps">${list.map(([a, b]) => `<li><b>${esc(a)}</b>${esc(b)}</li>`).join('')}</ol>`;
const checks = (list, cols = 2) => `<div style="columns:${cols};column-gap:8mm;font-size:9.6pt">${list.map((r) => `<div style="display:flex;gap:2.5mm;align-items:flex-start;margin-bottom:2.2mm;break-inside:avoid"><span style="flex:0 0 4.2mm;height:4.2mm;border:.3mm solid #d6af5b;border-radius:1mm;margin-top:.8mm"></span><span>${esc(r)}</span></div>`).join('')}</div>`;

function book(brand, icon, seedBase) {
  let n = 0;
  const P = [];
  const page = (cls, inner, seed) => {
    n++;
    const wm = cls.includes('light') ? `<div class="wm" style="opacity:.06">${icon(560)}</div>` : '';
    P.push(`<section class="page ${cls}">${cls.includes('dark') ? stars(seed || seedBase + n * 7) : ''}${wm}${inner}${n > 1 ? foot(brand, n) : ''}</section>`);
  };
  const head = (kicker, title, meta) => `
    <div style="display:flex;gap:6mm;align-items:center">${icon(58)}<div><div class="kicker" style="margin:0">${kicker}</div><h2 style="margin:0">${title}</h2></div></div>
    ${meta ? `<p class="muted" style="font-size:9.8pt;margin:3mm 0 2mm">${meta}</p>` : ''}`;
  const divider = (kicker, title, sub) => page('dark', `
    <div class="center" style="margin-top:64mm">${icon(120, true)}</div>
    <div class="center" style="margin-top:10mm"><div class="kicker">${kicker}</div><h1 style="font-size:40pt">${title}</h1>
    <p class="muted" style="font-size:12.5pt;max-width:130mm;margin:5mm auto 0">${sub}</p></div>`);
  const toc = (items) => page('light', `
    <div class="kicker">Contenido</div><h2>En esta guía</h2>
    <div style="margin-top:4mm">${items.map((t) => t[0].startsWith('Parte')
      ? `<div class="kicker" style="margin:4.5mm 0 1mm">${esc(t[0])}</div>`
      : `<div style="display:flex;align-items:baseline;gap:4mm;padding:2.1mm 0;border-bottom:.2mm solid #e8dfc8"><span style="font-family:Literata;font-size:12.5pt">${esc(t[0])}</span><span class="muted" style="margin-left:auto;font-size:8.8pt">${esc(t[1])}</span></div>`).join('')}</div>`);
  const closing = (title, text) => page('dark', `
    <div class="center" style="margin-top:46mm">${icon(120, true)}</div>
    <div class="center" style="margin-top:12mm"><h2 style="font-size:28pt">${title}</h2>
    <p class="muted" style="max-width:130mm;margin:6mm auto 0">${text}</p>
    <p style="font-family:Literata;font-size:15pt;color:#e2c47c">luminanima.com/espiritualidad-practica</p></div>
    <p class="muted center" style="position:absolute;left:22mm;right:22mm;bottom:22mm;font-size:7.6pt">© 2026 Luminanima. Guía para uso personal: puedes imprimirla tantas veces como quieras para ti, pero no revenderla ni compartirla. Contenido de bienestar y tradición popular; no sustituye el consejo médico, psicológico ni de seguridad.</p>`, 997);
  return { page, head, divider, toc, closing, P, count: () => n };
}


module.exports = { book, dots, steps, checks };
