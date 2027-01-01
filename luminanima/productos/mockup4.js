// Product images for the día 1 guide. Needs out/d1p-XX.png (pdftoppm -r 110).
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
  'dia1-hero': `<div class="stage">${L.stars(14, 280, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:820px;top:450px;transform:rotate(8deg);background-image:url(${im('d1p', 11)})"></div>
    <div class="pg" style="width:540px;height:764px;left:640px;top:400px;transform:rotate(3deg);background-image:url(${im('d1p', 3)})"></div>
    <div class="pg" style="width:640px;height:905px;left:230px;top:330px;transform:rotate(-4deg);background-image:url(${im('d1p', 1)})"></div>
    <div class="tag" style="top:90px;font-size:76px;font-weight:300">El ritual <i>del día 1</i></div>
    <div class="tag sub" style="top:205px">12 inicios de mes · 2027 · PDF · 19 páginas</div>
    <div class="badge" style="left:110px;top:1370px">EL RITUAL DE LA CANELA, MES A MES</div></div>`,
  'dia1-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">Un tema y una hoja para cada mes</div>
    ${[6, 7, 9, 17].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('d1p', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Comienzos · Amor propio · Crecer · Cierre</div>
    <div class="tag" style="top:1080px;font-size:40px;color:#2b2140">Gesto especial, frase, intención, primer paso<br>y cierre de cada mes, con las lunas de 2027</div></div>`,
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
