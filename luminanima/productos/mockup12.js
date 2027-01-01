// Product images for the tarot workbook (tr-XX), the dream diary (sd-XX) and Luz y sombra (ls-XX). pdftoppm -r 110.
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
  'tarot-hero': `<div class="stage">${L.stars(51, 280, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:820px;top:450px;transform:rotate(8deg);background-image:url(${im('tr', 41)})"></div>
    <div class="pg" style="width:540px;height:764px;left:640px;top:400px;transform:rotate(3deg);background-image:url(${im('tr', 10)})"></div>
    <div class="pg" style="width:640px;height:905px;left:230px;top:330px;transform:rotate(-4deg);background-image:url(${im('tr', 1)})"></div>
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">Cuaderno de <i>Tarot</i></div>
    <div class="tag sub" style="top:205px">Para principiantes · PDF imprimible · 57 páginas</div>
    <div class="badge" style="left:130px;top:1370px">LAS 78 CARTAS · 6 TIRADAS · RETO DE 22 DÍAS</div></div>`,
  'tarot-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">Aprende el tarot escribiendo</div>
    ${[10, 26, 41, 47].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('tr', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Cartas · Palos · Tiradas · Lecturas</div>
    <div class="tag" style="top:1080px;font-size:40px;color:#2b2140">Cada carta con su imagen, sus claves y una pregunta,<br>seis tiradas sencillas y ocho hojas para tus lecturas</div></div>`,
  'suenos-hero': `<div class="stage">${L.stars(53, 280, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:820px;top:450px;transform:rotate(8deg);background-image:url(${im('sd', 15)})"></div>
    <div class="pg" style="width:540px;height:764px;left:640px;top:400px;transform:rotate(3deg);background-image:url(${im('sd', 10)})"></div>
    <div class="pg" style="width:640px;height:905px;left:230px;top:330px;transform:rotate(-4deg);background-image:url(${im('sd', 1)})"></div>
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">Diario de <i>Sueños</i></div>
    <div class="tag sub" style="top:205px">PDF imprimible · 48 páginas · 30 noches</div>
    <div class="badge" style="left:190px;top:1370px">RECORDAR · 30 SÍMBOLOS · 30 NOCHES</div></div>`,
  'suenos-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">Lo que la noche te cuenta</div>
    ${[5, 10, 12, 15].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('sd', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Trucos · Símbolos · Diccionario · Noches</div>
    <div class="tag" style="top:1080px;font-size:40px;color:#2b2140">Trucos para recordar lo que sueñas, preguntas para explorarlo<br>y una página para cada sueño durante 30 noches</div></div>`,
  'sombra-hero': `<div class="stage">${L.stars(57, 280, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:820px;top:450px;transform:rotate(8deg);background-image:url(${im('ls', 26)})"></div>
    <div class="pg" style="width:540px;height:764px;left:640px;top:400px;transform:rotate(3deg);background-image:url(${im('ls', 12)})"></div>
    <div class="pg" style="width:640px;height:905px;left:230px;top:330px;transform:rotate(-4deg);background-image:url(${im('ls', 1)})"></div>
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">Luz y <i>sombra</i></div>
    <div class="tag sub" style="top:205px">Cuaderno imprimible · 30 preguntas · 30 páginas</div>
    <div class="badge" style="left:260px;top:1370px">VER · COMPRENDER · ABRAZAR</div></div>`,
  'sombra-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">Conoce tu lado oculto</div>
    ${[3, 6, 19, 26].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('ls', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Kit de calma · Preguntas · Espejo · Frases</div>
    <div class="tag" style="top:1080px;font-size:40px;color:#2b2140">Treinta preguntas en tres etapas, el ejercicio del espejo,<br>tus dones escondidos y una carta para hacer las paces</div></div>`,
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
