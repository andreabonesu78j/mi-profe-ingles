// Vídeo vertical para buscar testers de Lumia Tarot (1080x1920, 30 fps), con la voz de out/voz-testers/.
// Uso: node testers.js            → out/testers-lumia.mp4   |  STILLS=1,5,12 node testers.js → capturas
const fs = require('fs');
const path = require('path');
const { spawn, execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..', '..');
const F = (p) => 'file://' + path.join(ROOT, p);
const OUT = path.join(__dirname, 'out');
const FPS = 30, W = 1080, H = 1920;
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


const VOZ = path.join(OUT, 'voz-testers');
const wavDur = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
const lines = fs.readdirSync(VOZ).filter((f) => f.endsWith('.wav')).sort().map((f) => path.join(VOZ, f));
const A = []; let t = 0; for (const l of lines) { A.push(+t.toFixed(2)); t += wavDur(l) + 0.55; }
A.push(+t.toFixed(2)); const E = +(t + 1.2).toFixed(2); A[A.length - 1] = E;
const S = (n) => F('lumia-app/store/capturas/' + n + '.png');
const SHOTS = ['1-hoy', '2-carta-del-dia', '4-lectura', '6-cartas'].map(S);
const js = `function SCENE(t){let h='';const A=${JSON.stringify(A)};const SH=${JSON.stringify(SHOTS)};
  const phone=(img,x,y,w,rot)=>'<div class="ab" style="left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+(w*16/9).toFixed(0)+'px;border-radius:'+(w*.09).toFixed(0)+'px;border:10px solid #0d0a18;background:#000 url('+img+') center/cover;box-shadow:0 40px 90px rgba(0,0,0,.6);transform:rotate('+rot+'deg)"></div>';
  // 0 gancho
  h+=head(t,-1,A[1],'¿Te gusta<br>el <b>tarot</b>?');
  h+=L(vis(t,.4,A[1]),'<div class="ab c" style="top:760px">'+[-14,0,14].map((r,i)=>'<div style="display:inline-block;margin:0 -30px;transform:rotate('+r+'deg) translateY('+(i==1?-30:0)+'px)">'+card(BACK,0,300)+'</div>').join('')+'</div><div class="ab c" style="top:1380px;padding:0 60px;opacity:'+clamp((t-1.6)/.4)+'"><span class="box">Busco <b>12 personas</b> con Android<br>para probar mi app <b>gratis</b></span></div>');
  // 1 la app
  {const a=A[1],b=A[2],o=vis(t,a,b);if(o>0){const k=Math.min(3,Math.floor((t-a)/((b-a)/4)));
    h+=L(o,'<div class="ab c head" style="top:200px">Lumia <b>Tarot</b></div>'+phone(SH[k],250,430,580,0)+'<div class="ab c" style="top:1500px;padding:0 60px"><span class="box">'+['Tu carta del día','Su mensaje para ti','Lectura de 3 cartas','Las 78 cartas explicadas'][k]+'</span></div>');}}
  // 2 dirección
  h+=L(vis(t,A[2],A[3]),'<div class="ab c serif" style="top:640px;font-size:96px;line-height:1.3">Apúntate en<br><span class="gold" style="font-style:italic">luminanima.com/lumia</span></div><div class="ab c note" style="top:1100px">3 pasos · 2 minutos</div>');
  // 3-5 pasos
  const P=[['Únete al grupo','con tu Gmail'],['Pulsa','«Convertirse en tester»'],['Descarga la app','en Google Play']];
  for(let i=0;i<3;i++){const a=A[3+i],b=A[4+i],o=vis(t,a,b,.25);if(o<=0)continue;
    h+=L(o,'<div class="ab c" style="top:520px"><div class="serif gold" style="font-size:300px;line-height:1">'+(i+1)+'</div><div class="serif" style="font-size:92px;margin-top:30px">'+P[i][0]+'</div><div style="padding:40px 60px 0"><span class="box">'+P[i][1]+'</span></div></div>');
    h+='<div class="ab c" style="top:1500px;font-family:Manrope;font-weight:700;font-size:40px;color:#f4efe2">'+[0,1,2].map(j=>'<span style="display:inline-block;width:70px;height:70px;line-height:70px;border-radius:50%;margin:0 14px;'+(j<=i?'background:#e2c47c;color:#1a1330':'border:3px solid #e2c47c;color:#e2c47c')+'">'+(j+1)+'</span>').join('')+'</div>';}
  // 6 catorce días
  h+=L(vis(t,A[6],A[7]),'<div class="ab c" style="top:560px"><div class="serif gold" style="font-size:280px;line-height:1">14</div><div class="serif" style="font-size:100px">días</div><div style="padding:60px 70px 0"><span class="box">Sin desinstalarla<br>y ábrela de vez en cuando</span></div></div>');
  // 7 cierre
  h+=L(vis(t,A[7],A[8]+1),phone(SH[1],330,380,420,-4)+'<div class="ab c" style="top:1200px"><div class="serif" style="font-size:84px">Enlace en mi <span class="gold" style="font-style:italic">perfil</span></div><div class="note" style="margin-top:30px">luminanima.com/lumia</div><div class="serif gold" style="font-size:72px;margin-top:40px">¡Gracias! ✨</div></div>');
  if(t>A[2]&&t<A[7]) h+='<div class="ab c note" style="top:1610px;font-size:34px">luminanima.com/lumia</div>';
  return h}`;
function mixVoice(music, out) {
  const args = ['-y', '-loglevel', 'error', '-i', music];
  lines.forEach((f) => args.push('-i', f));
  const parts = lines.map((_, k) => `[${k + 1}:a]aresample=44100,adelay=${Math.round((A[k] + 0.25) * 1000)}:all=1[v${k}]`);
  const fc = parts.join(';') + `;${lines.map((_, k) => `[v${k}]`).join('')}amix=inputs=${lines.length}:normalize=0,loudnorm=I=-15:TP=-1.5[vo];[0:a]volume=0.4[mu];[mu][vo]amix=inputs=2:normalize=0:duration=first[m]`;
  args.push('-filter_complex', fc, '-map', '[m]', '-c:a', 'aac', '-b:a', '192k', out);
  execFileSync('ffmpeg', args);
}
(async () => {
  const tag = 'testers-lumia', dur = E;
  const html = path.join(OUT, tag + '.html');
  fs.writeFileSync(html, PAGE + '<script>' + js + '</script>');
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.goto('file://' + html); await p.evaluate(() => document.fonts.ready);
  if (process.env.STILLS) {
    for (const x of process.env.STILLS.split(',').map(Number)) {
      await p.evaluate((v) => window.render(v), Math.min(x, dur - .05)); await p.waitForTimeout(200);
      await p.screenshot({ path: path.join(OUT, `${tag}-t${x}.jpg`), type: 'jpeg', quality: 60 });
    }
    await b.close(); console.log('A', A.join(' '), 'dur', dur); return;
  }
  const aac = path.join(OUT, tag + '.m4a'); music(dur, 3, aac);
  const mixed = path.join(OUT, tag + '-mix.m4a'); mixVoice(aac, mixed);
  await p.evaluate(() => window.render(0)); await p.waitForTimeout(800);
  const mp4 = path.join(OUT, tag + '.mp4');
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-i', mixed,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-t', dur.toFixed(2), '-movflags', '+faststart', mp4]);
  for (let i = 0; i < Math.ceil(dur * FPS); i++) {
    await p.evaluate((x) => window.render(x), i / FPS);
    const buf = await p.screenshot({ type: 'jpeg', quality: 90 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r)); await b.close();
  console.log('ok', mp4, dur.toFixed(1) + 's');
})();
