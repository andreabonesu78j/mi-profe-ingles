// Product images for chakras (ck-XX), mindfulness (mf-XX), visualizaciones (vz-XX) and the wellbeing pack. pdftoppm -r 110.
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
  'chakras-hero': `<div class="stage">${L.stars(71, 280, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:820px;top:450px;transform:rotate(8deg);background-image:url(${im('ck', 24)})"></div>
    <div class="pg" style="width:540px;height:764px;left:640px;top:400px;transform:rotate(3deg);background-image:url(${im('ck', 8)})"></div>
    <div class="pg" style="width:640px;height:905px;left:230px;top:330px;transform:rotate(-4deg);background-image:url(${im('ck', 1)})"></div>
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">Meditaciones de los <i>7 chakras</i></div>
    <div class="tag sub" style="top:205px">Cuaderno imprimible · 29 páginas</div>
    <div class="badge" style="left:160px;top:1370px">7 MEDITACIONES · ARCOÍRIS · PLAN 21 DÍAS</div></div>`,
  'chakras-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">De la raíz a la corona</div>
    ${[5, 8, 9, 24].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('ck', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Mapa · Meditaciones · Preguntas · Plan</div>
    <div class="tag" style="top:1080px;font-size:40px;color:#2b2140">Una meditación para cada centro con su color, su sonido y su frase,<br>preguntas para escribir y un recorrido de 21 días</div></div>`,
  'mindfulness-hero': `<div class="stage">${L.stars(73, 280, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:820px;top:450px;transform:rotate(8deg);background-image:url(${im('mf', 29)})"></div>
    <div class="pg" style="width:540px;height:764px;left:640px;top:400px;transform:rotate(3deg);background-image:url(${im('mf', 6)})"></div>
    <div class="pg" style="width:640px;height:905px;left:230px;top:330px;transform:rotate(-4deg);background-image:url(${im('mf', 1)})"></div>
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">Mindfulness <i>en 21 días</i></div>
    <div class="tag sub" style="top:205px">Cuaderno imprimible · 31 páginas</div>
    <div class="badge" style="left:170px;top:1370px">21 PRÁCTICAS · 1 A 10 MINUTOS · TRACKER</div></div>`,
  'mindfulness-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">Estar donde estás</div>
    ${[4, 6, 14, 29].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('mf', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Cuerpo · Mente · Vida diaria · Tracker</div>
    <div class="tag" style="top:1080px;font-size:40px;color:#2b2140">Una práctica sencilla para cada día, de la ducha a la comida,<br>con su página para escribir y un tracker de hábito</div></div>`,
  'visualizaciones-hero': `<div class="stage">${L.stars(79, 280, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:820px;top:450px;transform:rotate(8deg);background-image:url(${im('vz', 6)})"></div>
    <div class="pg" style="width:540px;height:764px;left:640px;top:400px;transform:rotate(3deg);background-image:url(${im('vz', 5)})"></div>
    <div class="pg" style="width:640px;height:905px;left:230px;top:330px;transform:rotate(-4deg);background-image:url(${im('vz', 1)})"></div>
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">Viajes <i>interiores</i></div>
    <div class="tag sub" style="top:205px">12 visualizaciones guiadas · 31 páginas</div>
    <div class="badge" style="left:190px;top:1370px">BOSQUE · MAR · JARDÍN · TU YO FUTURO</div></div>`,
  'visualizaciones-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">Cierra los ojos y viaja</div>
    ${[5, 6, 11, 30].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('vz', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Guiones · Dibujos · Preguntas · Tu guion</div>
    <div class="tag" style="top:1080px;font-size:40px;color:#2b2140">Doce viajes guiados para leer o grabar con tu voz,<br>con espacio para dibujar y escribir lo que descubras</div></div>`,
  'bienestar-hero': `<div class="stage">${L.stars(83, 280, 1600, 1600)}
    <div class="pg" style="width:480px;height:679px;left:930px;top:520px;transform:rotate(10deg);background-image:url(${im('mf', 1)})"></div>
    <div class="pg" style="width:500px;height:707px;left:690px;top:470px;transform:rotate(4deg);background-image:url(${im('cm', 1)})"></div>
    <div class="pg" style="width:520px;height:736px;left:420px;top:430px;transform:rotate(-2deg);background-image:url(${im('af', 1)})"></div>
    <div class="pg" style="width:560px;height:792px;left:140px;top:400px;transform:rotate(-8deg);background-image:url(${im('md', 1)})"></div>
    <div class="tag" style="top:90px;font-size:76px;font-weight:300">Pack <i>Bienestar</i></div>
    <div class="tag sub" style="top:205px">Meditaciones · Afirmaciones · Calma · Mindfulness</div>
    <div class="badge" style="left:200px;top:1370px">4 PDF · MÁS DE 120 PÁGINAS · AHORRAS 35 %</div></div>`,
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
