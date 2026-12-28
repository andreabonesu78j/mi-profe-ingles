// Vídeo largo horizontal (1920x1080, 30 fps): «Calendario lunar 2027», sin voz, con música propia.
// Uso: node largo.js          → out/calendario-lunar-2027.mp4 + capitulos.txt + miniatura
//      STILLS=5,30,60 node largo.js  → capturas de prueba
const fs = require('fs');
const path = require('path');
const { spawn, execFileSync } = require('child_process');
const L = require('../../productos/lib');

const ROOT = path.join(__dirname, '..', '..');
const F = (p) => 'file://' + path.join(ROOT, p);
const OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const FPS = 30, W = 1920, H = 1080;
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const SIGNOS = ['Aries', 'Tauro', 'Géminis', 'Cáncer', 'Leo', 'Virgo', 'Libra', 'Escorpio', 'Sagitario', 'Capricornio', 'Acuario', 'Piscis'];
const NUEVA = ['empezar con valentía', 'cuidar tu cuerpo y tu dinero', 'aprender y conversar', 'tu hogar y tu familia', 'tu creatividad y tu alegría', 'el orden y la salud', 'tus relaciones', 'soltar y transformarte', 'viajes y estudios', 'tus metas y la constancia', 'amistades y proyectos', 'intuición y descanso'];
const LLENA = ['tu valentía', 'lo que ya tienes', 'lo que has aprendido', 'tu familia', 'lo que has creado', 'tus rutinas', 'tus vínculos', 'lo que soltaste', 'lo que has vivido', 'tus logros', 'tus amistades', 'tus sueños'];

// Longitud eclíptica aparente del Sol (precisión ~0,01°): signo de la lunación.
function sunSign(ts) {
  const n = ts / 86400 + 2440587.5 - 2451545.0;
  const Lm = 280.460 + 0.9856474 * n, g = (357.528 + 0.9856003 * n) * Math.PI / 180;
  const lam = ((Lm + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) % 360 + 360) % 360;
  return Math.floor(lam / 30);
}
const fmt = (ts, tz) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('es-ES', { timeZone: tz, day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', hour12: false })
    .formatToParts(new Date(ts * 1000)).map((x) => [x.type, x.value]));
  return { d: +p.day, m: p.month, hm: `${p.hour}:${p.minute}` };
};
const ECLIPSES = { '2027-02-06': 'Eclipse anular de Sol', '2027-02-20': 'Eclipse penumbral de Luna', '2027-02-21': 'Eclipse penumbral de Luna', '2027-07-18': 'Eclipse penumbral de Luna', '2027-08-02': 'Eclipse total de Sol · sur de España', '2027-08-17': 'Eclipse penumbral de Luna' };
const MERCURIO = { 2: '☿ Mercurio retrógrado: 9 feb – 3 mar', 3: '☿ Mercurio retrógrado hasta el 3 de marzo', 6: '☿ Mercurio retrógrado: 10 jun – 4 jul', 7: '☿ Mercurio retrógrado hasta el 4 de julio', 10: '☿ Mercurio retrógrado: 7 – 28 oct' };

function lunation(p, kind) {
  const es = fmt(p.ts, 'Europe/Madrid'), mx = fmt(p.ts, 'America/Mexico_City');
  const s = sunSign(p.ts), sign = kind === 'nueva' ? s : (s + 6) % 12;
  const key = p.local.slice(0, 10);
  const mxKey = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Mexico_City' }).format(new Date(p.ts * 1000));
  return { ts: p.ts, es, mx, sign: SIGNOS[sign], idea: kind === 'nueva' ? NUEVA[sign] : LLENA[sign], eclipse: ECLIPSES[key] || ECLIPSES[mxKey] || '' };
}
const full = L.fullMoons(2027);
const months = MESES.map((name, i) => {
  const m = i + 1;
  const news = L.data.phases.filter((p) => p.phase === 0 && L.localParts(p.ts, 'Europe/Madrid').y === 2027 && L.localParts(p.ts, 'Europe/Madrid').m === m).map((p) => lunation(p, 'nueva'));
  const fulls = full.filter((f) => f.month === m).map((f) => ({ ...lunation(f, 'llena'), name: f.name }));
  return { name, m, news, fulls, merc: MERCURIO[m] || '' };
});

