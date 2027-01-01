// Product images for the packs. Needs out/covers/<pdf-name>.png (page 1 at 110 dpi).
const fs = require('fs');
const path = require('path');
const L = require('./lib');
const out = path.join(__dirname, 'out');
const css = `<style>${L.doc('', []).match(/<style>([\s\S]*)<\/style>/)[1]}
body{margin:0}.stage{width:1600px;height:1600px;position:relative;overflow:hidden;background:radial-gradient(ellipse at 50% 30%,#4a3a73 0%,#2b2140 55%,#17112a 100%)}
.stage .stars{position:absolute;inset:0;width:100%;height:100%}
.pg{position:absolute;border-radius:6px;box-shadow:0 40px 80px rgba(0,0,0,.5),0 8px 20px rgba(0,0,0,.3);background-size:cover}
.tag{position:absolute;left:0;right:0;text-align:center;color:#f4efe2;font-family:Literata,serif}
.sub{font-family:Manrope;font-size:28px;letter-spacing:.24em;text-transform:uppercase;color:#e2c47c}
.badge{position:absolute;background:#d6af5b;color:#2b2140;font-family:Manrope;font-weight:800;border-radius:999px;padding:18px 34px;font-size:30px;letter-spacing:.04em;box-shadow:0 10px 30px rgba(0,0,0,.4)}
.light{background:linear-gradient(160deg,#f6efdf,#e9dcc0)}.light .tag{color:#2b2140}.light .sub{color:#8a6a2a}
</style>`;
const LW = 760, LH = Math.round(760 * 210 / 297);
const cv = (n) => 'file://' + path.join(out, 'covers', n + '.png');
const fan = (names, w, top) => {
  const k = names.length, mid = (k - 1) / 2;
  return names.map((n, i) => {
    const rot = (i - mid) * (k > 3 ? 7 : 9), x = 800 - w / 2 + (i - mid) * (k > 3 ? 250 : 330), y = top + Math.abs(i - mid) * 40;
    return `<div class="pg" style="width:${w}px;height:${Math.round(w * 1.414)}px;left:${x}px;top:${y}px;transform:rotate(${rot}deg);background-image:url(${cv(n)});z-index:${10 - Math.abs(i - mid) * 2}"></div>`;
  }).join('');
};
const ALL = ['guia-rituales-lunares', 'diario-13-lunas-2027-espana', 'guia-ano-nuevo-2027', 'guia-ritual-dia-1-2027', 'guia-limpieza-hogar', 'guia-limpieza-personal', 'guia-rueda-del-ano', 'guia-pequeno-pueblo', 'diario-gratitud-90', 'cuaderno-amor-propio', 'kit-vision-2027', 'guia-calma-respiracion-sueno'];
const scenes = {
  'pack-consciente': `<div class="stage">${L.stars(43, 280, 1600, 1600)}
    ${[['kit-vision-2027', 330, 300, -4], ['diario-gratitud-90', 830, 300, 3], ['cuaderno-amor-propio', 330, 800, 3], ['guia-calma-respiracion-sueno', 830, 800, -3]].map(([n, x, y, r]) => `<div class="pg" style="width:440px;height:622px;left:${x}px;top:${y - 30}px;transform:rotate(${r}deg) scale(.78);transform-origin:top center;background-image:url(${cv(n)})"></div>`).join('')}
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">Pack <i>Año Consciente</i> 2027</div>
    <div class="tag sub" style="top:205px">4 guías PDF · 154 páginas</div>
    <div class="badge" style="left:50%;transform:translateX(-50%);top:1370px;white-space:nowrap">SUEÑA · AGRADECE · CUÍDATE · DESCANSA</div></div>`,
  'pack-naturaleza': `<div class="stage">${L.stars(45, 280, 1600, 1600)}
    <div class="pg" style="width:600px;height:849px;left:830px;top:360px;transform:rotate(5deg);background-image:url(${cv('guia-pequeno-pueblo')})"></div>
    <div class="pg" style="width:600px;height:849px;left:170px;top:360px;transform:rotate(-5deg);background-image:url(${cv('guia-rueda-del-ano')})"></div>
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">Pack <i>Magia de la Naturaleza</i></div>
    <div class="tag sub" style="top:205px">2 guías PDF · 45 páginas</div>
    <div class="badge" style="left:50%;transform:translateX(-50%);top:1370px;white-space:nowrap">8 FIESTAS DEL AÑO · HADAS, DUENDES Y ELFOS</div></div>`,
  'pack-biblioteca': `<div class="stage">${L.stars(47, 280, 1600, 1600)}
    <div class="tag" style="top:70px;font-size:72px;font-weight:300">Biblioteca <i>Luminanima</i></div>
    <div class="tag sub" style="top:185px">Las 13 guías PDF · más de 380 páginas</div>
    <div style="position:absolute;left:110px;right:110px;top:290px;display:grid;grid-template-columns:repeat(6,1fr);gap:26px">${ALL.map((n) => `<div style="aspect-ratio:1/1.414;background:url(${cv(n)}) center/cover;border-radius:5px;box-shadow:0 18px 36px rgba(0,0,0,.45)"></div>`).join('')}</div>
    <div class="pg" style="width:560px;height:396px;left:520px;top:1000px;background-image:url(${cv('calendario-lunar-2027-espana')});transform:rotate(-2deg)"></div>
    <div class="badge" style="left:50%;transform:translateX(-50%);top:1450px;white-space:nowrap">TODAS LAS GUÍAS · 49,90 € EN LUGAR DE 129,70 €</div></div>`,
};
(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 1600 } });
  for (const [name, html] of Object.entries(scenes)) {
    const f = path.join(out, `mk-${name}.html`);
    fs.writeFileSync(f, `<!doctype html><meta charset="utf-8">${css}${html}`);
    await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 88 });
  }
  await b.close();
})();
