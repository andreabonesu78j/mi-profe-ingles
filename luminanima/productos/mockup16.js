// Product images for the horoscope guides: horóscopo 2027 (h7-XX), Mercurio retrógrado (mr-XX), compatibilidad (cs-XX). pdftoppm -r 110.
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
  'horo2027-hero': `<div class="stage">${L.stars(101, 280, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:820px;top:450px;transform:rotate(8deg);background-image:url(${im('h7', 8)})"></div>
    <div class="pg" style="width:540px;height:764px;left:640px;top:400px;transform:rotate(3deg);background-image:url(${im('h7', 6)})"></div>
    <div class="pg" style="width:640px;height:905px;left:230px;top:330px;transform:rotate(-4deg);background-image:url(${im('h7', 1)})"></div>
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">Horóscopo <i>2027</i></div>
    <div class="tag sub" style="top:205px">Guía anual · 45 páginas</div>
    <div class="badge" style="left:150px;top:1370px">LOS 12 SIGNOS · MES A MES · FECHAS CLAVE</div></div>`,
  'horo2027-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">Tu año, signo por signo</div>
    ${[3, 6, 7, 8].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('h7', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Año · Amor · Trabajo · Bienestar · Mes a mes</div>
    <div class="tag" style="top:1080px;font-size:40px;color:#2b2140">Tres páginas para cada signo: el año, el amor, el trabajo, el bienestar,<br>tus mejores meses y una tabla mes a mes con lunas y eclipses</div></div>`,
  'mercurio-hero': `<div class="stage">${L.stars(103, 280, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:820px;top:450px;transform:rotate(8deg);background-image:url(${im('mr', 7)})"></div>
    <div class="pg" style="width:540px;height:764px;left:640px;top:400px;transform:rotate(3deg);background-image:url(${im('mr', 8)})"></div>
    <div class="pg" style="width:640px;height:905px;left:230px;top:330px;transform:rotate(-4deg);background-image:url(${im('mr', 1)})"></div>
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">Mercurio retrógrado <i>2027</i></div>
    <div class="tag sub" style="top:205px">Guía práctica · 16 páginas</div>
    <div class="badge" style="left:170px;top:1370px">LOS 3 PERIODOS · SIGNO A SIGNO · RITUALES</div></div>`,
  'mercurio-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">Revisa, repara, retoma</div>
    ${[3, 4, 7, 8].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('mr', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Fechas · Lista práctica · Rituales · Diario</div>
    <div class="tag" style="top:1080px;font-size:40px;color:#2b2140">Las fechas exactas de 2027 con horas de España y México,<br>qué revisar en cada periodo y cómo lo vive cada signo</div></div>`,
  'compat-hero': `<div class="stage">${L.stars(105, 280, 1600, 1600)}
    <div class="pg" style="width:540px;height:764px;left:820px;top:450px;transform:rotate(8deg);background-image:url(${im('cs', 6)})"></div>
    <div class="pg" style="width:540px;height:764px;left:640px;top:400px;transform:rotate(3deg);background-image:url(${im('cs', 3)})"></div>
    <div class="pg" style="width:640px;height:905px;left:230px;top:330px;transform:rotate(-4deg);background-image:url(${im('cs', 1)})"></div>
    <div class="tag" style="top:90px;font-size:72px;font-weight:300">Compatibilidad <i>entre signos</i></div>
    <div class="tag sub" style="top:205px">Guía ilustrada · 35 páginas</div>
    <div class="badge" style="left:300px;top:1370px">LAS 78 PAREJAS DEL ZODIACO</div></div>`,
  'compat-dentro': `<div class="stage light">
    <div class="tag" style="top:70px;font-size:60px">Lo que os une y lo que os reta</div>
    ${[3, 4, 6, 33].map((n, i) => `<div class="pg" style="width:330px;height:467px;left:${90 + i * 360}px;top:420px;background-image:url(${im('cs', n)});box-shadow:0 20px 40px rgba(43,33,64,.25)"></div>`).join('')}
    <div class="tag sub" style="top:960px;letter-spacing:.12em">Índice · Elementos · 78 parejas · Para escribir juntos</div>
    <div class="tag" style="top:1080px;font-size:40px;color:#2b2140">Para cada pareja de signos: lo que os une, vuestro reto,<br>un plan para compartir y la clave para entenderos</div></div>`,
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
