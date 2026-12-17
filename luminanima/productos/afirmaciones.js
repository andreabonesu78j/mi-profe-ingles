// Producto de pago: «Diario de Afirmaciones · 30 días» → out/diario-afirmaciones.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps } = require('./bookkit');

// Icon: a sparkle inside a speech-like circle; outline only when big.
function voice(size = 60, halo = false) {
  const big = size >= 400;
  const f = (c) => (big ? 'fill="none" stroke="#d6af5b" stroke-width="1.5"' : `fill="${c}"`);
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><linearGradient id="ag" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#d6af5b"/></linearGradient>
  <radialGradient id="ah" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#ah)"/>' : ''}
  <circle cx="50" cy="50" r="38" fill="none" stroke="#d6af5b" stroke-width="${big ? 1.5 : 2.5}"/>
  <path d="M50 22l6 20 20 8-20 8-6 20-6-20-20-8 20-8z" ${f('url(#ag)')}/>
  <circle cx="78" cy="22" r="4" ${f('#f3e2b0')}/><circle cx="22" cy="80" r="3" ${f('#f3e2b0')}/></svg>`;
}

const B = book('Diario de Afirmaciones · Luminanima', voice, 2800);
const { page, head, divider } = B;

page('dark', `
  <div class="center" style="margin-top:28mm">${voice(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Diario imprimible · Luminanima</div>
    <h1 style="font-size:42pt">Diario de <em style="font-style:italic">Afirmaciones</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">30 días para hablarte con más cariño</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Cómo escribir afirmaciones que te creas, 120 frases por temas,<br>un diario de 30 días y 32 tarjetas para recortar</p>
  </div>`, 2801);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Las palabras que te dices</h2>
  <p>Todos tenemos una voz interior que comenta lo que hacemos. A veces anima; muchas veces critica. Las afirmaciones son frases cortas y positivas que repites a propósito para entrenar una forma más amable y realista de hablarte.</p>
  <p>Lo que hacen es poco a poco cambiar dónde pones la atención: en lo que puedes hacer, en lo que ya va bien, en cómo quieres tratarte. No son fórmulas mágicas ni garantizan que algo vaya a pasar. Funcionan mejor cuando las acompañas de pequeñas acciones.</p>
  <div class="orn">${voice(16)}</div>
  <h3>Qué encontrarás</h3>
  ${dots(['<b>Parte 1 · Escribirlas bien:</b> las reglas para que una afirmación suene a verdad.', '<b>Parte 2 · 120 afirmaciones:</b> diez temas, doce frases por tema.', '<b>Parte 3 · Diario de 30 días:</b> una afirmación, una acción y una prueba cada día.', '<b>Parte 4 · Tarjetas:</b> 32 tarjetas para recortar y llevar contigo.'])}
  <div class="box gold" style="margin-top:5mm"><b>Importante:</b> este diario es una herramienta de bienestar y no sustituye la ayuda profesional. Si una frase te hace sentir peor, cámbiala o déjala. Si estás pasando por un momento muy difícil o piensas en hacerte daño, pide ayuda: en España, 024; en México, Línea de la Vida 800 911 2000; en una emergencia, 112 o 911.</div>`);

const THEMES = [
  ['Amor propio', ['Me trato con el mismo cariño que daría a alguien que quiero.', 'Merezco descanso sin tener que ganármelo.', 'Puedo equivocarme y seguir valiendo lo mismo.', 'Hoy elijo hablarme con amabilidad.', 'Mi cuerpo me acompaña cada día y lo cuido.', 'No necesito ser perfecta ni perfecto para estar bien.', 'Acepto lo que soy mientras sigo creciendo.', 'Mis necesidades también importan.', 'Me doy permiso para ir a mi ritmo.', 'Soy mi compañía más fiel.', 'Celebro mis pequeños avances.', 'Me merezco las mismas oportunidades que doy a otros.']],
  ['Calma', ['Puedo respirar despacio y volver a mí.', 'Esto que siento es intenso, pero pasará.', 'Ahora mismo, en este momento, estoy a salvo.', 'Hago una cosa a la vez.', 'No tengo que resolverlo todo hoy.', 'Suelto lo que no depende de mí.', 'Mi respiración es un lugar al que siempre puedo volver.', 'Puedo pausar antes de responder.', 'Elijo la calma aunque fuera haya ruido.', 'Mi mente se aquieta cuando me escucho.', 'Está bien descansar.', 'Me suavizo en lugar de endurecerme.']],
  ['Confianza', ['Puedo aprender lo que necesito saber.', 'He superado días difíciles antes.', 'Mi voz merece ser escuchada.', 'Doy el primer paso aunque no vea todo el camino.', 'Confío en mi capacidad de adaptarme.', 'Cada intento me enseña algo.', 'Puedo sentir miedo y actuar igualmente.', 'Mis ideas tienen valor.', 'Me permito ocupar mi espacio.', 'Hoy me atrevo con algo pequeño.', 'Sé pedir ayuda cuando la necesito.', 'Voy creciendo, paso a paso.']],
  ['Gratitud', ['Hoy encuentro algo bueno, aunque sea pequeño.', 'Agradezco a mi cuerpo todo lo que hace por mí.', 'Valoro a las personas que me cuidan.', 'Hay belleza a mi alrededor si la busco.', 'Agradezco lo que ya tengo mientras trabajo por lo que quiero.', 'Cada día trae algo que aprender.', 'Doy gracias por este momento.', 'Lo sencillo también es valioso.', 'Recuerdo lo que antes deseaba y ahora tengo.', 'La gratitud me ayuda a ver más claro.', 'Hoy me doy las gracias a mí.', 'Termino el día buscando tres cosas buenas.']],
  ['Trabajo y metas', ['Avanzo con constancia, no con prisa.', 'Hago hoy lo que está en mis manos.', 'Mi esfuerzo cuenta, aunque no se vea todavía.', 'Divido lo grande en pasos pequeños.', 'Puedo pedir lo que necesito para hacer bien mi trabajo.', 'Mi valor no depende de mi productividad.', 'Aprendo de los errores sin castigarme.', 'Elijo prioridades y suelto lo demás.', 'Termino lo que empiezo, poco a poco.', 'Pongo límites para cuidar mi energía.', 'Confío en el proceso y reviso el rumbo.', 'Celebro cada meta cumplida.']],
  ['Dinero y abundancia', ['Aprendo a cuidar mi dinero con calma.', 'Tomo decisiones de dinero informadas y tranquilas.', 'Puedo mejorar mi relación con el dinero.', 'Valoro mi trabajo y mi tiempo.', 'Gasto en lo que de verdad me importa.', 'Cada pequeño ahorro suma.', 'Pido información antes de decidir.', 'Merezco estabilidad y la construyo paso a paso.', 'Hablo de dinero sin vergüenza.', 'Reconozco lo que ya tengo.', 'Soy capaz de aprender sobre finanzas.', 'La abundancia también es tiempo, salud y vínculos.']],
  ['Relaciones', ['Me rodeo de personas que me respetan.', 'Puedo decir no con amabilidad.', 'Escucho para entender, no solo para responder.', 'Mis límites me protegen y protegen mis vínculos.', 'Merezco relaciones en las que me sienta en calma.', 'Doy y recibo cariño con libertad.', 'Puedo expresar lo que siento con respeto.', 'Suelto a quien no quiere quedarse.', 'Perdonar es una decisión que tomo cuando estoy lista o listo.', 'No tengo que agradar a todo el mundo.', 'Cuido las amistades que me cuidan.', 'Estoy aprendiendo a pedir lo que necesito.']],
  ['Cuerpo y descanso', ['Escucho lo que mi cuerpo me pide.', 'Duermo para recargar, no por pereza.', 'Me muevo porque me hace bien, no para castigarme.', 'Bebo agua y como con cariño.', 'Mi cuerpo merece respeto en todas sus formas.', 'Descanso antes de agotarme.', 'Me desconecto de las pantallas para conectar conmigo.', 'Agradezco a mis piernas, mis manos, mis ojos.', 'Hoy hago algo amable por mi cuerpo.', 'Me permito parar.', 'Acepto los cambios de mi cuerpo con paciencia.', 'Respiro hondo y me suelto.']],
  ['Nuevos comienzos', ['Cada día es una nueva oportunidad.', 'Puedo empezar de nuevo las veces que haga falta.', 'Dejo atrás lo que ya no me sirve.', 'Me abro a lo que viene con curiosidad.', 'El cambio también puede traer cosas buenas.', 'No necesito tenerlo todo claro para empezar.', 'Soy capaz de construir algo nuevo.', 'Lo que viví me ha traído hasta aquí.', 'Hoy siembro algo para mi futuro.', 'Me doy permiso para cambiar de opinión.', 'Un paso pequeño también es empezar.', 'Confío en mi capacidad de reinventarme.']],
  ['Días difíciles', ['Hoy basta con hacer lo mínimo.', 'Este día también pasará.', 'Puedo pedir ayuda y lo voy a hacer.', 'No estoy sola ni solo en esto.', 'Está bien no estar bien.', 'Me trato con suavidad hoy.', 'Llorar también es una forma de soltar.', 'Un vaso de agua, una ducha, una respiración: eso cuenta.', 'Mañana puedo intentarlo de nuevo.', 'Mis emociones son válidas.', 'Me permito sentir sin juzgarme.', 'Sigo aquí, y eso ya es mucho.']],
];

B.toc([
  ['Parte 1 · Escribirlas bien', ''], ['Las 6 reglas', ''], ['Escribe las tuyas', ''],
  ['Parte 2 · 120 afirmaciones', ''], ...THEMES.map((t) => [t[0], '12 frases']),
  ['Parte 3 · Diario de 30 días', ''], ['Parte 4 · Tarjetas para recortar', '32 tarjetas'],
]);

/* ---------- 1 ---------- */
divider('Parte 1', 'Escribirlas bien', 'Una afirmación funciona cuando te la crees.');
page('light', `
  ${head('Las reglas', 'Seis reglas para que suenen a verdad', 'Si al decirla algo dentro protesta «eso no es verdad», ajústala.')}
  ${steps([
    ['En presente', 'Mejor «me trato con cariño» que «me trataré con cariño». El presente se siente más cercano.'],
    ['En positivo', 'Di lo que quieres, no lo que evitas: «me hablo con calma» en lugar de «no me critico».'],
    ['Creíble', 'Si «me quiero mucho» suena falso, prueba con un puente: «estoy aprendiendo a quererme».'],
    ['Corta', 'Una frase que puedas recordar sin leerla. Mejor diez palabras que treinta.'],
    ['Sobre ti', 'Las afirmaciones hablan de lo que tú haces o eliges, no de lo que harán los demás.'],
    ['Con una acción', 'Acompaña cada frase de algo pequeño que la haga real: «confío en mí» y hoy levanto la mano en la reunión.'],
  ])}
  <div class="box" style="margin-top:5mm"><b>Las frases puente</b> son tu mejor aliado al principio: «estoy aprendiendo a…», «me permito…», «cada día un poco más…», «estoy dispuesta o dispuesto a…».</div>`);
page('light', `
  ${head('Tu turno', 'Escribe las tuyas', 'Transforma lo que te dices en lo que te quieres decir.')}
  <table style="width:100%;border-collapse:collapse;font-size:9.4pt;margin-top:3mm">
    <tr style="background:#f6ecd5"><th style="padding:2mm;width:50%;text-align:left">Lo que me digo a menudo</th><th style="padding:2mm;text-align:left">Mi afirmación nueva</th></tr>
    <tr><td style="padding:2mm;border-bottom:.2mm solid #e8dfc8" class="muted"><i>Ej.: «Nunca hago nada bien»</i></td><td style="padding:2mm;border-bottom:.2mm solid #e8dfc8" class="muted"><i>«Estoy aprendiendo, y cada intento cuenta»</i></td></tr>
    ${'<tr style="height:19mm"><td style="border-bottom:.2mm solid #e8dfc8"></td><td style="border-bottom:.2mm solid #e8dfc8;border-left:.2mm solid #f0e8d4"></td></tr>'.repeat(8)}
  </table>
  <h3>La frase que elijo para este mes</h3>${lines(2, 'tight')}`);

/* ---------- 2 ---------- */
divider('Parte 2', '120 afirmaciones', 'Marca las que resuenen contigo.');
THEMES.forEach(([name, list], i) => {
  page('light', `
    ${head(`Tema ${i + 1}`, name, 'Marca tus favoritas y léelas en voz alta.')}
    <div style="margin-top:3mm">${list.map((a) => `<div style="display:flex;gap:4mm;align-items:center;padding:3.6mm 0;border-bottom:.2mm solid #eee3c8"><span style="flex:none;width:4.5mm;height:4.5mm;border:.35mm solid #d6af5b;border-radius:1mm"></span><span style="font-family:Literata;font-size:12pt;color:#2b2140">${esc(a)}</span></div>`).join('')}</div>
    <h3 style="margin-top:5mm">Mi afirmación para este tema</h3>${lines(5, 'tight')}`);
});

/* ---------- 3 ---------- */
divider('Parte 3', 'Diario de 30 días', 'Una frase, una acción, una prueba.');
page('light', `
  ${head('Cómo usar el diario', 'Tres minutos al día', 'Por la mañana, dos líneas. Por la noche, una.')}
  ${steps([
    ['Mañana · la afirmación', 'Elige una frase y escríbela a mano. Dila tres veces en voz alta, mirándote al espejo si te atreves.'],
    ['Mañana · la acción', '¿Qué pequeña cosa puedes hacer hoy que vaya en esa dirección? Que sea fácil.'],
    ['Noche · la prueba', 'Anota un momento del día que demuestre que la frase empieza a ser verdad. Por pequeño que sea.'],
    ['Del 1 al 5', 'Marca cuánto te creíste hoy la frase. Verás cómo sube con los días.'],
  ])}
  <div class="box gold" style="margin-top:6mm"><b>Truco:</b> pega una tarjeta de la Parte 4 donde la veas cada día: el espejo, la nevera, la funda del móvil.</div>`);
for (let p = 0; p < 6; p++) {
  page('light', `
    ${head('Diario', `Días ${p * 5 + 1} a ${p * 5 + 5}`, '')}
    ${Array.from({ length: 5 }, (_, k) => `<div style="border:.3mm solid #e8dcbc;border-radius:2.5mm;padding:3.4mm 3.5mm;margin-bottom:3.6mm">
      <div style="display:flex;justify-content:space-between;align-items:center"><b style="font-family:Literata;font-size:12pt;color:#8a6a2a">Día ${p * 5 + k + 1}</b><span style="font-size:8.6pt" class="muted">Me la creí: ① ② ③ ④ ⑤</span></div>
      <div style="font-size:8.6pt;margin-top:1.5mm"><b>Afirmación:</b><div style="border-bottom:.2mm solid #d9ccaa;height:9mm"></div></div>
      <div style="display:flex;gap:4mm;font-size:8.6pt;margin-top:1.5mm"><div style="flex:1"><b>Acción:</b><div style="border-bottom:.2mm solid #d9ccaa;height:9mm"></div></div><div style="flex:1"><b>Prueba:</b><div style="border-bottom:.2mm solid #d9ccaa;height:9mm"></div></div></div>
    </div>`).join('')}`);
}
page('light', `
  ${head('Al terminar', 'Lo que ha cambiado', 'Relee tus 30 días antes de escribir.')}
  <h3>Las frases que más me ayudaron</h3>${lines(4, 'tight')}
  <h3>Cómo me hablo ahora, comparado con el día 1</h3>${lines(5, 'tight')}
  <h3>La prueba de la que estoy más orgullosa u orgulloso</h3>${lines(4, 'tight')}
  <h3>Mis afirmaciones para el próximo mes</h3>${lines(5, 'tight')}`);

/* ---------- 4 ---------- */
divider('Parte 4', 'Tarjetas para recortar', 'Imprime, recorta y llévalas contigo.');
const CARDS = THEMES.flatMap((t) => t[1].slice(0, 3)).concat(['Soy suficiente tal como soy hoy.', 'Elijo la paz en lugar de la prisa.']);
for (let p = 0; p < 4; p++) {
  page('light', `
    <div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:59mm;gap:0;margin-top:2mm;border:.3mm dashed #cdbb8a">
      ${CARDS.slice(p * 8, p * 8 + 8).map((c) => `<div style="border:.3mm dashed #cdbb8a;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:5mm;background:linear-gradient(180deg,#fffaf0,#f7edd7)">${voice(14)}<div style="font-family:Literata;font-style:italic;font-size:13pt;color:#2b2140;margin-top:3mm;line-height:1.35">${esc(c)}</div><div style="font-size:6.8pt;letter-spacing:.18em;color:#b08a3e;margin-top:3mm">LUMINANIMA.COM</div></div>`).join('')}
    </div>`);
}

B.closing('Háblate bonito.<br><em>Te estás escuchando.</em>', 'Para más afirmaciones, meditaciones y rituales gratis, visita');
L.toPdf(L.doc('Diario de Afirmaciones', B.P), path.join(__dirname, 'out', 'diario-afirmaciones.pdf')).then(() => console.log('afi pages', B.count()));
