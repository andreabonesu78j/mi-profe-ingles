// Product images for the Rueda and Pequeño Pueblo guides. Needs out/rp-XX.png and fp-XX.png (pdftoppm -r 110).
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
  'rueda-hero': `<div class="stage">${L.stars(31, 280, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:820px;top:450px;transform:rotate(8deg);background-image:url(${im('rp', 25)})"></div>
    <div class="pg" style="width:540px;height:764px;left:640px;top:400px;transform:rotate(3deg);background-image:url(${im('rp', 6)})"></div>
    <div class="pg" style="width:640px;height:905px;left:230px;top:330px;transform:rotate(-4deg);background-image:url(${im('rp', 1)})"></div>
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">La Rueda <i>del Año</i></div>
    <div class="tag sub" style="top:205px">8 celebraciones · PDF · 27 páginas</div>
    <div class="badge" style="left:110px;top:1370px">8 RITUALES · DOS HEMISFERIOS · FECHAS 2027</div></div>`,
  'rueda-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">Una fiesta para cada estación</div>
    ${[8, 9, 22, 26].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('rp', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Folclore · Ritual · Manualidad · Cocina · Paseo</div>
    <div class="tag" style="top:1080px;font-size:40px;color:#2b2140">Imbolc, Ostara, Beltane, Litha, Lughnasadh,<br>Mabon, Samhain y Yule, con páginas para escribir</div></div>`,
  'hadas-hero': `<div class="stage">${L.stars(33, 280, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:820px;top:450px;transform:rotate(8deg);background-image:url(${im('fp', 9)})"></div>
    <div class="pg" style="width:540px;height:764px;left:640px;top:400px;transform:rotate(3deg);background-image:url(${im('fp', 5)})"></div>
    <div class="pg" style="width:640px;height:905px;left:230px;top:330px;transform:rotate(-4deg);background-image:url(${im('fp', 1)})"></div>
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">El Pequeño <i>Pueblo</i></div>
    <div class="tag sub" style="top:205px">Hadas, duendes y elfos · PDF · 18 páginas</div>
    <div class="badge" style="left:110px;top:1370px">LEYENDAS · JARDÍN DE HADAS · JUEGOS EN FAMILIA</div></div>`,
  'hadas-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">Folclore para leer, crear y jugar</div>
    ${[6, 7, 11, 15].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('fp', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Xanas · Elfos · Duendes · Plantas · Carta a las hadas</div>
    <div class="tag" style="top:1080px;font-size:40px;color:#2b2140">Una quincena de seres de las leyendas de España y Europa,<br>con ideas para un jardín respetuoso con la naturaleza</div></div>`,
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