// Línea de tiempo (segundos)
// Tramos: intro, uso, 12 meses, eclipses, final. Con VOZ=1 cada tramo dura lo que su narración (+1,2 s).
const VOZ = process.env.VOZ ? path.join(OUT, 'voz-largo') : null;
const NARR = VOZ ? require('./voz-largo.json') : null;
const wavDur = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
const GAP = 0.3, LEAD = 0.5;
const segLines = (i) => NARR[i].map((_, k) => path.join(VOZ, `${String(i).padStart(2, '0')}-${String(k).padStart(2, '0')}.wav`));
const MINS = [9, 12, ...Array(12).fill(14), 14, 12];
const SEGD = MINS.map((m, i) => VOZ ? Math.max(VOZ ? 6 : m, LEAD + segLines(i).reduce((a, f) => a + wavDur(f) + GAP, 0) + 1.0) : m).map((x) => Math.round(x * 10) / 10);
const SEGA = []; { let t = 0; for (const d of SEGD) { SEGA.push(Math.round(t * 10) / 10); t += d; } }
const INTRO = SEGD[0], USO = SEGD[1];
const tMes = (i) => SEGA[i + 2];
const T_ECL = SEGA[14], T_OUT = SEGA[15], DUR = Math.ceil(SEGA[15] + SEGD[15]);
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

