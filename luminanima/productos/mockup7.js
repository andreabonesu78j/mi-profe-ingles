// Product images for the gratitude journal and the self-love workbook. Needs out/gp-XX.png and ap-XX.png (pdftoppm -r 110).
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
  'gratitud-hero': `<div class="stage">${L.stars(35, 280, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:820px;top:450px;transform:rotate(8deg);background-image:url(${im('gp', 6)})"></div>
    <div class="pg" style="width:540px;height:764px;left:640px;top:400px;transform:rotate(3deg);background-image:url(${im('gp', 9)})"></div>
    <div class="pg" style="width:640px;height:905px;left:230px;top:330px;transform:rotate(-4deg);background-image:url(${im('gp', 1)})"></div>
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">Diario de <i>Gratitud</i></div>
    <div class="tag sub" style="top:205px">90 días · PDF imprimible · 48 páginas</div>
    <div class="badge" style="left:110px;top:1370px">90 PREGUNTAS · 3 REVISIONES · RUEDA DE INICIO Y FINAL</div></div>`,
  'gratitud-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">Cinco minutos al día para mirar lo bueno</div>
    ${[5, 9, 19, 47].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('gp', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Una pregunta por día · Tres gratitudes · «Porque…»</div>
    <div class="tag" style="top:1080px;font-size:40px;color:#2b2140">Tres partes de 30 días, una página de repaso al mes<br>y 30 ideas para cuando no sepas qué escribir</div></div>`,
  'amor-hero': `<div class="stage">${L.stars(37, 280, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:820px;top:450px;transform:rotate(8deg);background-image:url(${im('ap', 45)})"></div>
    <div class="pg" style="width:540px;height:764px;left:640px;top:400px;transform:rotate(3deg);background-image:url(${im('ap', 7)})"></div>
    <div class="pg" style="width:640px;height:905px;left:230px;top:330px;transform:rotate(-4deg);background-image:url(${im('ap', 1)})"></div>
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">Cuaderno de <i>Amor Propio</i></div>
    <div class="tag sub" style="top:205px">30 días · PDF imprimible · 46 páginas</div>
    <div class="badge" style="left:110px;top:1370px">30 EJERCICIOS · 40 AFIRMACIONES · TARJETAS</div></div>`,
  'amor-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">Un ejercicio y una afirmación cada día</div>
    ${[4, 8, 43, 45].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('ap', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Conocerte · Cuidarte · Tus límites · Celebrarte</div>
    <div class="tag" style="top:1080px;font-size:40px;color:#2b2140">Un test para el principio y el final, un plan de cuidado<br>y tarjetas para recortar y tener a la vista</div></div>`,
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
