// Pines de Pinterest 1000x1500 a partir de los mockups de producto.
// Uso: node pines.js [pines-lote02.json]   (salida en out/<prefijo>-NN.jpg)
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '../..');
const F = (p) => 'file://' + path.join(ROOT, p);
const OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });

const SRC = process.argv[2] || 'pines.json';
const PRE = SRC === 'pines.json' ? 'pin' : SRC.replace('.json', '');
const PINES = require('./' + SRC);

const html = (p) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Literata;src:url(${F('productos/fonts/Literata72pt-Light.woff2')});font-weight:300}
@font-face{font-family:Literata;src:url(${F('productos/fonts/Literata72pt-LightItalic.woff2')});font-weight:300;font-style:italic}
@font-face{font-family:Literata;src:url(${F('productos/fonts/Literata72pt-Regular.woff2')});font-weight:400}
@font-face{font-family:Manrope;src:url(${F('productos/fonts/Manrope-VariableFont_wght.woff2')});font-weight:200 800}
*{margin:0;box-sizing:border-box}
body{width:1000px;height:1500px;overflow:hidden;color:#f4efe2;font-family:Manrope;
 background:radial-gradient(ellipse at 50% 38%,#4a3470 0%,#2b2140 55%,#1c1530 100%);position:relative}
.st{position:absolute;inset:0;background-image:radial-gradient(1.5px 1.5px at 12% 20%,#fff8 50%,transparent),radial-gradient(1.5px 1.5px at 82% 12%,#fff8 50%,transparent),radial-gradient(1px 1px at 70% 40%,#fff6 50%,transparent),radial-gradient(1.5px 1.5px at 25% 62%,#fff5 50%,transparent),radial-gradient(1px 1px at 90% 70%,#fff7 50%,transparent),radial-gradient(1.5px 1.5px at 8% 88%,#fff6 50%,transparent),radial-gradient(1px 1px at 55% 92%,#fff5 50%,transparent)}
.k{position:absolute;top:78px;left:0;right:0;text-align:center;font-weight:800;letter-spacing:.2em;font-size:26px;color:#e2c47c}
h1{position:absolute;top:126px;left:60px;right:60px;text-align:center;font-family:Literata;font-weight:400;font-size:${p.size || 74}px;line-height:1.12}
h1 i{font-style:italic;font-weight:300;color:#e2c47c}
.img{position:absolute;left:70px;right:70px;top:${p.imgTop || 430}px;height:860px;border-radius:28px;overflow:hidden;box-shadow:0 40px 90px rgba(0,0,0,.5);background:url(${F('productos/out/' + p.img)}) center/cover}
.cta{position:absolute;bottom:110px;left:0;right:0;text-align:center}
.cta span{display:inline-block;background:#e2c47c;color:#2b2140;font-weight:800;font-size:32px;padding:18px 38px;border-radius:999px}
.b{position:absolute;bottom:50px;left:0;right:0;text-align:center;letter-spacing:.3em;font-size:22px;font-weight:700;color:#e2c47c}
</style></head><body><div class="st"></div>
<div class="k">${p.kicker}</div><h1>${p.h1}</h1><div class="img"></div>
<div class="cta"><span>${p.cta}</span></div><div class="b">LUMINANIMA.COM</div></body></html>`;

(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1000, height: 1500 } });
  for (const [i, p] of PINES.entries()) {
    const f = path.join(OUT, `${PRE}-${String(i + 1).padStart(2, '0')}.html`);
    fs.writeFileSync(f, html(p));
    await pg.goto('file://' + f);
    await pg.evaluate(() => document.fonts.ready);
    await pg.waitForTimeout(150);
    await pg.screenshot({ path: f.replace('.html', '.jpg'), type: 'jpeg', quality: 90 });
  }
  await b.close();
  console.log('ok', PINES.length);
})();
