// Monta los vídeos verticales (1080x1920, 30 fps) con la voz de Andrea.
// Uso: node render.js [n]            → lote 1: social/video/out/lote01-vN.mp4
//      LOTE=2 node render.js [n]     → lote 2: voces-lote02.json, voz/lote02/vN.mp3, scenes-lote02.js
// Imágenes propias: cartas de Pamela Colman Smith (1909, dominio público), mockups de las guías.
const fs = require('fs');
const path = require('path');
const { execFileSync, spawn } = require('child_process');

const ROOT = path.join(__dirname, '..', '..');
const LOTE = Number(process.env.LOTE || 1);
const TAG = 'lote' + String(LOTE).padStart(2, '0');
const VOZ = LOTE === 1 ? path.join(__dirname, '..', 'voz') : path.join(__dirname, '..', 'voz', TAG);
const OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const F = (p) => 'file://' + path.join(ROOT, p);
const FPS = 30, W = 1080, H = 1920;
const SCRIPTS = JSON.parse(fs.readFileSync(path.join(__dirname, LOTE === 1 ? 'voces.json' : `voces-${TAG}.json`), 'utf8'));

function duration(mp3) {
  return parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3]).toString());
}
function silences(mp3) {
  const r = require('child_process').spawnSync('ffmpeg', ['-hide_banner', '-i', mp3, '-af', 'silencedetect=n=-35dB:d=0.18', '-f', 'null', '-'], { encoding: 'utf8' });
  return [...r.stderr.matchAll(/silence_end: ([0-9.]+) \| silence_duration: ([0-9.]+)/g)].map((m) => ({ t: parseFloat(m[1]), d: parseFloat(m[2]) }));
}
// Frases (por . ? y :) alineadas con las pausas reales de la voz; subtítulos de 2-4 palabras.
// Cortes de frase revisados a mano contra las pausas de cada audio (segundos).
const MANUAL = {
  1: [0, 5.16, 10.04, 12.61, 20.67, 24.39, 27.09, 29.08],
  2: [0, 6.94, 8.99, 14.05, 17.75, 22.0],
  3: [0, 3.68, 8.13, 13.97, 17.55, 22.53, 25.10, 31.22, 34.98, 37.89],
  4: [0, 3.80, 7.80, 8.63, 10.52, 13.70, 15.81, 20.26, 22.45, 26.16, 28.5],
  5: [0, 2.86, 5.14, 8.25, 11.60, 14.34, 18.54, 21.12, 22.91],
};
const MANUAL2 = {
  2: [0, 3.03, 5.67, 9.84, 10.64, 11.65, 12.69, 15.06, 19.72, 24.94],
  4: [0, 4.11, 4.91, 6.96, 11.31, 13.47, 17.39, 20.19, 23.01, 25.29],
  6: [0, 2.77, 4.45, 7.31, 10.13, 12.85, 15.78, 17.54, 19.30, 22.61, 27.01],
};
const MANUAL3 = {
  5: [0, 2.50, 5.94, 8.39, 12.43, 14.69, 18.59, 20.77, 23.55, 25.80],
};
function timing(text, mp3, n) {
  const dur = duration(mp3), sil = silences(mp3);
  const sents = text.match(/[^.?]+[.?]+/g).map((s) => s.trim());
  const total = sents.join(' ').length;
  // Elegimos, entre las pausas reales, las que mejor separan las frases (programación dinámica:
  // cerca de la posición estimada por caracteres y, a ser posible, pausas largas).
  const est = []; let acc = 0;
  for (let i = 0; i < sents.length - 1; i++) { acc += sents[i].length + 1; est.push((acc / total) * dur); }
  const k = est.length, m = sil.length, INF = 1e9;
  const cost = (i, j) => 0.4 * Math.abs(sil[j].t - est[i]) - 4 * Math.min(sil[j].d, 0.8);
  const D = Array.from({ length: k }, () => new Array(m).fill(INF)), Pv = Array.from({ length: k }, () => new Array(m).fill(-1));
  for (let j = 0; j < m; j++) D[0][j] = cost(0, j);
  for (let i = 1; i < k; i++) for (let j = 0; j < m; j++) for (let q = 0; q < j; q++) {
    const v = D[i - 1][q] + cost(i, j); if (v < D[i][j]) { D[i][j] = v; Pv[i][j] = q; } }
  let j = 0; for (let q = 1; q < m; q++) if (D[k - 1][q] < D[k - 1][j]) j = q;
  const pick = []; for (let i = k - 1; i >= 0; i--) { pick.unshift(sil[j].t - 0.08); j = Pv[i][j]; }
  let S = [0, ...pick];
  const MAN = LOTE === 1 ? MANUAL : LOTE === 2 ? MANUAL2 : LOTE === 3 ? MANUAL3 : {};
  if (MAN[n] && MAN[n].length === sents.length) S = MAN[n].map((x, i) => (i ? x - 0.08 : 0));
  S.push(dur);
  const chunks = [];
  sents.forEach((s, i) => {
    const words = s.split(/\s+/);
    const groups = [];
    let g = [];
    words.forEach((w) => {
      g.push(w);
      if (g.length >= 4 || (g.length >= 2 && /[,:;]$/.test(w))) { groups.push(g.join(' ')); g = []; }
    });
    if (g.length) groups.push(g.join(' '));
    const len = groups.reduce((a, x) => a + x.length, 0);
    let t = S[i];
    const span = S[i + 1] - S[i] - 0.1;
    groups.forEach((x) => { const d = (x.length / len) * span; chunks.push({ t0: t, t1: t + d, text: x }); t += d; });
  });
  return { dur, S, sents, chunks };
}

