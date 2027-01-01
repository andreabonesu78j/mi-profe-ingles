// Shorts sin voz (1080x1920, 30 fps) con texto en pantalla y música ambiental propia.
// Uso: node mudos.js [n]   → out/mudo-NN.mp4  (datos en shorts-mudos.json)
// Cartas: Pamela Colman Smith (1909), dominio público. Música: sintetizada aquí con ffmpeg.
const fs = require('fs');
const path = require('path');
const { spawn, execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..', '..');
const F = (p) => 'file://' + path.join(ROOT, p);
const OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const FPS = 30, W = 1080, H = 1920;
const DATA = require('./shorts-mudos.json');
const CARDS = Object.fromEntries(require('../../luna-cards/cards.json').cards.map((c) => [c.slug, c]));
const cardImg = (s) => F('luna-cards/' + CARDS[s].file);
const cardName = (s) => CARDS[s].name_es;

// Música: acorde suave con vibrato lento, reverberación y fundidos. Varía el tono con el número del vídeo.
function music(dur, n, file) {
  const roots = [220, 196, 246.94, 207.65, 233.08, 185];
  const r = roots[n % roots.length];
  const f = [r, r * 1.25, r * 1.5, r * 1.875, r * 0.5];
  const expr = f.map((x, i) => `${(i === 4 ? 0.07 : 0.045).toFixed(3)}*sin(2*PI*${x.toFixed(2)}*t)*(0.55+0.45*sin(2*PI*${(0.07 + i * 0.023).toFixed(3)}*t+${i}))`).join('+');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', `aevalsrc='${expr}':s=44100:d=${dur.toFixed(2)}`,
    '-af', `lowpass=f=1800,aecho=0.8:0.85:700|1100:0.35|0.25,volume=1.6,afade=t=in:d=1.5,afade=t=out:st=${(dur - 2).toFixed(2)}:d=2`,
    '-c:a', 'aac', '-b:a', '160k', file]);
}