const PAGE = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Literata;src:url(${F('productos/fonts/Literata72pt-Light.woff2')});font-weight:300}
@font-face{font-family:Literata;src:url(${F('productos/fonts/Literata72pt-LightItalic.woff2')});font-weight:300;font-style:italic}
@font-face{font-family:Literata;src:url(${F('productos/fonts/Literata72pt-Regular.woff2')});font-weight:400}
@font-face{font-family:Manrope;src:url(${F('productos/fonts/Manrope-VariableFont_wght.woff2')});font-weight:200 800}
html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden;background:#17112a}
#st{position:absolute;inset:0;background:radial-gradient(ellipse at 30% 45%,#4a3a73 0%,#2b2140 50%,#140f25 100%);overflow:hidden}
.ab{position:absolute}.c{left:0;right:0;text-align:center}
.serif{font-family:Literata;font-weight:300;color:#f4efe2}.gold{color:#e2c47c}
.k{font-family:Manrope;font-weight:800;letter-spacing:.22em;color:#e2c47c;font-size:26px}
.row{background:rgba(20,15,37,.55);border:2px solid rgba(214,175,91,.55);border-radius:26px;padding:26px 34px;margin-bottom:26px}
.lab{font-family:Manrope;font-weight:800;font-size:28px;letter-spacing:.12em;color:#e2c47c}
.dt{font-family:Literata;font-size:58px;color:#f4efe2;margin:6px 0}
.tm{font-family:Manrope;font-weight:600;font-size:28px;color:#d9d1e8}
.idea{font-family:Manrope;font-weight:600;font-size:28px;color:#f4efe2;margin-top:8px}
.idea b{color:#e2c47c}
.badge{display:inline-block;margin:0 10px 12px 0;padding:10px 20px;border-radius:999px;background:#e2c47c;color:#2b2140;font-family:Manrope;font-weight:800;font-size:24px}
.brand{bottom:34px;font-family:Manrope;font-weight:600;font-size:22px;letter-spacing:.2em;color:#e2c47c}
</style><div id="st"></div><script>
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const vis=(t,a,b,d=.5)=>clamp(Math.min((t-a)/d,(b-t)/d));
let STARS='';(()=>{let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<170;i++){const x=r()*${W},y=r()*${H},z=r()*2.2+.6,p=r()*6.28;STARS+=x.toFixed(0)+','+y.toFixed(0)+','+z.toFixed(1)+','+p.toFixed(2)+';'}})();
function stars(t){return STARS.split(';').filter(Boolean).map(q=>{const [x,y,z,p]=q.split(',').map(Number);const o=.3+.45*Math.sin(t*1.3+p);return '<div class="ab" style="left:'+x+'px;top:'+y+'px;width:'+z+'px;height:'+z+'px;border-radius:50%;background:#f4efe2;opacity:'+o.toFixed(2)+'"></div>'}).join('')}
function Lr(o,html){return o<=0?'':'<div class="ab" style="inset:0;opacity:'+o.toFixed(3)+'">'+html+'</div>'}
function moon(size,glow,shadow){return '<div style="position:relative;width:'+size+'px;height:'+size+'px;border-radius:50%;background:radial-gradient(circle at 38% 35%,#fffaf0 0%,#f1e6c8 45%,#d9c79a 100%);box-shadow:0 0 '+glow+'px '+(glow/3)+'px rgba(244,232,200,.4);overflow:hidden"><div style="position:absolute;left:28%;top:30%;width:18%;height:18%;border-radius:50%;background:rgba(190,170,125,.35)"></div><div style="position:absolute;left:58%;top:52%;width:12%;height:12%;border-radius:50%;background:rgba(190,170,125,.3)"></div><div style="position:absolute;inset:0;border-radius:50%;box-shadow:inset '+shadow+'px 0 0 0 rgba(20,15,37,.92)"></div></div>'}
window.render=(t)=>{document.getElementById('st').innerHTML=stars(t)+SCENE(t)+'<div class="ab c brand">LUMINANIMA.COM</div>'};
</script>`;

function sceneJS() {
  const M = JSON.stringify(months);
  return `const M=${M};
  function row(kind,x){const lab=kind==='nueva'?'🌑 LUNA NUEVA EN '+x.sign.toUpperCase():'🌕 '+x.name.toUpperCase()+' · EN '+x.sign.toUpperCase();
    const same=x.es.d===x.mx.d;
    const tm=same?'México '+x.mx.hm+' · España '+x.es.hm:'México '+x.mx.d+' '+x.mx.m+', '+x.mx.hm+' · España '+x.es.d+' '+x.es.m+', '+x.es.hm;
    const idea=kind==='nueva'?'Siembra: <b>'+x.idea+'</b>':'Agradece y suelta: <b>'+x.idea+'</b>';
    return '<div class="row"><div class="lab">'+lab+'</div><div class="dt">'+x.es.d+' de '+x.es.m+'</div><div class="tm">'+tm+'</div><div class="idea">'+idea+'</div>'+(x.eclipse?'<div style="margin-top:14px"><span class="badge">✦ '+x.eclipse+'</span></div>':'')+'</div>'}
  function SCENE(t){let h='';
    // Intro
    h+=Lr(vis(t,-1,${INTRO}),'<div class="ab" style="left:1180px;top:200px">'+moon(560,90+20*Math.sin(t*1.5),0)+'</div><div class="ab" style="left:150px;top:300px"><div class="k">TODAS LAS LUNAS · MÉXICO Y ESPAÑA</div><div class="serif" style="font-size:150px;line-height:1.02;margin-top:20px">Calendario<br><i class="gold">lunar 2027</i></div><div class="tm" style="font-size:34px;margin-top:30px">Lunas nuevas, lunas llenas, eclipses<br>y Mercurio retrógrado</div></div>');
    // Cómo usarlo
    h+=Lr(vis(t,${INTRO},${INTRO + USO}),'<div class="ab c" style="top:170px"><div class="k">CÓMO USAR ESTE CALENDARIO</div></div><div class="ab" style="left:200px;top:300px;width:680px;text-align:center">'+'<div style="display:inline-block">'+moon(260,30,260)+'</div><div class="serif" style="font-size:76px;margin-top:30px">Luna <i class="gold">nueva</i></div><div class="tm" style="font-size:34px;margin-top:14px;line-height:1.4">Escribe 3 intenciones<br>y su primer paso</div></div><div class="ab" style="left:1040px;top:300px;width:680px;text-align:center"><div style="display:inline-block">'+moon(260,70,0)+'</div><div class="serif" style="font-size:76px;margin-top:30px">Luna <i class="gold">llena</i></div><div class="tm" style="font-size:34px;margin-top:14px;line-height:1.4">Agradece lo conseguido<br>y suelta lo que pesa</div></div>');
    // Meses
    const SA=${JSON.stringify(SEGA)},SD=${JSON.stringify(SEGD)};
    for(let i=0;i<12;i++){const a=SA[i+2],b=a+SD[i+2];const o=vis(t,a,b);if(o<=0)continue;const m=M[i];
      const sh=260*(1-((t-a)/SD[i+2]));
      let rows='';[...m.news.map(x=>['nueva',x]),...m.fulls.map(x=>['llena',x])].sort((a,b)=>a[1].ts-b[1].ts).forEach(([k,x])=>rows+=row(k,x));
      h+=Lr(o,'<div class="ab" style="left:130px;top:170px;width:620px"><div class="k">LUNAS DE</div><div class="serif" style="font-size:136px;line-height:1.05;text-transform:capitalize">'+m.name+'</div><div class="serif gold" style="font-size:48px;font-style:italic">2027</div><div style="margin-top:50px">'+moon(300,50,Math.max(0,sh))+'</div>'+(m.merc?'<div style="margin-top:40px"><span class="badge" style="background:transparent;color:#e2c47c;border:2px solid #e2c47c">'+m.merc+'</span></div>':'')+'</div><div class="ab" style="left:860px;top:'+(m.news.length+m.fulls.length>2?90:150)+'px;width:930px;transform:scale('+(m.news.length+m.fulls.length>2?.86:1)+');transform-origin:top left">'+rows+'</div>');}
    // Eclipses
    h+=Lr(vis(t,${T_ECL},${T_OUT}),'<div class="ab c" style="top:120px"><div class="k">ECLIPSES DE 2027</div><div class="serif" style="font-size:96px;margin-top:10px">5 eclipses, <i class="gold">uno histórico</i></div></div><div class="ab" style="left:300px;top:380px;width:1320px;font-family:Manrope;font-size:40px;line-height:1.75;color:#f4efe2">✦ <b class="gold">6 de febrero</b> · eclipse anular de Sol<br>✦ <b class="gold">20–21 de febrero</b> · eclipse penumbral de Luna<br>✦ <b class="gold">18 de julio</b> · eclipse penumbral de Luna<br>✦ <b class="gold">2 de agosto</b> · eclipse TOTAL de Sol, visible en el sur de España<br>✦ <b class="gold">17 de agosto</b> · eclipse penumbral de Luna</div><div class="ab c" style="top:930px;font-family:Manrope;font-weight:700;font-size:30px;color:#e2c47c">⚠️ Nunca mires el Sol sin gafas de eclipse homologadas</div>');
    // Outro
    h+=Lr(vis(t,${T_OUT},${DUR}+1),'<div class="ab" style="left:1060px;top:150px;width:700px;height:700px;border-radius:28px;background:url(${F('social/mudos/img/calendario-lunar-2027.jpg')}) center/cover;box-shadow:0 40px 90px rgba(0,0,0,.6)"></div><div class="ab" style="left:150px;top:260px;width:820px"><div class="k">LLÉVALO IMPRESO</div><div class="serif" style="font-size:96px;line-height:1.08;margin-top:16px">Calendario<br><i class="gold">lunar 2027</i> en PDF</div><div class="tm" style="font-size:34px;line-height:1.5;margin-top:26px">Todas las fases con sus horas,<br>eclipses y un ritual para cada luna</div><div style="margin-top:40px"><span class="badge" style="font-size:32px;padding:16px 30px">luminanima.com</span></div><div class="tm" style="margin-top:26px">Enlace en la descripción ↓</div></div>');
    return h}`;
}

async function shoot(html, list, size) {
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const p = await b.newPage({ viewport: size });
  await p.goto('file://' + html); await p.evaluate(() => document.fonts.ready);
  for (const [t, f] of list) { await p.evaluate((x) => window.render(x), t); await p.waitForTimeout(200); await p.screenshot({ path: f, type: 'jpeg', quality: 85 }); }
  await b.close();
}

(async () => {
  const html = path.join(OUT, 'largo.html');
  fs.writeFileSync(html, PAGE + '<script>' + sceneJS() + '</script>');
  // Capítulos para la descripción de YouTube
  const caps = ['0:00 Calendario lunar 2027', `${mmss(INTRO)} Cómo usar la luna nueva y la luna llena`]
    .concat(MESES.map((m, i) => `${mmss(tMes(i))} Lunas de ${m} 2027`))
    .concat([`${mmss(T_ECL)} Eclipses de 2027`, `${mmss(T_OUT)} Calendario lunar en PDF`]);
  fs.writeFileSync(path.join(OUT, VOZ ? 'capitulos-voz.txt' : 'capitulos.txt'), caps.join('\n') + '\n');
  fs.writeFileSync(path.join(OUT, 'meses.json'), JSON.stringify(months, null, 1));
  if (process.env.STILLS) {
    await shoot(html, process.env.STILLS.split(',').map(Number).map((t) => [t, path.join(OUT, `largo-t${t}.jpg`)]), { width: W, height: H });
    console.log('stills', DUR); return;
  }
  // Miniatura 1280x720
  const th = path.join(OUT, 'miniatura.html');
  fs.writeFileSync(th, PAGE.replace('LUMINANIMA.COM', '') + `<script>function SCENE(t){return '<div class="ab" style="left:1270px;top:240px">'+moon(600,110,0)+'</div><div class="ab" style="left:110px;top:170px"><div class="k" style="font-size:40px">TODAS LAS FECHAS</div><div class="serif" style="font-size:190px;line-height:.98;margin-top:10px;font-weight:400">Calendario<br><i class="gold">lunar 2027</i></div><div style="margin-top:40px"><span class="badge" style="font-size:44px;padding:16px 34px">🌑 Nuevas · 🌕 Llenas · Eclipses</span></div></div>'}</script>`);
  await shoot(th, [[1, path.join(OUT, 'miniatura-1920.jpg')]], { width: W, height: H });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(OUT, 'miniatura-1920.jpg'), '-vf', 'scale=1280:720', '-q:v', '3', path.join(OUT, 'miniatura-calendario-2027.jpg')]);
  if (process.env.THUMB_ONLY) { console.log('thumb'); return; }
  // Música
  const aac = path.join(OUT, 'largo.m4a');
  const r = 196, f = [r, r * 1.25, r * 1.5, r * 1.875, r * 0.5];
  const expr = f.map((x, i) => `${(i === 4 ? 0.07 : 0.045).toFixed(3)}*sin(2*PI*${x.toFixed(2)}*t)*(0.55+0.45*sin(2*PI*${(0.05 + i * 0.019).toFixed(3)}*t+${i}))`).join('+');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', `aevalsrc='${expr}':s=44100:d=${DUR}`,
    '-af', `lowpass=f=1800,aecho=0.8:0.85:700|1100:0.35|0.25,volume=1.6,afade=t=in:d=2,afade=t=out:st=${DUR - 3}:d=3`, '-c:a', 'aac', '-b:a', '160k', aac]);
  if (VOZ) {
    const files = [], at = [];
    SEGA.forEach((a, i) => { let t = a + LEAD; segLines(i).forEach((f) => { files.push(f); at.push(t); t += wavDur(f) + GAP; }); });
    const args = ['-y', '-loglevel', 'error', '-i', aac]; files.forEach((f) => args.push('-i', f));
    const fc = files.map((_, k) => `[${k + 1}:a]aresample=44100,adelay=${Math.round(at[k] * 1000)}:all=1[v${k}]`).join(';') +
      `;${files.map((_, k) => `[v${k}]`).join('')}amix=inputs=${files.length}:normalize=0,loudnorm=I=-15:TP=-1.5[vo];[0:a]volume=0.4[mu];[mu][vo]amix=inputs=2:normalize=0:duration=first[m]`;
    const mixed = path.join(OUT, 'largo-voz.m4a');
    execFileSync('ffmpeg', [...args, '-filter_complex', fc, '-map', '[m]', '-c:a', 'aac', '-b:a', '192k', mixed]);
    fs.renameSync(mixed, aac);
  }
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.goto('file://' + html); await p.evaluate(() => document.fonts.ready); await p.evaluate(() => window.render(0)); await p.waitForTimeout(800);
  const mp4 = path.join(OUT, VOZ ? 'calendario-lunar-2027-voz.mp4' : 'calendario-lunar-2027.mp4');
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-i', aac,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-t', String(DUR), '-movflags', '+faststart', mp4]);
  const frames = DUR * FPS;
  for (let i = 0; i < frames; i++) {
    await p.evaluate((t) => window.render(t), i / FPS);
    const buf = await p.screenshot({ type: 'jpeg', quality: 88 });
    if (!ff.stdin.write(buf)) await new Promise((res) => ff.stdin.once('drain', res));
  }
  ff.stdin.end(); await new Promise((res) => ff.on('close', res)); await b.close();
  console.log('ok', mp4, DUR + 's');
})();