const PAGE = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Literata;src:url(${F('productos/fonts/Literata72pt-Light.woff2')});font-weight:300}
@font-face{font-family:Literata;src:url(${F('productos/fonts/Literata72pt-LightItalic.woff2')});font-weight:300;font-style:italic}
@font-face{font-family:Literata;src:url(${F('productos/fonts/Literata72pt-Regular.woff2')});font-weight:400}
@font-face{font-family:Manrope;src:url(${F('productos/fonts/Manrope-VariableFont_wght.woff2')});font-weight:200 800}
html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden;background:#17112a}
#st{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 38%,#4a3a73 0%,#2b2140 52%,#140f25 100%);overflow:hidden}
.ab{position:absolute}.c{left:0;right:0;text-align:center}
.head{top:210px;font-family:Manrope;font-weight:800;font-size:58px;letter-spacing:.04em;color:#f4efe2;text-transform:uppercase;line-height:1.15;padding:0 80px;text-shadow:0 4px 24px rgba(0,0,0,.5)}
.head b{color:#e2c47c}
.cap{top:1290px;padding:0 90px}
.cap span{display:inline-block;background:rgba(20,15,37,.78);border:3px solid #d6af5b;border-radius:22px;padding:16px 30px;font-family:Manrope;font-weight:800;font-size:60px;line-height:1.18;color:#fff}
.brand{bottom:120px;font-family:Manrope;font-weight:600;font-size:30px;letter-spacing:.18em;color:#e2c47c}
.serif{font-family:Literata;font-weight:300;color:#f4efe2}
.gold{color:#e2c47c}
.card{border-radius:22px;background-size:cover;background-position:center;box-shadow:0 30px 70px rgba(0,0,0,.55)}
.mock{border-radius:28px;background-size:cover;box-shadow:0 40px 90px rgba(0,0,0,.6)}
</style><div id="st"></div><script>
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const ease=(x)=>{x=clamp(x);return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
// opacity of a block visible in [a,b] with fades
const vis=(t,a,b,d=.35)=>clamp(Math.min((t-a)/d,(b-t)/d));
let STARS='';(()=>{let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<160;i++){const x=r()*${W},y=r()*${H},z=r()*2.4+.6,p=r()*6.28;STARS+=x.toFixed(0)+','+y.toFixed(0)+','+z.toFixed(1)+','+p.toFixed(2)+';'}})();
function stars(t){return STARS.split(';').filter(Boolean).map(q=>{const [x,y,z,p]=q.split(',').map(Number);const o=.35+.45*Math.sin(t*1.6+p);return '<div class="ab" style="left:'+x+'px;top:'+y+'px;width:'+z+'px;height:'+z+'px;border-radius:50%;background:#f4efe2;opacity:'+o.toFixed(2)+'"></div>'}).join('')}
function L(o,html,extra=''){return o<=0?'':'<div class="ab" style="inset:0;opacity:'+o.toFixed(3)+';'+extra+'">'+html+'</div>'}
function grapes(size,lit,glow){const rows=[[4,0],[3,1],[3,2],[2,3]];let k=0,d='';rows.forEach(([n,r])=>{for(let i=0;i<n;i++){const x=50+(i-(n-1)/2)*15,y=40+r*13;const on=k<lit;d+='<circle cx="'+x+'" cy="'+y+'" r="7" fill="'+(on?'#e2c47c':'none')+'" stroke="#e2c47c" stroke-width="2.2"/>';k++}});d+='<circle cx="50" cy="92" r="7" fill="'+(k<lit?'#e2c47c':'none')+'" stroke="#e2c47c" stroke-width="2.2"/>';return '<svg width="'+size+'" height="'+size*1.04+'" viewBox="0 0 100 104" style="filter:drop-shadow(0 0 '+glow+'px rgba(226,196,124,.7))"><path d="M50 32 C50 22 54 16 60 12" fill="none" stroke="#e2c47c" stroke-width="2.2"/><path d="M58 14 C66 6 80 8 84 16 C74 20 64 20 58 14Z" fill="none" stroke="#e2c47c" stroke-width="2.2"/><path d="M24 12 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2z" fill="#e2c47c"/>'+d+'</svg>'}
function moon(size,glow){return '<div style="width:'+size+'px;height:'+size+'px;border-radius:50%;background:radial-gradient(circle at 38% 35%,#fffaf0 0%,#f1e6c8 45%,#d9c79a 100%);box-shadow:0 0 '+glow+'px '+glow/3+'px rgba(244,232,200,.45)"><div style="position:relative;left:28%;top:30%;width:18%;height:18%;border-radius:50%;background:rgba(190,170,125,.35)"></div><div style="position:relative;left:58%;top:30%;width:11%;height:11%;border-radius:50%;background:rgba(190,170,125,.3)"></div></div>'}
function candle(t){const f=1+.06*Math.sin(t*9)+.04*Math.sin(t*13);return '<div style="position:relative;width:200px;height:560px"><div class="ab" style="left:70px;top:120px;width:60px;height:'+(120*f).toFixed(0)+'px;transform-origin:bottom;border-radius:50% 50% 45% 45%/60% 60% 40% 40%;background:radial-gradient(ellipse at 50% 70%,#fff8d8 0%,#ffd77a 40%,rgba(255,170,60,.0) 75%);filter:blur(1px)"></div><div class="ab" style="left:-160px;top:-40px;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle,rgba(255,210,120,'+(0.22*f).toFixed(2)+') 0%,rgba(255,210,120,0) 60%)"></div><div class="ab" style="left:97px;top:232px;width:6px;height:24px;background:#3a2a1a"></div><div class="ab" style="left:40px;top:250px;width:120px;height:300px;border-radius:12px 12px 6px 6px;background:linear-gradient(90deg,#efe5cf,#fbf6ea 45%,#dccfb2)"></div></div>'}
function card(img,flip,w=300){const a=flip*180;const front=a>90;return '<div class="card" style="width:'+w+'px;height:'+(w*12/7).toFixed(0)+'px;transform:perspective(1400px) rotateY('+(front?a-180:a)+'deg);background-image:url('+(front?img:'${F('lumia-app/www/assets/cards/reverso-lumia.webp')}')+')"></div>'}
window.render=(t)=>{document.getElementById('st').innerHTML=stars(t)+SCENE(t)+cap(t)+'<div class="ab c brand">LUMINANIMA.COM</div>'};
function cap(t){const c=CH.find(c=>t>=c.t0&&t<c.t1);return c?'<div class="ab c cap"><span>'+c.text+'</span></div>':''}
function head(t,list){const h=list.find(h=>t>=h[0]&&t<h[1]);if(!h)return'';const o=vis(t,h[0],h[1],.25);return '<div class="ab c head" style="opacity:'+o+';transform:translateY('+((1-o)*20).toFixed(0)+'px)">'+h[2]+'</div>'}
</script>`;

// Escenas: S = inicio de cada frase (y fin), en segundos. Devuelven HTML para el instante t.
const SCENES = LOTE !== 1 ? require(`./scenes-${TAG}.js`)(F) : {
  1: (S) => `function SCENE(t){const E=${S[S.length - 1]};let h='';
    h+=L(vis(t,-1,${S[2]}),'<div class="ab c" style="top:560px">'+grapes(470,t<${S[1]}?0:Math.floor(clamp((t-${S[1]})/(${S[2]}-${S[1]})*1.1)*12),20+10*Math.sin(t*3))+'</div>');
    h+=L(vis(t,${S[2]},${S[3]}),'<div class="ab mock" style="left:200px;top:470px;width:680px;height:962px;background-image:url(${F('productos/out/uv-04.png')});transform:scale('+(1+.04*(t-${S[2]}))+')"></div>');
    const W4=['viaje','calma','amor','trabajo'];
    h+=L(vis(t,${S[3]},${S[5]}),'<div class="ab c" style="top:520px">'+W4.map((w,i)=>{const o=clamp((t-${S[3]}-4.4-i*.8)/.35);return '<div class="serif" style="font-size:120px;font-style:italic;line-height:1.3;opacity:'+o+';color:'+(i%2?'#e2c47c':'#f4efe2')+'">'+w+'</div>'}).join('')+'</div>');
    h+=L(vis(t,${S[5]},E+1),'<div class="ab mock" style="left:110px;top:430px;width:860px;height:860px;background-image:url(${F('productos/out/uvas-hero.jpg')});transform:scale('+(1+.02*(t-${S[5]}))+')"></div>');
    return h+head(t,[[0,${S[1]},'El 31 a las <b>12:00</b>'],[${S[1]},${S[2]},'12 uvas = <b>12 deseos</b>'],[${S[2]},${S[3]},'Un deseo para <b>cada mes</b>'],[${S[3]},${S[5]},'Una uva, <b>una palabra</b>'],[${S[5]},E+1,'<b>Gratis</b> · enlace en mi perfil']])}`,
  2: (S) => `function SCENE(t){const E=${S[S.length - 1]};let h='';
    const m=ease((t)/2.2);h+=L(vis(t,-1,${S[1]}+.2),'<div class="ab" style="left:'+(540-260)+'px;top:'+(1100-560*m)+'px">'+moon(520,90+20*Math.sin(t*2))+'</div>');
    h+=L(vis(t,${S[1]},${S[2]}+.3),'<div class="ab" style="left:440px;top:560px">'+candle(t)+'</div>');
    const step=(a,b,n,txt,extra)=>L(vis(t,a,b),'<div class="ab c" style="top:520px"><div class="serif gold" style="font-size:200px;line-height:1">'+n+'</div><div class="serif" style="font-size:84px;margin-top:20px">'+txt+'</div>'+extra+'</div>');
    h+=step(${S[2]},${S[3]},'1','Tres gracias','<div style="margin:50px auto 0;width:640px">'+[0,1,2].map(i=>'<div style="height:6px;margin:44px 0;background:linear-gradient(90deg,#e2c47c '+(clamp((t-${S[2]}-1-i*1.2)/1.1)*100)+'%,rgba(226,196,124,.15) 0)"></div>').join('')+'</div>');
    const tr=clamp((t-${S[3]}-2.2)/1.2);
    h+=step(${S[3]},${S[4]},'2','Lo que suelto','<div style="position:relative;margin:60px auto 0;width:520px;height:300px"><div class="ab" style="left:0;top:0;width:260px;height:300px;background:#f6efdf;transform:translate('+(-90*tr)+'px,'+(60*tr)+'px) rotate('+(-14*tr)+'deg)"></div><div class="ab" style="left:260px;top:0;width:260px;height:300px;background:#efe6d2;transform:translate('+(90*tr)+'px,'+(80*tr)+'px) rotate('+(16*tr)+'deg)"></div></div>');
    const fl=clamp((t-${S[4]}-.8)/2.5);
    h+=step(${S[4]},${S[5]},'3','Un vaso de agua','<div style="position:relative;margin:60px auto 0;width:220px;height:300px;border:6px solid rgba(244,239,226,.8);border-top:none;border-radius:0 0 30px 30px;overflow:hidden"><div class="ab" style="left:0;right:0;bottom:0;height:'+(85-75*fl)+'%;background:linear-gradient(#9fc3e6,#6f9ccc);opacity:.75"></div></div>');
    h+=L(vis(t,${S[5]},E+1),'<div class="ab mock" style="left:110px;top:430px;width:860px;height:860px;background-image:url(${F('productos/out/gratitud-hero.jpg')});transform:scale('+(1+.02*(t-${S[5]}))+')"></div>');
    return h+head(t,[[0,${S[1]},'Esta noche:<br><b>última luna llena de 2026</b>'],[${S[1]},${S[2]},'Ritual de <b>5 minutos</b>'],[${S[2]},${S[5]},'Cierra el año<br><b>con gratitud</b>'],[${S[5]},E+1,'Diario de gratitud<br><b>enlace en mi perfil</b>']])}`,
  3: (S) => `function SCENE(t){const E=${S[S.length - 1]};let h='';
    const big=(a,b,html,size=300)=>L(vis(t,a,b),'<div class="ab c serif" style="top:560px;font-size:'+size+'px;line-height:1.1">'+html+'</div>');
    h+=big(-1,${S[1]},'2027');
    const dg=['2','+ 0','+ 2','+ 7'];h+=big(${S[1]},${S[2]},dg.map((d,i)=>'<span style="opacity:'+clamp((t-${S[1]}-.4-i*.6)/.3)+'">'+d+' </span>').join(''),190);
    h+=L(vis(t,${S[2]},${S[3]}),'<div class="ab c serif gold" style="top:470px;font-size:460px;line-height:1;text-shadow:0 0 '+(40+20*Math.sin(t*3))+'px rgba(226,196,124,.6)">11</div><div class="ab c serif" style="top:1010px;font-size:70px;font-style:italic">número maestro</div>');
    h+=big(${S[3]},${S[4]},'¿Y <i class="gold">tu</i> número?',150);
    h+=big(${S[4]},${S[5]},'día + mes<br><span class="gold">+ 11</span>',150);
    h+=big(${S[5]},${S[6]},'→ <span class="gold">una cifra</span>',140);
    h+=big(${S[6]},${S[7]},'<span style="font-size:110px">14 / 07</span><br><span style="font-size:100px">1+4 + 0+7 <span class="gold">+ 11</span></span>',150);
    h+=big(${S[7]},${S[8]},'= 23<br><span class="gold">2+3 = 5</span>',170);
    h+=big(${S[8]},${S[9]},'Comenta<br><i class="gold">tu número</i>',150);
    h+=L(vis(t,${S[9]},E+1),'<div class="ab mock" style="left:110px;top:430px;width:860px;height:860px;background-image:url(${F('productos/out/numero-hero.jpg')});transform:scale('+(1+.02*(t-${S[9]}))+')"></div>');
    return h+head(t,[[0,${S[2]},'2027 <b>no es un año cualquiera</b>'],[${S[2]},${S[3]},'2 + 0 + 2 + 7 = <b>11</b>'],[${S[3]},${S[8]},'Tu año personal <b>2027</b>'],[${S[8]},${S[9]},'<b>¿Qué número te salió?</b>'],[${S[9]},E+1,'Mes a mes<br><b>enlace en mi perfil</b>']])}`,
  4: (S) => `function SCENE(t){const E=${S[S.length - 1]};let h='';
    const C=[['${F('lumia-app/www/assets/cards/19-el-sol.webp')}',${S[3]}],['${F('lumia-app/www/assets/cards/17-la-estrella.webp')}',${S[5]}],['${F('lumia-app/www/assets/cards/14-la-templanza.webp')}',${S[7]}]];
    const focus=t<${S[3]}?-1:t<${S[5]}?0:t<${S[7]}?1:t<${S[9]}?2:-1;
    h+=L(vis(t,-1,${S[10]}),C.map(([img,ft],i)=>{const fl=clamp((t-ft-.3)/.7);const fy=Math.sin(t*1.5+i)*12*(1-fl);const sc=focus===i?1.12:1;return '<div class="ab" style="left:'+(60+i*330)+'px;top:'+(560+fy)+'px;transform:scale('+sc+');transition:none">'+card(img,fl,300)+'<div class="serif gold" style="text-align:center;font-size:90px;margin-top:24px">'+(i+1)+'</div></div>'}).join(''));
    h+=L(vis(t,${S[10]},E+1),'<div class="ab c" style="top:470px"><div style="display:inline-block">'+card('${F('lumia-app/www/assets/cards/19-el-sol.webp')}',1,320)+'</div><div class="serif" style="font-size:80px;margin-top:20px">Lumia <i class="gold">Tarot</i> <span style="font-family:Manrope;font-size:34px;color:#e2c47c;letter-spacing:.1em">· GOOGLE PLAY</span></div></div>');
    return h+head(t,[[0,${S[1]},'Piensa una pregunta<br><b>de sí o no para 2027</b>'],[${S[1]},${S[3]},'Elige: <b>1, 2 o 3</b>'],[${S[3]},${S[5]},'1 · El Sol: <b>sí, con luz</b>'],[${S[5]},${S[7]},'2 · La Estrella: <b>sí, con paciencia</b>'],[${S[7]},${S[9]},'3 · La Templanza: <b>aún no, poco a poco</b>'],[${S[9]},${S[10]},'<b>¿Qué carta te salió?</b>'],[${S[10]},E+1,'Tu carta del día<br><b>gratis en la app</b>']])}`,
  5: (S) => `function SCENE(t){const E=${S[S.length - 1]};let h='';
    const P=[[445,380,'Lo que suelto'],[135,680,'Lo que siembro'],[755,680,'Lo que cuido'],[445,980,'Mi aliado'],[445,680,'Mi mensaje']];
    const act=t<${S[2]}?-1:t<${S[3]}?0:t<${S[4]}?1:t<${S[5]}?2:t<${S[6]}?3:t<${S[7]}?4:-2;
    h+=L(vis(t,-1,${S[8]}),P.map(([x,y,lab],i)=>{const app=clamp((t-.3-i*.25)/.4);const on=act===i||act===-2;return '<div class="ab" style="left:'+x+'px;top:'+(y+(1-app)*40)+'px;width:190px;height:230px;opacity:'+app*(act>=0&&!on?.4:1)+';transform:scale('+(act===i?1.1:1)+')"><div class="card" style="position:absolute;inset:0;background-image:url(${F('lumia-app/www/assets/cards/reverso-lumia.webp')});border:5px solid '+(on?'#e2c47c':'transparent')+';box-shadow:'+(on?'0 0 60px rgba(226,196,124,.7)':'0 30px 70px rgba(0,0,0,.55)')+'"></div><div style="position:absolute;left:-80px;right:-80px;bottom:-30px;text-align:center"><span style="display:inline-block;white-space:nowrap;background:#2b2140;border:2px solid #d6af5b;border-radius:14px;padding:6px 14px;font-family:Manrope;font-weight:800;font-size:26px;color:'+(on?'#e2c47c':'#f4efe2')+'">'+(i+1)+' · '+lab+'</span></div></div>'}).join(''));
    h+=L(vis(t,${S[8]},E+1),'<div class="ab mock" style="left:110px;top:430px;width:860px;height:860px;background-image:url(${F('productos/out/tiradas-hero.jpg')});transform:scale('+(1+.02*(t-${S[8]}))+')"></div>');
    return h+head(t,[[0,${S[2]},'Haz esta tirada<br><b>antes de las uvas</b>'],[${S[2]},${S[7]},'Tirada de <b>Año Nuevo</b>'],[${S[7]},${S[8]},'<b>Guárdala</b> para esta noche'],[${S[8]},E+1,'30 tiradas más<br><b>enlace en mi perfil</b>']])}`,
};

async function make(n) {
  const mp3 = path.join(VOZ, `v${n}.mp3`);
  const T = timing(SCRIPTS[n - 1], mp3, n);
  const end = T.dur + 1.2; // un segundo de cierre en silencio
  const S = T.S.map((x) => +x.toFixed(2));
  S[S.length - 1] = +end.toFixed(2);
  console.log(`v${n}`, T.sents.length, 'frases', S.join(' '));
  const html = PAGE + `<script>const CH=${JSON.stringify(T.chunks)};${SCENES[n](S)}</script>`;
  const f = path.join(OUT, `${TAG}-v${n}.html`);
  fs.writeFileSync(f, html);
  if (process.env.HTML_ONLY) return;
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.goto('file://' + f);
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => window.render(0));
  await p.waitForTimeout(800);
  const mp4 = path.join(OUT, `${TAG}-v${n}.mp4`);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-i', mp3,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-af', 'apad', '-t', end.toFixed(2), '-movflags', '+faststart', mp4]);
  const frames = Math.ceil(end * FPS);
  for (let i = 0; i < frames; i++) {
    await p.evaluate((t) => window.render(t), i / FPS);
    const buf = await p.screenshot({ type: 'jpeg', quality: 90 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
  await b.close();
  console.log('ok', mp4);
}

(async () => {
  const which = process.argv[2] ? [Number(process.argv[2])] : SCRIPTS.map((_, i) => i + 1);
  for (const n of which) await make(n);
})();
