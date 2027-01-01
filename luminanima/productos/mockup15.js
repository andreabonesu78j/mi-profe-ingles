// Product images for the astrology guides: signos (sg-XX), carta natal (cn-XX), agenda 2027 (ag-XX) and the astrology pack. pdftoppm -r 110.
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
  'signos-hero': `<div class="stage">${L.stars(91, 280, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:820px;top:450px;transform:rotate(8deg);background-image:url(${im('sg', 25)})"></div>
    <div class="pg" style="width:540px;height:764px;left:640px;top:400px;transform:rotate(3deg);background-image:url(${im('sg', 9)})"></div>
    <div class="pg" style="width:640px;height:905px;left:230px;top:330px;transform:rotate(-4deg);background-image:url(${im('sg', 1)})"></div>
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">Los 12 signos <i>del zodiaco</i></div>
    <div class="tag sub" style="top:205px">Guía ilustrada · 36 páginas</div>
    <div class="badge" style="left:150px;top:1370px">PERSONALIDAD · AMOR · TRABAJO · RITUALES</div></div>`,
  'signos-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">Conócete, y entiende a quien quieres</div>
    ${[5, 9, 10, 34].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('sg', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Elementos · Signos · Rituales · Relaciones</div>
    <div class="tag" style="top:1080px;font-size:40px;color:#2b2140">Dos páginas para cada signo: su luz y su sombra, el amor, el trabajo,<br>una afirmación, un ritual y una pregunta para tu diario</div></div>`,
  'carta-hero': `<div class="stage">${L.stars(93, 280, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:820px;top:450px;transform:rotate(8deg);background-image:url(${im('cn', 9)})"></div>
    <div class="pg" style="width:540px;height:764px;left:640px;top:400px;transform:rotate(3deg);background-image:url(${im('cn', 6)})"></div>
    <div class="pg" style="width:640px;height:905px;left:230px;top:330px;transform:rotate(-4deg);background-image:url(${im('cn', 1)})"></div>
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">Cuaderno de tu <i>carta natal</i></div>
    <div class="tag sub" style="top:205px">Cuaderno imprimible · 30 páginas</div>
    <div class="badge" style="left:200px;top:1370px">PLANETAS · CASAS · ASPECTOS · FICHAS</div></div>`,
  'carta-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">Aprende a leer tu cielo</div>
    ${[5, 7, 9, 25].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('cn', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Tus datos · Pilares · Planetas · Casas</div>
    <div class="tag" style="top:1080px;font-size:40px;color:#2b2140">Explicaciones sencillas y fichas para rellenar con tu carta:<br>Sol, Luna, ascendente, planetas, casas, aspectos y elementos</div></div>`,
  'agenda-hero': `<div class="stage">${L.stars(95, 280, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:820px;top:450px;transform:rotate(8deg);background-image:url(${im('ag', 24)})"></div>
    <div class="pg" style="width:540px;height:764px;left:640px;top:400px;transform:rotate(3deg);background-image:url(${im('ag', 9)})"></div>
    <div class="pg" style="width:640px;height:905px;left:230px;top:330px;transform:rotate(-4deg);background-image:url(${im('ag', 1)})"></div>
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">Agenda astrológica <i>2027</i></div>
    <div class="tag sub" style="top:205px">Agenda imprimible · 46 páginas</div>
    <div class="badge" style="left:170px;top:1370px">ECLIPSES · LUNAS · MERCURIO RETRÓGRADO</div></div>`,
  'agenda-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">Vive el año al ritmo del cielo</div>
    ${[5, 6, 24, 25].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('ag', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Calendario · Lunas · Eclipses · Diario</div>
    <div class="tag" style="top:1080px;font-size:40px;color:#2b2140">Las 25 lunas con su signo, los 5 eclipses y los retrógrados,<br>con horas de España y México y páginas para tus intenciones</div></div>`,
  'astro-pack-hero': `<div class="stage">${L.stars(97, 280, 1600, 1600)}
    <div class="pg" style="width:520px;height:736px;left:860px;top:480px;transform:rotate(9deg);background-image:url(${im('ag', 1)})"></div>
    <div class="pg" style="width:540px;height:764px;left:540px;top:440px;transform:rotate(1deg);background-image:url(${im('cn', 1)})"></div>
    <div class="pg" style="width:580px;height:820px;left:180px;top:400px;transform:rotate(-7deg);background-image:url(${im('sg', 1)})"></div>
    <div class="tag" style="top:90px;font-size:76px;font-weight:300">Pack <i>Astrología</i></div>
    <div class="tag sub" style="top:205px">12 signos · Carta natal · Agenda 2027</div>
    <div class="badge" style="left:230px;top:1370px">3 PDF · 112 PÁGINAS · AHORRAS 28 %</div></div>`,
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
