// Escenas del lote 2 (enero 2027). Cada función recibe S (inicio de cada frase y fin) y
// devuelve el código de SCENE(t) que usa los ayudantes de PAGE en render.js.
module.exports = (F) => {
  const mock = (img, k) => `h+=L(vis(t,\${S[${k}]},E+1),'<div class="ab mock" style="left:110px;top:430px;width:860px;height:860px;background-image:url(${F('productos/out/' + img)});transform:scale('+(1+.02*(t-\${S[${k}]}))+')"></div>');`;
  const BIG = `const big=(a,b,html,size=150,top=560)=>L(vis(t,a,b),'<div class="ab c serif" style="top:'+top+'px;font-size:'+size+'px;line-height:1.12">'+html+'</div>');`;
  const CARD = (n) => F('lumia-app/www/assets/cards/' + n + '.webp');
  const fill = (tpl) => (S) => tpl.replace(/\$\{S\[(\d+)\]\}/g, (_, i) => S[i]).replace(/\$\{E\}/g, S[S.length - 1]);
  return {
    // 1 · Canela del día 1 (7 frases)
    1: fill(`function SCENE(t){const E=\${E};let h='';${BIG}
      h+=big(-1,\${S[2]},'1 <span class="gold">·</span> enero',200);
      const door='<svg width="520" height="760" viewBox="0 0 520 760"><path d="M60 740 V200 A200 200 0 0 1 460 200 V740" fill="rgba(20,15,37,.55)" stroke="#e2c47c" stroke-width="8"/><circle cx="400" cy="460" r="12" fill="#e2c47c"/></svg>';
      const P=[];for(let i=0;i<70;i++){const s=(i*97)%100/100,d=((i*53)%100)/100;P.push([s,d])}
      const blow=clamp((t-\${S[4]}-.6)/2.6);
      const dust=P.map(([s,d],i)=>{const k=clamp(blow*1.4-d*.4);if(k<=0)return'';const x=540+(s-.5)*120+ (s-.5)*260*k;const y=1260-620*k-60*Math.sin(k*3+s*6);return '<div class="ab" style="left:'+x.toFixed(0)+'px;top:'+y.toFixed(0)+'px;width:9px;height:9px;border-radius:50%;background:#c98a4a;opacity:'+(1-k*.7).toFixed(2)+';box-shadow:0 0 8px rgba(226,160,90,.8)"></div>'}).join('');
      h+=L(vis(t,\${S[2]},\${S[3]}),'<div class="ab c" style="top:600px"><div style="display:inline-block;width:360px;height:200px;border-radius:0 0 180px 180px;border:8px solid #e2c47c;border-top:none;position:relative"><div class="ab" style="left:150px;top:40px;width:60px;height:40px;border-radius:50%;background:#c98a4a;box-shadow:0 0 25px rgba(201,138,74,.8)"></div></div><div class="serif" style="font-size:80px;margin-top:40px">una pizca de <i class="gold">canela</i></div></div>');
      h+=L(vis(t,\${S[3]},\${S[6]}),'<div class="ab c" style="top:470px">'+door+'</div>'+dust);
      h+=L(vis(t,\${S[5]},\${S[6]}),'<div class="ab c serif" style="top:1150px;font-size:72px;font-style:italic">y por la noche, <span class="gold">barre</span></div>');
      ${mock('dia1-hero.jpg', 6)}
      return h+head(t,[[0,\${S[2]},'El ritual de <b>la canela</b>'],[\${S[2]},\${S[3]},'Paso <b>1</b>'],[\${S[3]},\${S[4]},'Paso <b>2</b> · en la puerta'],[\${S[4]},\${S[5]},'Paso <b>3</b> · sopla hacia dentro'],[\${S[5]},\${S[6]},'Paso <b>4</b>'],[\${S[6]},E+1,'Un tema cada mes<br><b>enlace en mi perfil</b>']])}`),
    // 2 · Una palabra para 2027 (10 frases)
    2: fill(`function SCENE(t){const E=\${E};let h='';${BIG}
      const list=['Ir al gimnasio','Ahorrar','Leer 20 libros','Dormir más','Aprender inglés'];
      const cross=clamp((t-\${S[1]})/1.4);
      h+=L(vis(t,-1,\${S[2]}),'<div class="ab c" style="top:520px">'+list.map((x,i)=>'<div class="serif" style="font-size:78px;line-height:1.45;opacity:'+clamp((t-.2-i*.35)/.3)+';text-decoration:'+(cross>(i+1)/6?'line-through':'none')+';text-decoration-color:#e2c47c;color:'+(cross>(i+1)/6?'rgba(244,239,226,.45)':'#f4efe2')+'">'+x+'</div>').join('')+'</div>');
      h+=big(\${S[2]},\${S[3]},'1 <i class="gold">palabra</i>',220);
      h+=big(\${S[3]},\${S[4]},'<i>Calma</i>',220);h+=big(\${S[4]},\${S[5]},'<i class="gold">Valentía</i>',200);h+=big(\${S[5]},\${S[6]},'<i>Salud</i>',220);
      h+=L(vis(t,\${S[6]},\${S[7]}),'<div class="ab c" style="top:560px"><div style="display:inline-block;width:620px;height:520px;background:#f6efdf;transform:rotate(-3deg);box-shadow:0 30px 70px rgba(0,0,0,.5);padding-top:180px"><span style="font-family:Literata;font-style:italic;font-weight:300;font-size:120px;color:#2b2140">calma</span></div></div>');
      h+=big(\${S[7]},\${S[8]},'¿Qué haría<br>alguien que vive<br><i class="gold">esta palabra?</i>',110,520);
      ${mock('vision-hero.jpg', 8)}
      return h+head(t,[[0,\${S[2]},'Tus propósitos <b>2027</b>'],[\${S[2]},\${S[6]},'Elige <b>una sola palabra</b>'],[\${S[6]},\${S[8]},'Escríbela <b>donde la veas</b>'],[\${S[8]},\${S[9]},'Kit Visión 2027<br><b>enlace en mi perfil</b>'],[\${S[9]},E+1,'<b>¿Cuál es tu palabra?</b>']])}`),
    // 3 · Luna nueva en Capricornio (7 frases)
    3: fill(`function SCENE(t){const E=\${E};let h='';${BIG}
      const nm='<div style="width:460px;height:460px;border-radius:50%;background:radial-gradient(circle at 40% 38%,#3a2d5c,#1a1330);box-shadow:0 0 0 4px rgba(226,196,124,.6),0 0 90px rgba(226,196,124,.25)"></div>';
      h+=L(vis(t,-1,\${S[2]}),'<div class="ab c" style="top:560px"><div style="display:inline-block">'+nm+'</div><div class="serif" style="font-size:66px;margin-top:40px"><span class="gold">7 ene</span> · 14:24 México · 21:24 España</div></div>');
      const lines=['Tengo un trabajo que me gusta','Duermo ocho horas','Me hablo con cariño'];
      h+=L(vis(t,\${S[2]},\${S[5]}),'<div class="ab c" style="top:500px"><div style="display:inline-block;text-align:left;width:880px;background:#f6efdf;border-radius:10px;padding:50px 60px;box-shadow:0 30px 70px rgba(0,0,0,.5)">'+lines.map((x,i)=>{const o=clamp((t-\${S[2]}-.5-i*.9)/.4);const st=clamp((t-\${S[4]}-.3-i*.9)/.4);return '<div style="opacity:'+o+';margin:18px 0"><div style="font-family:Literata;font-style:italic;font-size:58px;color:#2b2140">'+(i+1)+'. '+x+'</div><div style="font-family:Manrope;font-weight:700;font-size:40px;color:#8a6a2a;opacity:'+st+'">→ primer paso: '+['actualizar mi CV','apagar la pantalla a las 23:00','escribir 1 cosa buena al día'][i]+'</div></div>'}).join('')+'</div></div>');
      h+=L(vis(t,\${S[5]},\${S[6]}),'<div class="ab c" style="top:560px"><div style="display:inline-block;width:420px;height:300px;background:#f6efdf;transform:rotate(-6deg);box-shadow:0 30px 70px rgba(0,0,0,.5)"></div><div class="serif" style="font-size:72px;margin-top:80px">hasta la <i class="gold">luna llena</i></div></div>');
      ${mock('guia-hero.jpg', 6)}
      return h+head(t,[[0,\${S[2]},'Luna nueva<br><b>en Capricornio</b>'],[\${S[2]},\${S[4]},'<b>3 intenciones</b> en presente'],[\${S[4]},\${S[5]},'Y el <b>primer paso</b>'],[\${S[5]},\${S[6]},'Guárdalo <b>hasta el 22</b>'],[\${S[6]},E+1,'Todas las lunas de 2027<br><b>enlace en mi perfil</b>']])}`),
    // 4 · Elige una carta para enero (10 frases)
    4: fill(`function SCENE(t){const E=\${E};let h='';
      const C=[['${CARD('01-el-mago')}',\${S[2]}],['${CARD('08-la-fuerza')}',\${S[4]}],['${CARD('10-la-rueda-de-la-fortuna')}',\${S[6]}]];
      const focus=t<\${S[2]}?-1:t<\${S[4]}?0:t<\${S[6]}?1:t<\${S[8]}?2:-1;
      h+=L(vis(t,-1,\${S[9]}),C.map(([img,ft],i)=>{const fl=clamp((t-ft-.3)/.7);const fy=Math.sin(t*1.5+i)*12*(1-fl);const sc=focus===i?1.12:1;return '<div class="ab" style="left:'+(60+i*330)+'px;top:'+(560+fy)+'px;transform:scale('+sc+')">'+card(img,fl,300)+'<div class="serif gold" style="text-align:center;font-size:90px;margin-top:24px">'+(i+1)+'</div></div>'}).join(''));
      ${mock('tarot-hero.jpg', 9)}
      return h+head(t,[[0,\${S[2]},'Elige una carta<br><b>para tu enero</b>'],[\${S[2]},\${S[4]},'1 · El Mago: <b>empieza</b>'],[\${S[4]},\${S[6]},'2 · La Fuerza: <b>con calma</b>'],[\${S[6]},\${S[8]},'3 · La Rueda: <b>deja que cambie</b>'],[\${S[8]},\${S[9]},'<b>¿Qué carta te salió?</b>'],[\${S[9]},E+1,'Las 78 cartas<br><b>enlace en mi perfil</b>']])}`),
    // 5 · Luna llena del Lobo en Leo (6 frases)
    5: fill(`function SCENE(t){const E=\${E};let h='';
      const m=ease(t/2.2);h+=L(vis(t,-1,\${S[2]}),'<div class="ab" style="left:280px;top:'+(1060-520*m)+'px">'+moon(520,90+20*Math.sin(t*2))+'</div><div class="ab c serif" style="top:1150px;font-size:62px;opacity:'+clamp((t-1.5)/.5)+'"><span class="gold">22 ene</span> · 06:17 México · 13:17 España</div>');
      const st=[['1','me atreví a pedir ayuda'],['2','terminé lo que empecé'],['3','me cuidé más']];
      h+=L(vis(t,\${S[2]},\${S[4]}),'<div class="ab c" style="top:520px">'+st.map(([n,x],i)=>'<div style="opacity:'+clamp((t-\${S[2]}-.6-i*.9)/.4)+';margin:34px 0"><span class="serif gold" style="font-size:110px">'+n+'</span> <span class="serif" style="font-size:66px;font-style:italic">'+x+'</span></div>').join('')+'</div>');
      h+=L(vis(t,\${S[4]},\${S[5]}),'<div class="ab c" style="top:560px"><div style="display:inline-block;width:360px;height:360px;border-radius:50%;background:radial-gradient(circle at 40% 38%,#3a2d5c,#1a1330);box-shadow:0 0 0 4px rgba(226,196,124,.6)"></div><div class="serif" style="font-size:150px;margin-top:-260px;color:#e2c47c">→</div><div style="display:inline-block;margin-top:40px">'+moon(300,60)+'</div></div>');
      ${mock('diario-hero.jpg', 5)}
      return h+head(t,[[0,\${S[1]},'Luna llena <b>del Lobo</b>'],[\${S[1]},\${S[2]},'En <b>Leo</b>: brilla'],[\${S[2]},\${S[4]},'Celebra <b>lo conseguido</b>'],[\${S[4]},\${S[5]},'¿Qué ha empezado<br><b>a crecer?</b>'],[\${S[5]},E+1,'Diario de 13 lunas<br><b>enlace en mi perfil</b>']])}`),
    // 6 · Compatibilidad por elementos (11 frases)
    6: fill(`function SCENE(t){const E=\${E};let h='';${BIG}
      const EL=[['Fuego','Aries · Leo · Sagitario','#e8925a','🔥'],['Tierra','Tauro · Virgo · Capricornio','#9bb37a','🌍'],['Aire','Géminis · Libra · Acuario','#a9c6e8','💨'],['Agua','Cáncer · Escorpio · Piscis','#7fa6d9','💧']];
      h+=big(-1,\${S[2]},'¿Os lleváis <i class="gold">bien?</i>',140);
      h+=L(vis(t,\${S[2]},\${S[6]}),'<div class="ab c" style="top:470px">'+EL.map(([n,s,c],i)=>{const on=t>=\${S[2]}+0&&([\${S[2]},\${S[3]},\${S[4]},\${S[5]}][i]<=t);return '<div style="margin:26px auto;width:860px;padding:26px 0;border-radius:24px;border:4px solid '+c+';opacity:'+(on?1:.18)+'"><div class="serif" style="font-size:84px;color:'+c+'">'+n+'</div><div style="font-family:Manrope;font-weight:700;font-size:40px;color:#f4efe2">'+s+'</div></div>'}).join('')+'</div>');
      const pair=(a,b,c1,c2,txt)=>'<div class="ab c" style="top:600px"><span class="serif" style="font-size:120px;color:'+c1+'">'+a+'</span><span class="serif gold" style="font-size:120px"> + </span><span class="serif" style="font-size:120px;color:'+c2+'">'+b+'</span><div class="serif" style="font-size:90px;font-style:italic;margin-top:40px">'+txt+'</div></div>';
      h+=L(vis(t,\${S[6]},\${S[7]}),pair('Fuego','Aire','#e8925a','#a9c6e8','se avivan'));
      h+=L(vis(t,\${S[7]},\${S[8]}),pair('Tierra','Agua','#9bb37a','#7fa6d9','se cuidan'));
      h+=big(\${S[8]},\${S[9]},'Mismo elemento:<br><i class="gold">sin palabras</i>',120);
      h+=big(\${S[9]},\${S[10]},'Se <i class="gold">construye</i>',170);
      ${mock('compat-hero.jpg', 10)}
      return h+head(t,[[0,\${S[2]},'Tu signo y <b>el de tu pareja</b>'],[\${S[2]},\${S[6]},'Mira el <b>elemento</b>'],[\${S[6]},\${S[10]},'<b>Compatibilidad</b>'],[\${S[10]},E+1,'<b>Comenta tus dos signos</b>']])}`),
  };
};
