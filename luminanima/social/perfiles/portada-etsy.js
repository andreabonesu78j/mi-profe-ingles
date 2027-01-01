// Portada de Etsy 3360x840 (en móvil Etsy recorta el centro). Uso: node portada-etsy.js
const path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '../..');
const F = (p) => 'file://' + path.join(ROOT, p);
const stars = Array.from({ length: 160 }, (_, i) => {
  const x = (i * 97.3) % 100, y = (i * 61.7 + i * i * 0.13) % 100, s = 1 + (i % 3) * 0.8;
  return `radial-gradient(${s}px ${s}px at ${x.toFixed(2)}% ${y.toFixed(2)}%,#fff${'9a7'[i % 3]} 50%,transparent)`;
}).join(',');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Literata;src:url(${F('productos/fonts/Literata72pt-Light.woff2')});font-weight:300}
@font-face{font-family:Literata;src:url(${F('productos/fonts/Literata72pt-LightItalic.woff2')});font-weight:300;font-style:italic}
@font-face{font-family:Literata;src:url(${F('productos/fonts/Literata72pt-Regular.woff2')});font-weight:400}
@font-face{font-family:Manrope;src:url(${F('productos/fonts/Manrope-VariableFont_wght.woff2')});font-weight:200 800}
*{margin:0;box-sizing:border-box}
body{width:3360px;height:840px;overflow:hidden;color:#f4efe2;font-family:Manrope;position:relative;
 background:radial-gradient(ellipse at 50% 50%,#4a3470 0%,#2b2140 50%,#1c1530 100%)}
.st{position:absolute;inset:0;background-image:${stars}}
.moon{position:absolute;left:50%;top:50%;width:760px;height:760px;margin:-380px 0 0 -380px;border-radius:50%;
 border:2px solid rgba(226,196,124,.18);box-shadow:0 0 0 70px rgba(226,196,124,.04),0 0 0 140px rgba(226,196,124,.025)}
.phases{position:absolute;left:50%;top:690px;transform:translateX(-50%);display:flex;gap:46px}
.ph{width:38px;height:38px;border-radius:50%;background:#e2c47c;opacity:.55}
.safe{position:absolute;left:880px;top:120px;width:1600px;height:540px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.k{font-weight:800;letter-spacing:.32em;font-size:30px;color:#e2c47c;margin-bottom:18px}
h1{font-family:Literata;font-weight:400;font-size:120px;line-height:1.05;letter-spacing:.02em}
h1 i{font-style:italic;font-weight:300;color:#e2c47c}
.sub{margin-top:26px;font-size:36px;font-weight:600;opacity:.92}
.b{margin-top:24px;letter-spacing:.3em;font-size:26px;font-weight:700;color:#e2c47c}
</style></head><body><div class="st"></div><div class="moon"></div>
<div class="phases">${['inset -38px 0 0 0 #1c1530','inset -22px 0 0 0 #1c1530','inset 0 0 0 0 #1c1530','inset 22px 0 0 0 #1c1530','inset 38px 0 0 0 #1c1530'].map(s=>`<div class="ph" style="box-shadow:${s}"></div>`).join('')}</div>
<div class="safe"><div class="k">GUÍAS Y DIARIOS PDF EN ESPAÑOL</div>
<h1>Lumin<i>anima</i></h1>
<div class="sub">Tarot · Rituales lunares · Astrología · Bienestar ✨</div>
<div class="b">DESCARGA INMEDIATA · IMPRIMIBLE</div></div></body></html>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 3360, height: 840 } });
  const fs = require('fs'); const tmp = path.join(__dirname, '.banner.html'); fs.writeFileSync(tmp, html);
  await p.goto('file://' + tmp, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500); fs.unlinkSync(tmp);
  await p.screenshot({ path: path.join(__dirname, 'portada-etsy-3360x840.jpg'), type: 'jpeg', quality: 90 });
  await b.close();
})();
