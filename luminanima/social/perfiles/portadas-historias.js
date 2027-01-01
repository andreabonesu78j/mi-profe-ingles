// Portadas de historias destacadas de Instagram (1080x1920; Instagram muestra el círculo central). Uso: node portadas-historias.js
const path = require('path'); const fs = require('fs');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '../..');
const F = (p) => 'file://' + path.join(ROOT, p);
const ITEMS = [['tarot', '🂠', 'Tarot'], ['luna', '☾', 'Luna'], ['rituales', '✦', 'Rituales'], ['guias', '✎', 'Guías'], ['app', '✧', 'App']];
const page = (sym) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Literata;src:url(${F('productos/fonts/Literata72pt-Light.woff2')});font-weight:300}
*{margin:0}body{width:1080px;height:1920px;display:flex;align-items:center;justify-content:center;
background:radial-gradient(circle at 50% 50%,#4a3470 0%,#2b2140 45%,#1c1530 100%)}
.c{width:620px;height:620px;border-radius:50%;border:6px solid #e2c47c;display:flex;align-items:center;justify-content:center;
font-family:Literata,'DejaVu Sans',serif;font-size:300px;color:#e2c47c;line-height:1}</style><div class="c">${sym}</div>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [slug, sym] of ITEMS) {
    await p.setContent(page(sym)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
    await p.screenshot({ path: path.join(__dirname, `destacada-${slug}.jpg`), type: 'jpeg', quality: 92 });
  }
  await b.close(); console.log('ok');
})();