const PAGE = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Literata;src:url(${F('productos/fonts/Literata72pt-Light.woff2')});font-weight:300}
@font-face{font-family:Literata;src:url(${F('productos/fonts/Literata72pt-LightItalic.woff2')});font-weight:300;font-style:italic}
@font-face{font-family:Literata;src:url(${F('productos/fonts/Literata72pt-Regular.woff2')});font-weight:400}
@font-face{font-family:Manrope;src:url(${F('productos/fonts/Manrope-VariableFont_wght.woff2')});font-weight:200 800}
html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden;background:#17112a}
#st{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 38%,#4a3a73 0%,#2b2140 52%,#140f25 100%);overflow:hidden}
.ab{position:absolute}.c{left:0;right:0;text-align:center}
.head{top:230px;font-family:Manrope;font-weight:800;font-size:64px;letter-spacing:.03em;color:#f4efe2;text-transform:uppercase;line-height:1.15;padding:0 80px;text-shadow:0 4px 24px rgba(0,0,0,.5)}
.head b{color:#e2c47c}
.serif{font-family:Literata;font-weight:300;color:#f4efe2}
.gold{color:#e2c47c}
.box{display:inline-block;background:rgba(20,15,37,.8);border:3px solid #d6af5b;border-radius:24px;padding:22px 34px;font-family:Manrope;font-weight:700;font-size:56px;line-height:1.25;color:#fff}
.box b{color:#e2c47c}
.note{font-family:Manrope;font-weight:600;font-size:32px;color:#e2c47c;opacity:.9;padding:0 90px}
.brand{bottom:150px;font-family:Manrope;font-weight:600;font-size:30px;letter-spacing:.18em;color:#e2c47c}
.card{border-radius:22px;background-size:cover;background-position:center;box-shadow:0 30px 70px rgba(0,0,0,.55)}
.mock{border-radius:28px;background-size:cover;background-position:center;box-shadow:0 40px 90px rgba(0,0,0,.6)}
</style><div id="st"></div><script>
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const ease=(x)=>{x=clamp(x);return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
const vis=(t,a,b,d=.35)=>clamp(Math.min((t-a)/d,(b-t)/d));
let STARS='';(()=>{let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<160;i++){const x=r()*${W},y=r()*${H},z=r()*2.4+.6,p=r()*6.28;STARS+=x.toFixed(0)+','+y.toFixed(0)+','+z.toFixed(1)+','+p.toFixed(2)+';'}})();
function stars(t){return STARS.split(';').filter(Boolean).map(q=>{const [x,y,z,p]=q.split(',').map(Number);const o=.35+.45*Math.sin(t*1.6+p);return '<div class="ab" style="left:'+x+'px;top:'+y+'px;width:'+z+'px;height:'+z+'px;border-radius:50%;background:#f4efe2;opacity:'+o.toFixed(2)+'"></div>'}).join('')}
function L(o,html){return o<=0?'':'<div class="ab" style="inset:0;opacity:'+o.toFixed(3)+'">'+html+'</div>'}
const BACK='${F('luna-cards/img/reverso.webp')}';
function card(img,flip,w){const a=clamp(flip)*180;const front=a>90;return '<div class="card" style="width:'+w+'px;height:'+(w*12/7).toFixed(0)+'px;transform:perspective(1400px) rotateY('+(front?a-180:a)+'deg);background-image:url('+(front?img:BACK)+')"></div>'}
function head(t,a,b,txt){const o=vis(t,a,b,.3);return o<=0?'':'<div class="ab c head" style="opacity:'+o+';transform:translateY('+((1-o)*20).toFixed(0)+'px)">'+txt+'</div>'}
window.render=(t)=>{document.getElementById('st').innerHTML=stars(t)+SCENE(t)+'<div class="ab c brand">LUMINANIMA.COM</div>'};
</script>`;

// CTA final común: portada del producto + texto.
const ctaJS = (a, E, d) => `
  h+=L(vis(t,${a},${E}+1),'<div class="ab" style="left:140px;top:520px;width:800px;height:800px" ><div class="mock" style="width:100%;height:100%;background-image:url(${F('social/mudos/img/' + d.producto + '.jpg')});transform:scale('+(1+.02*(t-${a}))+')"></div></div>');
  h+=head(t,${a},${E}+1,'${d.cta}<br><b>enlace en mi perfil</b>');`;

// Duración de cada tramo: con voz (VOZ=1) se alarga lo necesario para que quepa su frase.
const VOZ = process.env.VOZ ? path.join(OUT, 'voz') : null;
const wavDur = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
function timeline(d, mins) {
  const lines = VOZ ? mins.map((_, k) => k < mins.length - 1 ? path.join(VOZ, `${String(d.n).padStart(2, '0')}-${String(k).padStart(2, '0')}.wav`) : path.join(VOZ, '00-00.wav')) : [];
  const dur = mins.map((m, k) => VOZ ? Math.max(m, wavDur(lines[k]) + 0.75) : m);
  const A = []; let t = 0; for (const x of dur) { A.push(+t.toFixed(2)); t += x; }
  return { A, E: +t.toFixed(2), lines };
}

function scene(d) {
  if (d.tipo === 'elige') {
    const { A, E, lines } = timeline(d, [5.2, 4.6, 4.6, 4.6, 1.8, 3.6]);
    const T1 = A[1], T0 = +(T1 * 0.55).toFixed(2), END = A[4];
    const js = `function SCENE(t){let h='';const A=${JSON.stringify(A)};
      const C=${JSON.stringify(d.cartas.map((s) => [cardImg(s), cardName(s)]))};const M=${JSON.stringify(d.mensajes)};
      h+=L(vis(t,-1,${T1}+.2),C.map((c,i)=>{const app=clamp((t-.2-i*.25)/.45);const fy=Math.sin(t*1.6+i)*14;return '<div class="ab" style="left:'+(70+i*330)+'px;top:'+(620+fy+(1-app)*60)+'px;opacity:'+app+'">'+card(c[0],0,280)+'<div class="serif gold" style="text-align:center;font-size:110px;margin-top:20px">'+(i+1)+'</div></div>'}).join(''));
      h+=head(t,-1,${T0},${JSON.stringify(d.titulo)});
      h+=head(t,${T0},${T1},'Elige: <b>1, 2 o 3</b><br><span style=\\'font-size:44px\\'>pausa el vídeo</span>');
      for(let i=0;i<3;i++){const a=A[i+1],b=A[i+2];const fl=clamp((t-a-.2)/.8);
        h+=L(vis(t,a,b),'<div class="ab c" style="top:420px"><div style="display:inline-block">'+card(C[i][0],fl,360)+'</div><div class="serif" style="font-size:72px;margin-top:26px"><span class="gold">'+(i+1)+' ·</span> '+C[i][1]+'</div></div><div class="ab c" style="top:1330px;padding:0 70px;opacity:'+clamp((t-a-1)/.4)+'"><span class="box">'+M[i]+'</span></div>');}
      h+=head(t,${END},${A[5]},'¿Qué carta<br><b>te salió?</b> 👇');
      ${ctaJS(A[5], E, d)}
      return h}`;
    return { js, dur: E, A, lines };
  }
  if (d.tipo === 'lista') {
    const hasCard = typeof d.items[0][1] === 'string' && CARDS[d.items[0][1]];
    const STEP = hasCard ? 2.1 : 3.6, n = d.items.length;
    const { A, E, lines } = timeline(d, [2.6, ...d.items.map(() => STEP), 2.6, 3.4]);
    const T0 = A[1], END = A[n + 1];
    const items = d.items.map((x) => hasCard ? [x[0], cardImg(x[1]), cardName(x[1])] : x);
    const js = `function SCENE(t){let h='';const A=${JSON.stringify(A)};const I=${JSON.stringify(items)};
      h+=head(t,-1,${END}+.2,${JSON.stringify(d.titulo)});
      h+=L(vis(t,.3,${T0}),'<div class="ab c serif gold" style="top:760px;font-size:120px;font-style:italic">${hasCard ? '¿Cuál eres tú?' : '¿Y tú?'}</div>');
      for(let i=0;i<I.length;i++){const a=A[i+1],b=A[i+2];const o=vis(t,a,b,.25);if(o<=0)continue;
        ${hasCard
          ? `const fl=clamp((t-a)/.6);h+=L(o,'<div class="ab c" style="top:560px"><div class="serif" style="font-size:96px;margin-bottom:26px">'+I[i][0]+'</div><div style="display:inline-block">'+card(I[i][1],fl,330)+'</div><div class="serif gold" style="font-size:66px;margin-top:22px;font-style:italic">'+I[i][2]+'</div></div>');`
          : `h+=L(o,'<div class="ab c" style="top:620px"><div class="serif" style="font-size:130px">'+I[i][0]+'</div><div style="font-family:Manrope;font-weight:700;font-size:40px;color:#e2c47c;letter-spacing:.06em;margin:10px 0 70px">'+I[i][1]+'</div><div style="padding:0 70px"><span class="box">'+I[i][2]+'</span></div></div>');`}
      }
      ${d.nota ? `h+=L(vis(t,.3,${END}),'<div class="ab c note" style="top:1480px">${d.nota}</div>');` : ''}
      h+=L(vis(t,${END},${A[n + 2]}),'<div class="ab c serif" style="top:700px;font-size:120px;line-height:1.2">${d.final.replace('<b>', '<span class="gold" style="font-style:italic">').replace('</b>', '</span>')}</div>');
      ${ctaJS(A[n + 2], E, d)}
      return h}`;
    return { js, dur: E, A, lines };
  }
  // diario
  const { A, E, lines } = timeline(d, [3.2, 3.8, 3.8, 3.8, 2.6, 3.4]);
  const T0 = A[1], END = A[4];
  const js = `function SCENE(t){let h='';const A=${JSON.stringify(A)};const P=${JSON.stringify(d.preguntas)};
    h+=head(t,-1,${END}+.2,${JSON.stringify(d.titulo)});
    const big=t<${T0};const fl=clamp((t-1)/.8);const w=big?380:220;
    h+=L(vis(t,-1,${END}+.2),'<div class="ab c" style="top:'+(big?560:500)+'px"><div style="display:inline-block">'+card(${JSON.stringify(cardImg(d.carta))},fl,w)+'</div><div class="serif gold" style="font-size:'+(big?70:48)+'px;font-style:italic;margin-top:18px">${cardName(d.carta)}</div></div>');
    for(let i=0;i<3;i++){const a=A[i+1],b=A[i+2];const o=vis(t,a,b,.3);if(o<=0)continue;
      h+=L(o,'<div class="ab c" style="top:1040px"><div class="serif gold" style="font-size:120px;line-height:1">'+(i+1)+'</div><div style="padding:30px 70px 0"><span class="box">'+P[i]+'</span></div></div>');}
    ${d.nota ? `h+=L(vis(t,.3,${END}),'<div class="ab c note" style="top:1530px">${d.nota}</div>');` : ''}
    h+=L(vis(t,${END},${A[5]}),'<div class="ab c serif" style="top:700px;font-size:110px;line-height:1.2">Guárdalo y<br><i class="gold">escríbelo esta noche</i> ✍️</div>');
    ${ctaJS(A[5], E, d)}
    return h}`;
  return { js, dur: E, A, lines };
}

// Voz encima de la música: cada frase empieza 0,25 s después de su tramo; música más baja.
// Efectos de sonido (SFX=1): kit de social/sfx/kit (Earshot y Openverse CC0), colocados en los cambios de escena.
const SFXDIR = path.join(__dirname, '..', 'sfx', 'kit');
function sfxEvents(d, A) {
  if (!process.env.SFX) return [];
  const ev = [], n = A.length;
  for (let k = 1; k < n - 1; k++) ev.push(['whoosh.wav', A[k] - 0.12, 0.5]);       // cambio de escena
  if (d.tipo === 'elige') { ev.push(['sparkle.wav', 0.25, 0.35]); for (let k = 1; k <= 3; k++) ev.push(['carta.wav', A[k] + 0.55, 0.8]); }
  if (d.tipo === 'lista') for (let k = 1; k < n - 2; k++) ev.push(['carta.wav', A[k] + 0.3, 0.6]);
  if (d.tipo === 'diario') ev.push(['carta.wav', 1.4, 0.8]);
  ev.push(['campana.wav', A[n - 1] + 0.1, 0.45]);                                      // llamada final
  return ev.filter((e) => e[1] >= 0);
}
function mixVoice(music, A, lines, out, ev = []) {
  const args = ['-y', '-loglevel', 'error', '-i', music];
  lines.forEach((f) => args.push('-i', f));
  ev.forEach((e) => args.push('-i', path.join(SFXDIR, e[0])));
  const parts = lines.map((_, k) => `[${k + 1}:a]aresample=44100,adelay=${Math.round((A[k] + 0.25) * 1000)}:all=1[v${k}]`);
  const L = lines.length;
  const sp = ev.map((e, j) => `[${L + 1 + j}:a]aresample=44100,aformat=channel_layouts=stereo,volume=${e[2]},adelay=${Math.round(e[1] * 1000)}:all=1[s${j}]`);
  const sfx = ev.length ? ';' + sp.join(';') + `;${ev.map((_, j) => `[s${j}]`).join('')}amix=inputs=${ev.length}:normalize=0[fx]` : '';
  const fc = parts.join(';') + sfx + `;${lines.map((_, k) => `[v${k}]`).join('')}amix=inputs=${lines.length}:normalize=0,loudnorm=I=-15:TP=-1.5[vo];[0:a]volume=0.45[mu];[mu][vo]${ev.length ? '[fx]' : ''}amix=inputs=${ev.length ? 3 : 2}:normalize=0:duration=first,loudnorm=I=-14:TP=-2:LRA=11,alimiter=limit=0.79:level=false[m]`;
  args.push('-filter_complex', fc, '-map', '[m]', '-c:a', 'aac', '-b:a', '192k', out);
  execFileSync('ffmpeg', args);
}

async function make(d) {
  const tag = 'mudo-' + String(d.n).padStart(2, '0');
  const { js, dur, A, lines } = scene(d);
  const html = path.join(OUT, tag + '.html');
  fs.writeFileSync(html, PAGE + '<script>' + js + '</script>');
  const aac = path.join(OUT, tag + '.m4a');
  music(dur, d.n, aac);
  if (VOZ) { const mixed = path.join(OUT, tag + '-voz.m4a'); mixVoice(aac, A, lines, mixed, sfxEvents(d, A)); fs.renameSync(mixed, aac); }
  if (process.env.STILLS) {
    const { chromium } = require('playwright');
    const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
    await p.goto('file://' + html); await p.evaluate(() => document.fonts.ready);
    for (const t of process.env.STILLS.split(',').map(Number)) {
      await p.evaluate((x) => window.render(x), Math.min(t, dur - .05)); await p.waitForTimeout(150);
      await p.screenshot({ path: path.join(OUT, `${tag}-t${t}.jpg`), type: 'jpeg', quality: 70 });
    }
    await b.close(); console.log('stills', tag, dur.toFixed(1)); return;
  }
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.goto('file://' + html);
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => window.render(0));
  await p.waitForTimeout(800);
  const mp4 = path.join(OUT, tag + (VOZ ? '-voz' : '') + (process.env.SFX ? '-sfx' : '') + '.mp4');
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-i', aac,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-t', dur.toFixed(2), '-movflags', '+faststart', mp4]);
  const frames = Math.ceil(dur * FPS);
  for (let i = 0; i < frames; i++) {
    await p.evaluate((t) => window.render(t), i / FPS);
    const buf = await p.screenshot({ type: 'jpeg', quality: 90 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
  await b.close();
  console.log('ok', mp4, dur.toFixed(1) + 's');
}

(async () => {
  const which = process.argv[2] ? DATA.filter((d) => d.n === Number(process.argv[2])) : DATA;
  for (const d of which) await make(d);
})();
