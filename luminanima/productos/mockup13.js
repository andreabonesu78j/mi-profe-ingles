// Product images for meditaciones (md-XX), afirmaciones (af-XX) and cristales y velas (cv-XX). pdftoppm -r 110.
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
  'meditaciones-hero': `<div class="stage">${L.stars(61, 280, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:820px;top:450px;transform:rotate(8deg);background-image:url(${im('md', 21)})"></div>
    <div class="pg" style="width:540px;height:764px;left:640px;top:400px;transform:rotate(3deg);background-image:url(${im('md', 8)})"></div>
    <div class="pg" style="width:640px;height:905px;left:230px;top:330px;transform:rotate(-4deg);background-image:url(${im('md', 1)})"></div>
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">Meditaciones <i>guiadas</i></div>
    <div class="tag sub" style="top:205px">Cuaderno imprimible · 31 páginas · 12 guiones</div>
    <div class="badge" style="left:170px;top:1370px">12 MEDITACIONES · RETO 30 DÍAS · DIARIO</div></div>`,
  'meditaciones-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">Medita a tu ritmo</div>
    ${[5, 10, 21, 23].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('md', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Empezar · Guiones · Reto · Diario</div>
    <div class="tag" style="top:1080px;font-size:40px;color:#2b2140">Doce meditaciones escritas para leer o grabar con tu voz,<br>un reto de 30 días y páginas para anotar lo que notas</div></div>`,
  'afirmaciones-hero': `<div class="stage">${L.stars(63, 280, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:820px;top:450px;transform:rotate(8deg);background-image:url(${im('af', 28)})"></div>
    <div class="pg" style="width:540px;height:764px;left:640px;top:400px;transform:rotate(3deg);background-image:url(${im('af', 8)})"></div>
    <div class="pg" style="width:640px;height:905px;left:230px;top:330px;transform:rotate(-4deg);background-image:url(${im('af', 1)})"></div>
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">Diario de <i>Afirmaciones</i></div>
    <div class="tag sub" style="top:205px">PDF imprimible · 32 páginas · 30 días</div>
    <div class="badge" style="left:220px;top:1370px">120 FRASES · 30 DÍAS · 32 TARJETAS</div></div>`,
  'afirmaciones-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">Háblate con más cariño</div>
    ${[5, 8, 20, 28].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('af', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Reglas · 10 temas · Diario · Tarjetas</div>
    <div class="tag" style="top:1080px;font-size:40px;color:#2b2140">Cómo escribir afirmaciones que te creas, 120 frases por temas,<br>un diario de 30 días y tarjetas para recortar</div></div>`,
  'cristales-hero': `<div class="stage">${L.stars(67, 280, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:820px;top:450px;transform:rotate(8deg);background-image:url(${im('cv', 17)})"></div>
    <div class="pg" style="width:540px;height:764px;left:640px;top:400px;transform:rotate(3deg);background-image:url(${im('cv', 6)})"></div>
    <div class="pg" style="width:640px;height:905px;left:230px;top:330px;transform:rotate(-4deg);background-image:url(${im('cv', 1)})"></div>
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">Cristales <i>y Velas</i></div>
    <div class="tag sub" style="top:205px">Guía imprimible · 30 páginas</div>
    <div class="badge" style="left:200px;top:1370px">12 COLORES · 16 CRISTALES · 8 RITUALES</div></div>`,
  'cristales-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">Una llama y una piedra</div>
    ${[6, 10, 17, 26].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('cv', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Colores · Cristales · Rituales · Registro</div>
    <div class="tag" style="top:1080px;font-size:40px;color:#2b2140">El significado tradicional de colores y piedras, seguridad con el fuego,<br>ocho rituales sencillos y páginas para tu registro</div></div>`,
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
