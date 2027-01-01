// Escenas del lote 3 (febrero 2027). Mismo formato que scenes-lote02.js.
module.exports = (F) => {
  const mock = (img, k) => `h+=L(vis(t,\${S[${k}]},E+1),'<div class="ab mock" style="left:110px;top:430px;width:860px;height:860px;background-image:url(${F('productos/out/' + img)});transform:scale('+(1+.02*(t-\${S[${k}]}))+')"></div>');`;
  const BIG = `const big=(a,b,html,size=150,top=560)=>L(vis(t,a,b),'<div class="ab c serif" style="top:'+top+'px;font-size:'+size+'px;line-height:1.12">'+html+'</div>');`;
  const CARD = (n) => F('lumia-app/www/assets/cards/' + n + '.webp');
  const fill = (tpl) => (S) => tpl.replace(/\$\{S\[(\d+)\]\}/g, (_, i) => S[i]).replace(/\$\{E\}/g, S[S.length - 1]);
  const PAPER = `const paper=(w,hh,inner,rot)=>'<div style="display:inline-block;width:'+w+'px;min-height:'+hh+'px;background:#f6efdf;border-radius:8px;transform:rotate('+rot+'deg);box-shadow:0 30px 70px rgba(0,0,0,.5);padding:40px 50px;text-align:left;font-family:Literata;font-style:italic;font-weight:300;color:#2b2140">'+inner+'</div>';`;
  return {
    // 1 · Candelaria / Imbolc (7 frases)
    1: fill(`function SCENE(t){const E=\${E};let h='';${BIG}${PAPER}
      h+=big(-1,\${S[2]},'2 <span class="gold">·</span> febrero<br><span style="font-size:80px;font-style:italic">Candelaria · <span class="gold">Imbolc</span></span>',190);
      h+=L(vis(t,\${S[2]},\${S[4]}),'<div class="ab" style="left:440px;top:560px">'+candle(t)+'</div>');
      const ln=clamp((t-\${S[4]}-.6)/2.2);
      h+=L(vis(t,\${S[4]},\${S[5]}),'<div class="ab" style="left:120px;top:620px;transform:scale(.8);transform-origin:left top">'+candle(t)+'</div><div class="ab" style="left:400px;top:640px">'+paper(560,320,'<div style="font-size:44px;color:#8a6a2a">Quiero que crezca…</div><div style="font-size:62px;margin-top:30px;clip-path:inset(0 '+(100-ln*100)+'% 0 0)">más calma en casa</div>',3)+'</div>');
      h+=big(\${S[5]},\${S[6]},'Nunca la<br><i class="gold">dejes sola</i>',170);
      ${mock('rueda-hero.jpg', 6)}
      return h+head(t,[[0,\${S[2]},'La fiesta de <b>la luz que vuelve</b>'],[\${S[2]},\${S[4]},'Ritual de la <b>vela blanca</b>'],[\${S[4]},\${S[5]},'Escribe lo que quieres <b>que crezca</b>'],[\${S[5]},\${S[6]},'<b>Seguridad</b> ante todo'],[\${S[6]},E+1,'Las 8 fiestas del año<br><b>enlace en mi perfil</b>']])}`),
    // 2 · Eclipse + luna nueva en Acuario (6 frases)
    2: fill(`function SCENE(t){const E=\${E};let h='';${BIG}${PAPER}
      const k=ease(clamp((t-.4)/(\${S[1]}-.4)));
      h+=L(vis(t,-1,\${S[2]}),'<div class="ab" style="left:250px;top:520px;width:580px;height:580px;border-radius:50%;background:radial-gradient(circle,#fff6d8 0%,#f2c766 55%,#e09a3a 100%);box-shadow:0 0 '+(120-60*k)+'px '+(40-10*k)+'px rgba(242,190,90,.55)"></div><div class="ab" style="left:'+(250+45+(1-k)*520).toFixed(0)+'px;top:565px;width:490px;height:490px;border-radius:50%;background:#1b1430"></div><div class="ab c serif" style="top:1160px;font-size:58px;opacity:'+clamp((t-1)/.5)+'"><span class="gold">6 feb</span> · 09:56 México · 16:56 España</div>');
      h+=L(vis(t,\${S[2]},\${S[4]}),'<div class="ab" style="left:90px;top:560px">'+paper(420,300,'<div style="font-size:40px;color:#8a6a2a">Dejo atrás</div><div style="font-size:56px;margin-top:24px">el «ya lo haré»</div>',-4)+'</div><div class="ab" style="left:560px;top:640px;opacity:'+clamp((t-\${S[3]})/.4)+'">'+paper(420,300,'<div style="font-size:40px;color:#8a6a2a">Quiero probar</div><div style="font-size:56px;margin-top:24px">bailar otra vez</div>',4)+'</div>');
      h+=big(\${S[4]},\${S[5]},'<span style="font-size:200px">☀︎</span><br>Solo con gafas<br><i class="gold">homologadas</i>',110,480);
      ${mock('calendario-hero.jpg', 5)}
      return h+head(t,[[0,\${S[1]},'Eclipse solar <b>+ luna nueva</b>'],[\${S[1]},\${S[2]},'En <b>Acuario</b>'],[\${S[2]},\${S[4]},'Cierra <b>un capítulo</b>'],[\${S[4]},\${S[5]},'<b>Nunca</b> mires el Sol sin gafas'],[\${S[5]},E+1,'Lunas y eclipses 2027<br><b>enlace en mi perfil</b>']])}`),
    // 3 · Mercurio retrógrado (8 frases)
    3: fill(`function SCENE(t){const E=\${E};let h='';${BIG}
      h+=big(-1,\${S[1]},'<span class="gold" style="font-size:240px">☿</span><br>9 feb <span class="gold">→</span> 3 mar',140,480);
      let path='';for(let i=0;i<=60;i++){const u=i/60;const x=90+u*720+Math.sin(u*Math.PI*2)*-120*Math.sin(u*Math.PI);const y=260-Math.cos(u*Math.PI*2)*60*Math.sin(u*Math.PI)-u*40;path+=(i?'L':'M')+x.toFixed(0)+' '+y.toFixed(0)}
      const pu=clamp((t-\${S[1]})/(\${S[2]}-\${S[1]}));const px=90+pu*720+Math.sin(pu*Math.PI*2)*-120*Math.sin(pu*Math.PI),py=260-Math.cos(pu*Math.PI*2)*60*Math.sin(pu*Math.PI)-pu*40;
      h+=L(vis(t,\${S[1]},\${S[2]}),'<svg class="ab" style="left:90px;top:520px" width="900" height="500"><path d="'+path+'" fill="none" stroke="rgba(226,196,124,.35)" stroke-width="5" stroke-dasharray="14 12"/><circle cx="'+px+'" cy="'+py+'" r="30" fill="#e2c47c"/></svg><div class="ab c serif" style="top:1000px;font-size:70px;font-style:italic">parece que <span class="gold">retrocede</span></div>');
      h+=big(\${S[2]},\${S[3]},'Revisar,<br><i class="gold">no correr</i>',170);
      const IT=[['📱','copia de seguridad'],['✉️','relee antes de enviar'],['📂','retoma lo pendiente']];
      h+=L(vis(t,\${S[3]},\${S[7]}),'<div class="ab" style="left:110px;top:520px">'+IT.map(([i,x],n)=>'<div style="display:flex;align-items:center;gap:30px;margin:40px 0;opacity:'+clamp((t-[\${S[4]},\${S[5]},\${S[6]}][n])/.35)+'"><div style="width:120px;height:120px;border-radius:50%;border:4px solid #e2c47c;display:flex;align-items:center;justify-content:center;font-size:60px">'+i+'</div><div class="serif" style="font-size:72px">'+x+'</div></div>').join('')+'</div>');
      ${mock('mercurio-hero.jpg', 7)}
      return h+head(t,[[0,\${S[1]},'Mercurio <b>retrógrado</b>'],[\${S[1]},\${S[3]},'Es una <b>ilusión óptica</b>'],[\${S[3]},\${S[7]},'<b>3 ideas</b> para estas semanas'],[\${S[7]},E+1,'Las fechas de 2027<br><b>enlace en mi perfil</b>']])}`),
    // 4 · San Valentín contigo (6 frases)
    4: fill(`function SCENE(t){const E=\${E};let h='';${BIG}${PAPER}
      const hb=1+.06*Math.sin(t*5);
      h+=L(vis(t,-1,\${S[1]}),'<div class="ab c" style="top:560px"><svg width="420" height="380" viewBox="0 0 100 90" style="transform:scale('+hb+');filter:drop-shadow(0 0 30px rgba(226,140,160,.6))"><path d="M50 86 C20 62 4 46 4 28 C4 14 15 4 28 4 C38 4 46 10 50 18 C54 10 62 4 72 4 C85 4 96 14 96 28 C96 46 80 62 50 86Z" fill="#e8a3b4"/></svg><div class="serif" style="font-size:80px;margin-top:20px">14 <span class="gold">·</span> febrero</div></div>');
      h+=L(vis(t,\${S[1]},\${S[2]}),'<div class="ab" style="left:440px;top:560px">'+candle(t)+'</div>');
      const L1=['Admiro tu paciencia','Admiro tu risa','Admiro cómo cuidas'];
      const fold=clamp((t-\${S[4]}-.4)/1.2);
      h+=L(vis(t,\${S[2]},\${S[5]}),'<div class="ab c" style="top:500px;transform:scale('+(1-.45*fold)+') rotate('+(-3+6*fold)+'deg)">'+paper(760,560,'<div style="font-size:52px;color:#8a6a2a">Querida yo:</div>'+L1.map((x,i)=>'<div style="font-size:50px;margin-top:22px;opacity:'+clamp((t-\${S[3]}-i*.7)/.35)+'">♡ '+x+'</div>').join('')+'<div style="font-size:50px;margin-top:22px;opacity:'+clamp((t-\${S[3]}-2.3)/.35)+'">Y te perdono <span style="color:#b0476a">no haber llegado a todo</span></div>',0)+'</div>'+(fold>0?'<div class="ab c serif gold" style="top:1150px;font-size:70px;opacity:'+fold+'">léela el 14 de marzo</div>':''));
      ${mock('amor-hero.jpg', 5)}
      return h+head(t,[[0,\${S[1]},'San Valentín <b>contigo</b>'],[\${S[1]},\${S[2]},'Un momento <b>a solas</b>'],[\${S[2]},\${S[4]},'Escríbete <b>una carta</b>'],[\${S[4]},\${S[5]},'Léela <b>dentro de un mes</b>'],[\${S[5]},E+1,'30 días de amor propio<br><b>enlace en mi perfil</b>']])}`),
    // 5 · Tarot del amor (10 frases)
    5: fill(`function SCENE(t){const E=\${E};let h='';
      const C=[['${CARD('06-los-enamorados')}',\${S[2]}],['${CARD('03-la-emperatriz')}',\${S[4]}],['${CARD('09-el-ermitano')}',\${S[6]}]];
      const focus=t<\${S[2]}?-1:t<\${S[4]}?0:t<\${S[6]}?1:t<\${S[8]}?2:-1;
      h+=L(vis(t,-1,\${S[9]}),C.map(([img,ft],i)=>{const fl=clamp((t-ft-.3)/.7);const fy=Math.sin(t*1.5+i)*12*(1-fl);const sc=focus===i?1.12:1;return '<div class="ab" style="left:'+(60+i*330)+'px;top:'+(560+fy)+'px;transform:scale('+sc+')">'+card(img,fl,300)+'<div class="serif gold" style="text-align:center;font-size:90px;margin-top:24px">'+(i+1)+'</div></div>'}).join(''));
      ${mock('tiradas-hero.jpg', 9)}
      return h+head(t,[[0,\${S[2]},'Tarot del amor<br><b>para febrero</b>'],[\${S[2]},\${S[4]},'1 · Los Enamorados: <b>elige lo que te hace bien</b>'],[\${S[4]},\${S[6]},'2 · La Emperatriz: <b>cuídate primero</b>'],[\${S[6]},\${S[8]},'3 · El Ermitaño: <b>escúchate</b>'],[\${S[8]},\${S[9]},'<b>¿Qué carta te salió?</b>'],[\${S[9]},E+1,'30 tiradas de tarot<br><b>enlace en mi perfil</b>']])}`),
    // 6 · Luna llena en Virgo (6 frases)
    6: fill(`function SCENE(t){const E=\${E};let h='';${BIG}
      const m=ease(t/2.2);h+=L(vis(t,-1,\${S[2]}),'<div class="ab" style="left:280px;top:'+(1060-520*m)+'px">'+moon(520,90+20*Math.sin(t*2))+'</div><div class="ab c serif" style="top:1150px;font-size:54px;opacity:'+clamp((t-1.5)/.5)+'"><span class="gold">20 feb</span> · 17:23 México · 00:23 (21) España</div>');
      const W=['un cajón','la mesita','la entrada'];
      h+=L(vis(t,\${S[2]},\${S[3]}),'<div class="ab c" style="top:540px"><div class="serif gold" style="font-size:110px">1 rincón</div>'+W.map((w,i)=>'<div class="serif" style="font-size:80px;font-style:italic;margin-top:24px;opacity:'+clamp((t-\${S[2]}-1-i*.5)/.3)+'">'+w+'</div>').join('')+'</div>');
      const sp=[];for(let i=0;i<14;i++){const a=i*2.4+t*.8,r=200+60*Math.sin(t*2+i);sp.push('<div class="ab" style="left:'+(540+Math.cos(a)*r).toFixed(0)+'px;top:'+(820+Math.sin(a)*r*.7).toFixed(0)+'px;font-size:'+(30+i%3*14)+'px;color:#e2c47c;opacity:'+(.5+.5*Math.sin(t*4+i)).toFixed(2)+'">✦</div>')}
      h+=L(vis(t,\${S[3]},\${S[4]}),sp.join('')+'<div class="ab c serif" style="top:700px;font-size:110px">agua <span class="gold">y</span><br><i>un poco de vinagre</i></div>');
      const op=ease(clamp((t-\${S[4]}-.3)/1.6));
      h+=L(vis(t,\${S[4]},\${S[5]}),'<div class="ab" style="left:290px;top:520px;width:500px;height:640px;border:8px solid #e2c47c;border-radius:16px;background:linear-gradient(#3d5a86,#9fc3e6);overflow:hidden"><div class="ab" style="left:0;top:0;width:242px;height:624px;background:rgba(244,239,226,.18);border-right:6px solid #e2c47c;transform-origin:left;transform:perspective(900px) rotateY('+(-70*op)+'deg)"></div><div class="ab" style="right:0;top:0;width:242px;height:624px;background:rgba(244,239,226,.18);border-left:6px solid #e2c47c;transform-origin:right;transform:perspective(900px) rotateY('+(70*op)+'deg)"></div></div>'+[0,1,2].map(i=>'<div class="ab" style="left:'+(200+((t*220+i*260)%700))+'px;top:'+(700+i*110)+'px;width:160px;height:6px;border-radius:3px;background:rgba(244,239,226,'+(.5*op)+')"></div>').join(''));
      ${mock('hogar-hero.jpg', 5)}
      return h+head(t,[[0,\${S[1]},'Luna llena <b>en Virgo</b>'],[\${S[1]},\${S[2]},'Virgo: <b>orden y cuidado</b>'],[\${S[2]},\${S[4]},'Limpia <b>un solo rincón</b>'],[\${S[4]},\${S[5]},'Deja entrar <b>aire nuevo</b>'],[\${S[5]},E+1,'Limpieza del hogar<br><b>enlace en mi perfil</b>']])}`),
  };
};
