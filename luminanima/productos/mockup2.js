// Product images for calendario, diario and pack. Needs out/cal-XX.png, out/dia-XX.png, out/p-XX.png.
const fs = require('fs');
const path = require('path');
const L = require('./lib');
const out = path.join(__dirname, 'out');
const im = (pre, n) => 'file://' + path.join(out, `${pre}-${String(n).padStart(2, '0')}.png`);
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
const scenes = {
  'calendario-hero': `<div class="stage">${L.stars(8, 260, 1600, 1600)}
    <div class="pg" style="width:${LW}px;height:${LH}px;left:640px;top:560px;transform:rotate(6deg);background-image:url(${im('cal', 4)})"></div>
    <div class="pg" style="width:${LW}px;height:${LH}px;left:560px;top:880px;transform:rotate(-3deg);background-image:url(${im('cal', 3)})"></div>
    <div class="pg" style="width:${LW}px;height:${LH}px;left:170px;top:420px;transform:rotate(-5deg);background-image:url(${im('cal', 1)})"></div>
    <div class="tag" style="top:90px;font-size:76px;font-weight:300">Calendario <i>Lunar</i> 2027</div>
    <div class="tag sub" style="top:205px">PDF imprimible · 18 páginas · A4</div>
    <div class="badge" style="left:110px;top:1380px">4 EDICIONES: ESPAÑA · MÉXICO · ARGENTINA · COLOMBIA</div></div>`,
  'calendario-mes': `<div class="stage light">
    <div class="tag" style="top:80px;font-size:62px">La luna de cada día</div>
    <div class="tag sub" style="top:175px">Fases con hora exacta en tu zona · lunas llenas con nombre · eclipses</div>
    <div class="pg" style="width:1360px;height:${Math.round(1360 * 210 / 297)}px;left:120px;top:330px;background-image:url(${im('cal', 11)});box-shadow:0 30px 60px rgba(43,33,64,.3)"></div></div>`,
  'diario-hero': `<div class="stage">${L.stars(9, 260, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:780px;top:430px;transform:rotate(8deg);background-image:url(${im('dia', 6)})"></div>
    <div class="pg" style="width:540px;height:764px;left:620px;top:380px;transform:rotate(3deg);background-image:url(${im('dia', 4)})"></div>
    <div class="pg" style="width:620px;height:877px;left:250px;top:330px;transform:rotate(-4deg);background-image:url(${im('dia', 1)})"></div>
    <div class="tag" style="top:90px;font-size:76px;font-weight:300">Diario de <i>13 lunas</i></div>
    <div class="tag sub" style="top:205px">2027 · 57 páginas · para escribir</div>
    <div class="badge" style="left:110px;top:1340px">13 TEMAS · 4 PÁGINAS POR LUNA · 4 ZONAS HORARIAS</div></div>`,
  'diario-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">Cada luna, cuatro páginas</div>
    ${[3, 4, 5, 6].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('dia', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Portada · Sembrar · Revisar y agradecer · Soltar y cerrar</div></div>`,
  'pack-hero': `<div class="stage">${L.stars(10, 280, 1600, 1600)}
    <div class="pg" style="width:${LW}px;height:${LH}px;left:760px;top:520px;transform:rotate(7deg);background-image:url(${im('cal', 1)})"></div>
    <div class="pg" style="width:520px;height:736px;left:560px;top:460px;transform:rotate(1deg);background-image:url(${im('dia', 1)})"></div>
    <div class="pg" style="width:560px;height:792px;left:170px;top:420px;transform:rotate(-6deg);background-image:url(${im('p', 1)})"></div>
    <div class="tag" style="top:90px;font-size:76px;font-weight:300">Pack <i>Lunar</i> 2027</div>
    <div class="tag sub" style="top:205px">Guía + Calendario + Diario</div>
    <div class="badge" style="left:110px;top:1360px">3 PDF · AHORRAS MÁS DEL 30 %</div></div>`,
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
