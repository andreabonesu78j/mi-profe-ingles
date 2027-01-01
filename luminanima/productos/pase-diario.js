// Product images for the daily horoscope passes (1200x1200 JPG).
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const { wheel } = require('./astrokit');

const FONT = (f) => 'file://' + path.join(__dirname, 'fonts', f);
const LOGO = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, 'assets', 'logo.png')).toString('base64');

const passes = [
  { file: 'pase-diario-1m', label: '1 mes', price: '2,99 €', sub: '30 días de horóscopo' },
  { file: 'pase-diario-3m', label: '3 meses', price: '7,99 €', sub: '2,66 € al mes' },
  { file: 'pase-diario-12m', label: '1 año', price: '29,90 €', sub: '2,49 € al mes · el mejor precio' },
];

const html = (p) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Manrope;src:url(${FONT('Manrope-VariableFont_wght.woff2')}) format('woff2');font-weight:200 800}
@font-face{font-family:Literata;src:url(${FONT('Literata72pt-Light.woff2')}) format('woff2');font-weight:300}
@font-face{font-family:Literata;src:url(${FONT('Literata72pt-LightItalic.woff2')}) format('woff2');font-weight:300;font-style:italic}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:1200px;font-family:Manrope;color:#f6efe2;background:radial-gradient(circle at 50% 38%,#3b2d5c 0%,#1d1630 62%,#130e20 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;position:relative;overflow:hidden}
.stars{position:absolute;inset:0;background-image:radial-gradient(1.6px 1.6px at 12% 18%,#fff8 50%,transparent 51%),radial-gradient(1.2px 1.2px at 82% 12%,#fff9 50%,transparent 51%),radial-gradient(2px 2px at 70% 78%,#e2c47c 50%,transparent 51%),radial-gradient(1.4px 1.4px at 22% 84%,#fff7 50%,transparent 51%),radial-gradient(1.4px 1.4px at 90% 52%,#fff7 50%,transparent 51%),radial-gradient(1.8px 1.8px at 8% 55%,#e2c47c 50%,transparent 51%)}
.w{width:330px;height:330px;color:#e2c47c;filter:drop-shadow(0 0 40px #e2c47c55)}
.w svg{width:100%;height:100%}
.k{letter-spacing:.32em;text-transform:uppercase;font-size:26px;color:#e2c47c;font-weight:600}
h1{font-family:Literata;font-weight:300;font-size:92px;line-height:1.02;text-align:center}
h1 em{font-style:italic;color:#e2c47c}
.pill{display:flex;align-items:baseline;gap:22px;border:2px solid #e2c47c;border-radius:999px;padding:16px 44px;margin-top:6px}
.pill b{font-family:Literata;font-weight:300;font-size:64px}
.pill span{font-size:34px;font-weight:600;color:#e2c47c}
.sub{font-size:28px;opacity:.85}
.list{font-size:24px;opacity:.75;text-align:center;max-width:900px;line-height:1.5}
.foot{position:absolute;bottom:42px;display:flex;align-items:center;gap:14px;font-size:24px;letter-spacing:.08em;opacity:.9}
.foot img{height:44px}
</style></head><body><div class="stars"></div>
<div class="w">${wheel(330, true)}</div>
<p class="k">Pase · ${p.label}</p>
<h1>Horóscopo <em>diario</em></h1>
<div class="pill"><b>${p.price}</b><span>${p.label}</span></div>
<p class="sub">${p.sub}</p>
<p class="list">Amor · trabajo · dinero · bienestar · tu mejor momento · cristal y afirmación del día</p>
<div class="foot"><img src="${LOGO}" alt=""><span>luminanima.com</span></div>
</body></html>`;

(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1200, height: 1200 }, deviceScaleFactor: 1 });
  for (const p of passes) {
    const tmp = path.join(__dirname, 'out', '_pase.html');
    fs.writeFileSync(tmp, html(p));
    await pg.goto('file://' + tmp, { waitUntil: 'networkidle' });
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: path.join(__dirname, 'out', p.file + '.jpg'), type: 'jpeg', quality: 90 });
    console.log('ok', p.file);
  }
  await b.close();
})();
