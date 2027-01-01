// Product images for the shop: node mockup.js guia  → out/guia-mockup-*.png
// Uses the rendered pages out/p-XX.png (pdftoppm -r 150).
const fs = require('fs');
const path = require('path');
const L = require('./lib');

const out = path.join(__dirname, 'out');
const img = (n) => 'file://' + path.join(out, `p-${String(n).padStart(2, '0')}.png`);

const base = `<style>${L.doc('', []).match(/<style>([\s\S]*)<\/style>/)[1]}
body{margin:0}
.stage{width:1600px;height:1600px;position:relative;overflow:hidden;background:radial-gradient(ellipse at 50% 30%,#4a3a73 0%,#2b2140 55%,#17112a 100%)}
.stage .stars{position:absolute;inset:0;width:100%;height:100%}
.pg{position:absolute;border-radius:6px;box-shadow:0 40px 80px rgba(0,0,0,.55),0 8px 20px rgba(0,0,0,.35);background-size:cover}
.phone{position:absolute;width:330px;height:680px;border-radius:52px;background:#0e0b17;padding:14px;box-shadow:0 40px 80px rgba(0,0,0,.6);border:2px solid #3b3150}
.phone div{width:100%;height:100%;border-radius:40px;background-size:cover;background-position:top center}
.tag{position:absolute;left:0;right:0;text-align:center;color:#f4efe2;font-family:Literata,serif}
.badge{position:absolute;background:#d6af5b;color:#2b2140;font-family:Manrope;font-weight:800;border-radius:999px;padding:18px 34px;font-size:30px;letter-spacing:.04em;box-shadow:0 10px 30px rgba(0,0,0,.4)}
</style>`;

const scenes = {
  // 1: hero: cover + two pages fanned + phone
  hero: `<div class="stage">${L.stars(5, 260, 1600, 1600)}
    <div class="pg" style="width:560px;height:792px;left:700px;top:330px;transform:rotate(8deg);background-image:url(${img(9)})"></div>
    <div class="pg" style="width:560px;height:792px;left:560px;top:300px;transform:rotate(3deg);background-image:url(${img(8)})"></div>
    <div class="pg" style="width:640px;height:905px;left:260px;top:290px;transform:rotate(-4deg);background-image:url(${img(1)})"></div>
    <div class="phone" style="left:1130px;top:780px;transform:rotate(6deg)"><div style="background-image:url(${img(4)})"></div></div>
    <div class="tag" style="top:90px;font-size:74px;font-weight:300">Rituales <i>Lunares</i></div>
    <div class="tag" style="top:200px;font-family:Manrope;font-size:28px;letter-spacing:.24em;text-transform:uppercase;color:#e2c47c">Guía PDF · 35 páginas · imprimible</div>
    <div class="badge" style="left:110px;top:1300px">8 RITUALES + HOJAS + FECHAS 2027</div>
  </div>`,
  // 2: inside: grid of 6 pages
  inside: `<div class="stage" style="background:#efe8d6">
    <div class="tag" style="top:70px;font-size:60px;color:#2b2140">Lo que hay dentro</div>
    ${[4, 14, 8, 9, 26, 33].map((n, i) => `<div class="pg" style="width:420px;height:594px;left:${110 + (i % 3) * 470}px;top:${200 + Math.floor(i / 3) * 650}px;background-image:url(${img(n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
  </div>`,
  // 3: worksheets on a light table
  hojas: `<div class="stage" style="background:linear-gradient(160deg,#f6efdf,#e9dcc0)">
    <div class="pg" style="width:600px;height:849px;left:140px;top:380px;transform:rotate(-6deg);background-image:url(${img(29)})"></div>
    <div class="pg" style="width:600px;height:849px;left:860px;top:380px;transform:rotate(5deg);background-image:url(${img(31)})"></div>
    <div class="pg" style="width:600px;height:849px;left:500px;top:330px;transform:rotate(-1deg);background-image:url(${img(30)})"></div>
    <div class="tag" style="top:90px;font-size:62px;color:#2b2140">Hojas para imprimir</div>
    <div class="tag" style="top:185px;font-family:Manrope;font-size:28px;color:#6c6478">Intenciones · Gratitud · Soltar · Seguimiento de 13 lunas</div>
  </div>`,
};

(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 1600 } });
  for (const [name, html] of Object.entries(scenes)) {
    const f = path.join(out, `mk-${name}.html`);
    fs.writeFileSync(f, `<!doctype html><meta charset="utf-8">${base}${html}`);
    await p.goto('file://' + f);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(out, `guia-${name}.jpg`), type: 'jpeg', quality: 88 });
  }
  await b.close();
})();
