// Producto de pago: «Guía de Calma: respirar mejor y dormir mejor» → out/guia-calma-respiracion-sueno.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps, checks } = require('./bookkit');

function moonwave(size = 60, halo = false) {
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#d6af5b"/></linearGradient>
  <radialGradient id="ch" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#ch)"/>' : ''}
  <path d="M60 12a30 30 0 1 0 22 46A25 25 0 0 1 60 12z" fill="url(#cg)"/>
  <path d="M10 76c8-6 16-6 24 0s16 6 24 0 16-6 24 0 10 4 10 4" fill="none" stroke="#e7cf8f" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M18 88c7-5 14-5 21 0s14 5 21 0 14-5 21 0" fill="none" stroke="#e7cf8f" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>
  ${[[78, 16, 2], [88, 30, 1.4], [70, 4, 1.2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f3e2b0"/>`).join('')}</svg>`;
}

const B = book('Guía de Calma · Luminanima', moonwave, 1500);
const { page, head, divider } = B;

// [key, name, rhythm, phases [in, hold, out, hold], intro, steps, when, care]
const BREATHS = [
  ['calma', 'Respiración de calma', '4 · 6', [4, 0, 6, 0], 'La más sencilla y la mejor para empezar. Sacar el aire más despacio de lo que entra suele ayudar a sentir el cuerpo más tranquilo.',
    ['Siéntate o túmbate cómoda o cómodo. Afloja la mandíbula y los hombros.', 'Toma aire por la nariz contando 4.', 'Suelta el aire despacio, por la nariz o por la boca, contando 6.', 'Repite durante 2 o 3 minutos. Si 4 · 6 te cuesta, prueba 3 · 5.'],
    'Antes de dormir, después de una discusión, en una sala de espera.', 'Si te mareas, vuelve a respirar normal.'],
  ['cuadrada', 'Respiración cuadrada', '4 · 4 · 4 · 4', [4, 4, 4, 4], 'Cuatro tiempos iguales, como los lados de un cuadrado. Contar ocupa la mente y ayuda a centrarse.',
    ['Toma aire contando 4.', 'Mantén el aire dentro contando 4, sin apretar.', 'Suelta el aire contando 4.', 'Quédate sin aire contando 4 y vuelve a empezar. Unas 5 o 6 vueltas.'],
    'Antes de una reunión, un examen o una conversación difícil.', 'Las pausas deben ser cómodas. Si te agobian, acórtalas a 2.'],
  ['478', 'Respiración 4 · 7 · 8', '4 · 7 · 8', [4, 7, 8, 0], 'Una de las más buscadas para la noche. La exhalación larga, con un suave sonido de soplido, invita a soltar.',
    ['Apoya la punta de la lengua detrás de los dientes de arriba.', 'Toma aire por la nariz contando 4.', 'Mantén el aire contando 7.', 'Suelta el aire por la boca, con un soplido suave, contando 8. Haz solo 4 vueltas al principio.'],
    'En la cama, con la luz apagada.', 'Es la más intensa. No la hagas conduciendo, y si notas mareo o falta de aire, para. Si estás embarazada o tienes problemas respiratorios o del corazón, consulta antes con tu médico.'],
  ['coherente', 'Respiración coherente', '5 · 5', [5, 0, 5, 0], 'Unas seis respiraciones por minuto, lentas y regulares. Es como mecerse.',
    ['Toma aire contando 5, llenando primero la barriga.', 'Suelta el aire contando 5.', 'Mantén el ritmo sin pausas, como una ola que va y viene.', 'Hazlo 5 minutos. Con práctica puedes llegar a 10.'],
    'Por la mañana o a media tarde, como pausa del día.', 'Si te falta el aire, acorta a 4 · 4.'],
];

const bar = (ph) => {
  const tot = ph.reduce((a, b) => a + b, 0);
  const lab = ['Toma aire', 'Mantén', 'Suelta', 'Pausa'];
  const col = ['#d6af5b', '#efe3c2', '#4a3a73', '#e6def5'];
  const txt = ['#2b2140', '#6b5a3a', '#f4efe2', '#5b4a7a'];
  return `<div style="display:flex;height:20mm;border-radius:3mm;overflow:hidden;margin:3mm 0 1mm">${ph.map((s, i) => (s ? `<div style="flex:${s};background:${col[i]};color:${txt[i]};display:grid;place-items:center;text-align:center;font-size:8.6pt;line-height:1.2"><div><b style="font-size:12pt">${s}</b><br>${lab[i]}</div></div>` : '')).join('')}</div>
  <p class="muted" style="font-size:8pt;margin:0">Una vuelta = ${tot} segundos · unas ${Math.round(60 / tot * 10) / 10} respiraciones por minuto</p>`;
};

/* ---------- opening ---------- */
page('dark', `
  <div class="center" style="margin-top:28mm">${moonwave(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Guía imprimible · Luminanima</div>
    <h1 style="font-size:46pt">Guía de <em style="font-style:italic">Calma</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">Respirar mejor, dormir mejor</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Cuatro respiraciones paso a paso, una rutina para la noche,<br>ejercicios para cuando la cabeza no para y un diario de sueño de 4 semanas</p>
  </div>`, 1501);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Volver al cuerpo</h2>
  <p>Hay días en los que la cabeza va más rápido que la vida. Te acuestas cansada o cansado y, justo entonces, empiezan las vueltas. Esta guía reúne prácticas sencillas para esos momentos: respiraciones que puedes hacer en cualquier sitio, una rutina para preparar la noche y hojas para entender cómo duermes.</p>
  <p>No hace falta hacerlo todo. Elige una respiración, practícala una semana y mira qué pasa. Lo que funciona es lo que se repite.</p>
  <div class="orn">${moonwave(16)}</div>
  <h3>Cómo usar esta guía</h3>
  ${dots(['<b>Parte 1 · Respirar:</b> cuatro respiraciones y cinco pausas de un minuto.', '<b>Parte 2 · Dormir mejor:</b> hábitos, rutina nocturna y ejercicios para soltar pensamientos.', '<b>Parte 3 · Diario de sueño:</b> cuatro semanas para ver qué te ayuda.', '<b>Parte 4 · Kit de calma:</b> tu plan personal, frases y tarjetas para recortar.'])}
  <div class="box gold" style="margin-top:5mm"><b>Importante:</b> esta guía es de bienestar y no sustituye la atención médica ni psicológica. Si duermes mal casi todas las noches durante más de tres semanas, si roncas fuerte o te despiertas sin aire, o si la ansiedad no te deja hacer tu vida, consulta con tu médico. Si piensas en hacerte daño, en España llama gratis al 024 y en México a la Línea de la Vida (800 911 2000).</div>`);

B.toc([
  ['Respirar', ''], ['Antes de empezar', ''], ['Cuatro respiraciones', 'Paso a paso'], ['Cinco pausas de un minuto', ''],
  ['Dormir mejor', ''], ['Hábitos que suelen ayudar', ''], ['Mi rutina de la noche', 'Plantilla'], ['Recorrido por el cuerpo', 'Guion'], ['Cuando la cabeza no para', ''], ['Mi lugar tranquilo', 'Visualización'],
  ['Diario de sueño', ''], ['Cuatro semanas', ''], ['Lo que he aprendido', ''],
  ['Kit de calma', ''], ['Mi plan de calma', ''], ['Frases para la noche', ''], ['Tarjetas para recortar', ''],
]);

/* ---------- 1. Respirar ---------- */
divider('Parte 1', 'Respirar', 'Lo único que siempre llevas contigo.');
page('light', `
  ${head('Antes de empezar', 'Cómo respirar para calmarte', 'Cuatro ideas que sirven para todas las respiraciones.')}
  ${steps([
    ['Por la nariz', 'Siempre que puedas, toma el aire por la nariz. Es más lento y más suave.'],
    ['Hacia la barriga', 'Pon una mano en el pecho y otra en la barriga. Intenta que se mueva más la de abajo.'],
    ['Soltar más largo que tomar', 'Cuando sacas el aire despacio, el cuerpo suele aflojarse. Por eso casi todas estas respiraciones tienen la salida más larga.'],
    ['Sin forzar', 'Si te mareas, te falta el aire o te pones más nerviosa o nervioso, vuelve a tu respiración normal. Practicar no es aguantar.'],
  ])}
  <h3>¿Cuál elijo?</h3>
  <table style="width:100%;border-collapse:collapse;font-size:9.4pt;margin-top:1mm">
    <tr>${['Si quieres…', 'Prueba', 'Tiempo'].map((h) => `<th style="text-align:left;padding:1.8mm 0;border-bottom:.3mm solid #d6af5b">${h}</th>`).join('')}</tr>
    ${[['Calmarte en cualquier momento', 'Calma 4 · 6', '2 min'], ['Centrarte antes de algo importante', 'Cuadrada', '2 min'], ['Preparar el sueño', '4 · 7 · 8', '4 vueltas'], ['Una pausa larga y regular', 'Coherente 5 · 5', '5 min']].map((r) => `<tr>${r.map((c) => `<td style="padding:2.2mm 0;border-bottom:.2mm solid #eee5cf">${c}</td>`).join('')}</tr>`).join('')}
  </table>
  <div class="box" style="margin-top:5mm">Puedes practicar con el círculo animado y el contador de tiempo gratis en <b>luminanima.com/espiritualidad-practica/desarrollo-personal</b></div>`);
BREATHS.forEach(([, name, rhythm, ph, intro, st, when, care], i) => {
  page('light', `
    ${head(`Respiración ${i + 1} de 4`, name, `Ritmo ${rhythm}`)}
    <p>${esc(intro)}</p>
    ${bar(ph)}
    <h3>Paso a paso</h3>${steps(st.map((s, k) => [['Prepárate', 'Primero', 'Después', 'Y luego'][k], s]))}
    <div class="two"><div class="box" style="margin:0"><div class="kicker" style="margin:0 0 1mm">Cuándo usarla</div><div style="font-size:9.4pt">${esc(when)}</div></div>
    <div class="box gold" style="margin:0"><div class="kicker" style="margin:0 0 1mm">Con cuidado</div><div style="font-size:9.4pt">${esc(care)}</div></div></div>
    <h3>Mi semana de práctica</h3>
    <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2mm;font-size:8pt;text-align:center">${['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d) => `<div><div class="muted">${d}</div><div style="height:9mm;border:.3mm solid #e2d6b8;border-radius:2mm;margin-top:1mm"></div></div>`).join('')}</div>
    <div style="font-size:9pt;margin-top:3mm" class="muted">Antes me sentía (1-10): ____ &nbsp; Después (1-10): ____</div>
    ${care.length < 120 ? `<h3>Lo que noté en el cuerpo y en la mente</h3>${lines(2, 'tight')}` : ''}`);
});
page('light', `
  ${head('Pausas', 'Cinco pausas de un minuto', 'Para cuando no tienes tiempo ni sitio para nada más.')}
  ${[['Doble toma y suspiro', 'Toma aire por la nariz, y al final da un segundo sorbito corto de aire. Después suéltalo todo por la boca, largo y despacio. Repite tres veces.'],
    ['Los cinco sentidos', 'Nombra en silencio 5 cosas que ves, 4 que puedes tocar, 3 que oyes, 2 que hueles y 1 que saboreas. Te trae al aquí y ahora.'],
    ['Mano en el pecho', 'Pon una mano en el pecho y la otra en la barriga. Nota el calor de tus manos y respira diez veces sintiendo cómo se mueven.'],
    ['Contar hasta diez', 'Cuenta cada vez que sueltas el aire: uno, dos… hasta diez. Si te pierdes, vuelve a empezar sin enfadarte.'],
    ['Soplar una vela', 'Imagina una vela delante de ti. Toma aire por la nariz y suéltalo por la boca tan despacio que la llama solo tiemble, sin apagarse.'],
  ].map(([t, d], i) => `<div class="box" style="padding:4mm 5mm;display:flex;gap:4mm;align-items:flex-start"><span style="font-family:Literata;font-size:22pt;color:#d6af5b;line-height:1">${i + 1}</span><div><b>${t}</b><div style="font-size:9.6pt;margin-top:1mm">${d}</div></div></div>`).join('')}
  <h3>La que más me sirve es… y cuándo la voy a usar</h3>${lines(4, 'tight')}`);

/* ---------- 2. Dormir mejor ---------- */
divider('Parte 2', 'Dormir mejor', 'El sueño no se fuerza: se prepara.');
page('light', `
  ${head('Hábitos', 'Hábitos que suelen ayudar', 'Marca los que ya haces y elige uno nuevo para esta semana.')}
  ${['<b>Horario regular:</b> acostarte y levantarte a horas parecidas, también el fin de semana.',
    '<b>Luz por la mañana:</b> salir o asomarte a la ventana un rato al despertar.',
    '<b>Café y té, temprano:</b> intenta que el último sea antes de las dos o las tres de la tarde.',
    '<b>Cenas ligeras</b> y un par de horas antes de acostarte.',
    '<b>Pantallas fuera</b> media hora antes de dormir, o al menos con el brillo bajo.',
    '<b>Habitación fresca, oscura y tranquila.</b> La cama, para dormir y descansar.',
    '<b>Si no te duermes</b> en un rato largo, levántate, haz algo tranquilo con poca luz y vuelve cuando tengas sueño.',
    '<b>Siestas cortas,</b> de 20 o 30 minutos y antes de las cuatro.',
    '<b>Moverte durante el día,</b> aunque sea caminar, mejor no justo antes de acostarte.',
    '<b>El alcohol no ayuda:</b> puede dar sueño al principio, pero suele empeorar la segunda mitad de la noche.',].map((t) => `<div style="display:flex;gap:3mm;align-items:flex-start;padding:3.6mm 0;border-bottom:.2mm solid #eee5cf;font-size:11.2pt;line-height:1.5"><span style="flex:0 0 4.6mm;height:4.6mm;border:.3mm solid #d6af5b;border-radius:1mm;margin-top:.6mm"></span><span>${t}</span></div>`).join('')}
  <h3>Esta semana voy a probar…</h3>${lines(4, 'tight')}`);
page('light', `
  ${head('Plantilla', 'Mi rutina de la noche', 'Treinta minutos para pasar del día a la noche. Rellénala a tu manera.')}
  ${[['30 minutos antes', 'Cerrar el día', 'Prepara la ropa y lo de mañana. Apunta lo pendiente para sacarlo de la cabeza. Apaga pantallas.'],
    ['20 minutos antes', 'Aflojar', 'Ducha templada, estiramientos suaves, una infusión sin cafeína, leer unas páginas en papel.'],
    ['10 minutos antes', 'Soltar', 'Luz baja. Tres cosas buenas del día. Una respiración de esta guía.'],
    ['En la cama', 'Dejarte ir', 'Recorrido por el cuerpo o tu lugar tranquilo. Sin mirar el reloj.'],
  ].map(([t, k, d]) => `<div class="box" style="padding:3.4mm 5mm"><b>${t} · ${k}</b><div class="muted" style="font-size:8.6pt;margin-top:.8mm">Idea: ${d}</div>${lines(3, 'tight')}</div>`).join('')}
  <div class="muted" style="font-size:9pt;margin-top:2mm">Mi hora de acostarme: ________ &nbsp; Mi hora de levantarme: ________</div>`);
page('light', `
  ${head('Guion', 'Recorrido por el cuerpo', 'Léelo despacio unas veces hasta saberlo, o grábalo con tu voz y escúchalo en la cama.')}
  <div style="font-family:Literata;font-size:12.4pt;line-height:1.85">
  <p>Túmbate boca arriba, con los brazos a los lados. Deja que la cama te sostenga. Respira un par de veces un poco más hondo de lo normal y suelta el aire despacio.</p>
  <p>Lleva la atención a los pies. Nota cómo están: calientes o fríos, pesados o ligeros. No hace falta cambiar nada. Solo notar. Al soltar el aire, imagina que se aflojan un poquito más.</p>
  <p>Sube a las piernas, las rodillas, los muslos. Deja que pesen. Sube a la barriga: nota cómo se mueve con la respiración, como una ola pequeña.</p>
  <p>Ahora el pecho, la espalda, los hombros. Muchas veces guardamos el día en los hombros. Déjalos caer hacia la cama.</p>
  <p>Los brazos, las manos, los dedos. La garganta. La mandíbula: separa un poco los dientes. Las mejillas, los ojos, la frente. Afloja el espacio entre las cejas.</p>
  <p>Ahora siente el cuerpo entero, de una vez, respirando solo. No tienes que hacer nada más. Si llega un pensamiento, déjalo pasar como una nube y vuelve a sentir la respiración.</p>
  </div>
  <p class="muted" style="font-size:8.6pt">Si te quedas dormida o dormido a mitad, perfecto: para eso está.</p>`);
page('light', `
  ${head('Pensamientos', 'Cuando la cabeza no para', 'Sacar las vueltas al papel suele ayudar a que no vengan a la cama contigo.')}
  <p style="font-size:9.6pt">Escribe lo que te preocupa. Para cada cosa, pregúntate si depende de ti. Si depende, escribe el siguiente paso pequeño. Si no depende, escribe «lo suelto por hoy».</p>
  <table style="width:100%;border-collapse:collapse;font-size:9pt">
    <tr>${['Lo que me preocupa', '¿Depende de mí?', 'Siguiente paso o «lo suelto por hoy»'].map((h, i) => `<th style="text-align:left;padding:1.6mm 0;border-bottom:.3mm solid #d6af5b;width:${[42, 16, 42][i]}%">${h}</th>`).join('')}</tr>
    ${Array.from({ length: 8 }, () => '<tr><td style="height:13mm;border-bottom:.2mm solid #e2d6b8"></td><td style="border-bottom:.2mm solid #e2d6b8;font-size:8pt" class="muted">sí · no</td><td style="border-bottom:.2mm solid #e2d6b8"></td></tr>').join('')}
  </table>
  <div class="box" style="margin-top:4mm"><b>Tu cita con las preocupaciones:</b> elige 15 minutos al día, por la tarde, para pensar en lo que te preocupa con este papel delante. Si por la noche llega una preocupación, dile: «Te atiendo mañana a las ____». Apúntala aquí y vuelve a respirar.</div>`);
page('light', `
  ${head('Visualización', 'Mi lugar tranquilo', 'Un sitio, real o imaginado, al que tu mente puede ir cuando lo necesita.')}
  <div style="font-family:Literata;font-size:11pt;line-height:1.7">
  <p>Cierra los ojos y respira despacio. Imagina un lugar donde te sientes a salvo y en calma: una playa al atardecer, un bosque, la cocina de tu abuela, una cabaña con lluvia fuera.</p>
  <p>Mira a tu alrededor. ¿Qué colores ves? ¿Qué luz hay? Escucha: ¿qué sonidos hay? Nota la temperatura del aire en la piel y qué hay bajo tus pies. ¿A qué huele?</p>
  <p>Quédate ahí un rato, respirando. Este lugar es tuyo y puedes volver cuando quieras.</p>
  </div>
  <h3>Mi lugar tranquilo es…</h3>${lines(2, 'tight')}
  <div class="two"><div><h3>Lo que veo</h3>${lines(3, 'tight')}<h3>Lo que oigo</h3>${lines(3, 'tight')}</div><div><h3>Lo que siento en la piel</h3>${lines(3, 'tight')}<h3>Lo que huelo</h3>${lines(3, 'tight')}</div></div>`);

/* ---------- 3. Diario de sueño ---------- */
divider('Parte 3', 'Diario de sueño', 'Cuatro semanas para conocer cómo duermes y qué te ayuda.');
const week = (n) => page('light', `
  ${head('Diario de sueño', `Semana ${n}`, 'Rellénalo por la mañana, en un minuto. No hace falta ser exacta o exacto.')}
  <table style="width:100%;border-collapse:collapse;font-size:8.2pt;text-align:center">
    <tr>${['', 'Me acosté', 'Me levanté', 'Horas aprox.', 'Desperté (1-5)', 'Respiración', 'Último café', 'Pantallas fuera', 'Nota'].map((h) => `<th style="padding:1.6mm .6mm;border-bottom:.3mm solid #d6af5b;font-weight:600;line-height:1.2">${h}</th>`).join('')}</tr>
    ${['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'].map((d) => `<tr><td style="text-align:left;padding:0 1mm;height:15mm;border-bottom:.2mm solid #e2d6b8;font-weight:600">${d}</td>${Array.from({ length: 8 }, (_, i) => `<td style="border-bottom:.2mm solid #e2d6b8;border-left:.2mm solid #f0e8d4">${i === 4 || i === 6 ? '<span style="display:inline-block;width:3.6mm;height:3.6mm;border:.3mm solid #d6af5b;border-radius:1mm"></span>' : ''}</td>`).join('')}</tr>`).join('')}
  </table>
  <div class="two" style="margin-top:4mm"><div><h3>Lo que me ayudó esta semana</h3>${lines(3, 'tight')}</div><div><h3>Lo que me lo puso difícil</h3>${lines(3, 'tight')}</div></div>
  <h3>Para la semana que viene, pruebo…</h3>${lines(2, 'tight')}`);
[1, 2, 3, 4].forEach(week);
page('light', `
  ${head('Resumen', 'Lo que he aprendido de mi sueño', 'Mira tus cuatro semanas juntas.')}
  <h3>Las noches que mejor dormí tenían en común…</h3>${lines(4, 'tight')}
  <h3>Las peores noches tenían en común…</h3>${lines(4, 'tight')}
  <h3>Las tres cosas que me quedo</h3>${lines(3, 'tight')}
  <div class="box gold" style="margin-top:5mm">Si después de cuatro semanas de buenos hábitos sigues durmiendo mal casi todas las noches, lleva este diario a tu médico: le dará mucha información útil.</div>`);

/* ---------- 4. Kit de calma ---------- */
divider('Parte 4', 'Kit de calma', 'Tu plan personal para los días difíciles.');
page('light', `
  ${head('Plan', 'Mi plan de calma', 'Rellénalo en un día tranquilo, para tenerlo listo el día que no lo sea.')}
  <div class="two">
    <div><h3>Mis señales de que me estoy agobiando</h3>${lines(4, 'tight')}<h3>Lo que me ayuda en 1 minuto</h3>${lines(4, 'tight')}<h3>Lo que me ayuda en 15 minutos</h3>${lines(4, 'tight')}</div>
    <div><h3>Personas a las que puedo llamar</h3>${lines(4, 'tight')}<h3>Lugares donde me siento bien</h3>${lines(4, 'tight')}<h3>Lo que me digo para calmarme</h3>${lines(4, 'tight')}</div>
  </div>
  <div class="box" style="margin-top:3mm;font-size:9pt">Si un día no basta con esto, pide ayuda. En España: 024, gratis y a cualquier hora. En México: Línea de la Vida, 800 911 2000. En una emergencia, 112 (España) o 911 (México).</div>`);
const PHR = ['Por hoy, ya es suficiente.', 'Lo que no he hecho puede esperar a mañana.', 'Mi cuerpo sabe descansar.', 'Suelto el día con cada respiración.', 'Estoy a salvo en mi cama.', 'No tengo que resolverlo todo esta noche.', 'Cada respiración me trae más calma.', 'Me permito descansar.', 'Mañana es un día nuevo.', 'Mis pensamientos pasan como nubes.', 'He hecho lo que he podido.', 'Mi cama es un lugar de descanso.', 'Puedo dejar ir las preocupaciones por esta noche.', 'Me trato con cariño, también ahora.', 'El silencio también me cuida.', 'Aflojo los hombros, la mandíbula, las manos.', 'Respiro despacio y todo va más despacio.', 'Estoy aquí, ahora, y esto basta.', 'Mi descanso es importante.', 'Gracias, cuerpo, por todo lo de hoy.'];
page('light', `
  ${head('Para la noche', 'Veinte frases para dormir', 'Elige una y repítela en silencio al ritmo de la respiración.')}
  <p>Las frases cortas funcionan mejor: dila al tomar el aire y al soltarlo, como una canción de cuna para ti.</p>
  <div class="two" style="font-family:Literata;font-style:italic;font-size:12.6pt;line-height:2.1">${[PHR.slice(0, 10), PHR.slice(10)].map((c) => `<div>${dots(c.map(esc))}</div>`).join('')}</div>
  <h3>Mi propia frase</h3>${lines(2, 'tight')}`);
page('light', `
  ${head('Para recortar', 'Tarjetas de calma', 'Llévalas en la cartera o ponlas en la mesilla.')}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin-top:3mm">${BREATHS.map(([, n, r, ph]) => `<div style="border:.4mm dashed #d6af5b;border-radius:3mm;height:52mm;padding:5mm;background:linear-gradient(160deg,#2b2140,#4a3a73);color:#f4efe2;display:flex;flex-direction:column;justify-content:center;text-align:center"><div>${moonwave(20)}</div><div style="font-family:Literata;font-size:13pt;margin-top:1mm">${esc(n)}</div><div style="color:#e2c47c;font-size:16pt;margin-top:1mm">${r}</div><div style="font-size:8pt;opacity:.85;margin-top:1mm">${ph[1] ? 'toma · mantén · suelta' : 'toma · suelta'}${ph[3] ? ' · pausa' : ''}</div></div>`).join('')}
  ${['Los cinco sentidos: 5 · 4 · 3 · 2 · 1', 'Por hoy, ya es suficiente.', 'Te atiendo mañana a las ____', 'Suelto el día con cada respiración.'].map((t) => `<div style="border:.4mm dashed #d6af5b;border-radius:3mm;height:52mm;display:grid;place-items:center;text-align:center;padding:5mm;background:#fffaf0;font-family:Literata;font-style:italic;font-size:13pt">${esc(t)}</div>`).join('')}</div>`);

B.closing('Respira.<br><em>Ya estás aquí.</em>', 'Para practicar con el círculo animado y el contador de tiempo, y para más prácticas gratis, visita');
L.toPdf(L.doc('Guía de Calma', B.P), path.join(__dirname, 'out', 'guia-calma-respiracion-sueno.pdf')).then(() => console.log('calma pages', B.count()));
