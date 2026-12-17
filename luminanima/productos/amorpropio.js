// Producto de pago: «Cuaderno de Amor Propio: 30 días para tratarte con cariño» → out/cuaderno-amor-propio.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps, checks } = require('./bookkit');

function mirror(size = 60, halo = false) {
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#d6af5b"/></linearGradient>
  <radialGradient id="ah" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#ah)"/>' : ''}
  <ellipse cx="50" cy="44" rx="26" ry="34" fill="none" stroke="url(#ag)" stroke-width="2.2"/>
  <ellipse cx="50" cy="44" rx="20" ry="28" fill="none" stroke="#e7cf8f" stroke-width=".8" opacity=".7"/>
  <path d="M50 78 L50 92 M40 94 L60 94" stroke="url(#ag)" stroke-width="2" stroke-linecap="round"/>
  <path d="M50 52 C42 46 40 40 44 36 C47 33 50 35 50 38 C50 35 53 33 56 36 C60 40 58 46 50 52Z" fill="#f3e2b0" opacity=".9"/>
  ${[[14, 14], [86, 14], [8, 60], [92, 60]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 1.4 : 2}" fill="#f3e2b0"/>`).join('')}</svg>`;
}

const B = book('Cuaderno de Amor Propio · Luminanima', mirror, 1300);
const { page, head, divider } = B;

// [title, idea, exercise, question, affirmation]
const DAYS = [
  // Semana 1 · Conocerte
  ['Cómo me hablo', 'Muchas veces nos hablamos con una dureza que no usaríamos con nadie.', 'Durante el día, apunta tres frases que te dices cuando algo sale mal. Esta noche, reescríbelas como te las diría una amiga.', '¿De quién aprendí a hablarme así?', 'Puedo hablarme con la misma ternura con la que hablo a quien quiero.'],
  ['Lo que me gusta de mí', 'Nos cuesta mucho más nombrar lo bueno que lo malo. Por eso hay que practicarlo.', 'Escribe diez cosas que te gustan de ti: de tu forma de ser, de tu cuerpo, de lo que sabes hacer. Si te atascas, piensa qué dirían de ti quienes te quieren.', '¿Cuál me costó más escribir? ¿Por qué?', 'Hay muchas cosas buenas en mí, aunque a veces no las vea.'],
  ['Mi historia en cinco momentos', 'Somos también lo que hemos atravesado.', 'Dibuja una línea del tiempo de tu vida y marca cinco momentos que te cambiaron. Junto a cada uno, escribe qué aprendiste.', '¿Qué fuerza mía aparece en todos esos momentos?', 'Todo lo que he vivido me ha traído hasta aquí, y aquí estoy.'],
  ['Mis valores', 'Los valores son lo que de verdad nos importa. Vivir lejos de ellos cansa.', 'De esta lista, rodea cinco: honestidad, libertad, familia, creatividad, calma, aventura, justicia, amor, aprendizaje, salud, belleza, humor, lealtad, independencia, espiritualidad. Ordénalos del 1 al 5.', '¿Mi día a día refleja mis cinco valores?', 'Mis valores son mi brújula.'],
  ['La niña o el niño que fui', 'Dentro de cada persona adulta sigue estando la criatura que fue.', 'Busca una foto tuya de pequeña o pequeño. Mírala un minuto. Escríbele lo que necesitaba oír entonces.', '¿Qué le prometo hoy a esa niña o a ese niño?', 'Cuido de mí como merecía que me cuidaran.'],
  ['Mi crítica interior', 'Esa voz que te juzga cree que te protege. Ponerle nombre ayuda a no confundirla contigo.', 'Dale un nombre y una forma a tu crítica interior (un personaje, un animal). Escribe qué te dice y qué teme que pase si no te lo dice.', '¿Qué necesita esa voz para calmarse?', 'Mi crítica interior no es la verdad sobre mí.'],
  ['Revisión de la semana 1', 'Una pausa para mirar lo recorrido.', 'Relee los seis días anteriores y subraya la frase que más te ha tocado.', '¿Qué he descubierto de mí esta semana?', 'Me estoy conociendo con curiosidad y sin juicio.'],
  // Semana 2 · Cuidarte
  ['Lo que mi cuerpo me dice', 'El cuerpo avisa antes que la cabeza: tensión, cansancio, ganas de llorar.', 'Cierra los ojos y recorre tu cuerpo de los pies a la cabeza. Anota dónde notas tensión y qué emoción podría haber ahí.', '¿Qué necesita hoy mi cuerpo?', 'Escucho a mi cuerpo y lo trato con respeto.'],
  ['Mi kit de autocuidado', 'Cuidarse no es un lujo: es mantenimiento básico.', 'Haz una lista de diez cosas pequeñas que te sientan bien (un baño, una música, un paseo, una llamada). Ponla donde la veas.', '¿Cuándo fue la última vez que hice algo de esta lista?', 'Merezco tiempo y cuidado, también cuando estoy cansada o cansado.'],
  ['Descansar sin culpa', 'Muchas personas sienten que tienen que ganarse el descanso.', 'Hoy, regálate treinta minutos sin hacer nada útil. Después escribe qué sentiste.', '¿Qué me dice la voz que no me deja descansar?', 'Descansar también es avanzar.'],
  ['Lo que como y cómo lo como', 'No se trata de dietas, sino de atención y cariño.', 'Come una comida hoy sin pantallas, despacio, notando sabores y texturas.', '¿Cómo me siento cuando me cuido al comer?', 'Me alimento con atención y sin castigos.'],
  ['Mi espacio', 'El lugar donde vivimos habla de cómo nos tratamos.', 'Elige un rincón de tu casa y conviértelo en un sitio bonito para ti: ordénalo, pon una planta, una vela o una foto.', '¿Cómo me hace sentir ese rincón?', 'Me rodeo de cosas que me hacen bien.'],
  ['Pedir ayuda', 'Pedir ayuda no es debilidad: es confiar.', 'Piensa en algo con lo que llevas tiempo sola o solo. Escribe a quién podrías pedir ayuda y cómo se lo dirías.', '¿Qué creo que pasará si pido ayuda?', 'Puedo apoyarme en otras personas.'],
  ['Revisión de la semana 2', 'Una pausa para mirar lo recorrido.', 'Elige del kit de autocuidado una cosa para cada día de la semana que viene y apúntala.', '¿Qué forma de cuidarme quiero mantener?', 'Cuidarme es un hábito que elijo cada día.'],
  // Semana 3 · Límites
  ['Mis síes y mis noes', 'A veces decimos sí cuando queremos decir no, y el cansancio se acumula.', 'Haz dos columnas: «Digo sí aunque no quiero» y «Me gustaría decir no». Rellénalas con ejemplos reales.', '¿Qué temo que pase si digo que no?', 'Mi no también es una forma de cuidarme.'],
  ['Frases para poner límites', 'Un límite dicho con calma no es un ataque.', 'Elige una situación de ayer y escribe cómo pondrías el límite con una frase amable y clara. Ejemplo: «Ahora no puedo; el jueves sí».', '¿Cómo me siento al imaginar que lo digo?', 'Puedo ser amable y firme a la vez.'],
  ['Las personas que me suman', 'No todas las relaciones nos sientan igual.', 'Escribe los nombres de las personas con las que más tiempo pasas. Junto a cada una, anota cómo te sientes después de estar con ella.', '¿A quién quiero ver más? ¿Con quién necesito más distancia?', 'Elijo con cariño a quién doy mi tiempo.'],
  ['Las redes y yo', 'Compararnos con vidas editadas nos aleja de la nuestra.', 'Mira las cuentas que sigues. Deja de seguir tres que te hacen sentir peor y sigue una que te inspire.', '¿Qué siento después de un rato en redes?', 'Mi vida no tiene que parecerse a ninguna otra.'],
  ['Perdonarme', 'Todas las personas se equivocan. Cargar con la culpa para siempre no repara nada.', 'Escribe algo que te cuesta perdonarte. Después escribe qué sabías entonces y qué sabes ahora.', '¿Qué haría hoy para reparar, si hace falta?', 'Me perdono por no saber entonces lo que sé ahora.'],
  ['Soltar la perfección', 'La perfección es una meta que se mueve: nunca se alcanza.', 'Haz hoy algo «suficientemente bien» a propósito: un correo, una comida, una tarea. Observa qué pasa.', '¿Qué me ha costado más: hacerlo imperfecto o no corregirlo?', 'Hecho con cariño es mejor que perfecto.'],
  ['Revisión de la semana 3', 'Una pausa para mirar lo recorrido.', 'Escribe un límite que quieras poner esta semana y la frase exacta que vas a usar.', '¿Qué límite me haría la vida más ligera?', 'Protejo mi energía con amor.'],
  // Semana 4 · Celebrarte
  ['Mis logros', 'Corremos a la siguiente meta sin celebrar la anterior.', 'Haz una lista de veinte cosas que has conseguido en tu vida, grandes y pequeñas.', '¿Cuál me hace sentir más orgullo?', 'Reconozco todo lo que he logrado.'],
  ['Mis cualidades en boca de otros', 'A veces los demás ven en nosotros lo que no vemos.', 'Pregunta a tres personas de confianza qué valoran de ti. Escribe sus respuestas.', '¿Qué me sorprendió? ¿Me lo creo?', 'Lo bueno que ven en mí también es verdad.'],
  ['Mi cuerpo, mi casa', 'El cuerpo no es un adorno: es la casa donde vives.', 'Escribe una carta de agradecimiento a tu cuerpo por todo lo que hace por ti cada día.', '¿Qué parte de mi cuerpo trato peor? ¿Qué le diría hoy?', 'Mi cuerpo merece gratitud, no juicio.'],
  ['Un día para mí', 'Una cita contigo es una declaración de amor.', 'Planea una cita contigo esta semana: un museo, un café, un paseo, una película. Escríbelo con fecha y hora.', '¿Qué me apetece hacer solo por placer?', 'Disfruto de mi propia compañía.'],
  ['Mis sueños', 'Cuando nos queremos, nos permitimos soñar.', 'Escribe tres sueños sin pensar si son posibles. Al lado de cada uno, un paso pequeño que podrías dar este mes.', '¿Qué sueño he guardado por miedo?', 'Me permito desear y dar pasos hacia lo que quiero.'],
  ['Mi mantra', 'Una frase corta puede sostenernos en los días difíciles.', 'Relee las afirmaciones de este cuaderno y crea la tuya: corta, en presente y creíble para ti.', '¿Dónde la voy a ver cada día?', 'Tengo palabras propias que me sostienen.'],
  ['Revisión de la semana 4', 'Una pausa para mirar lo recorrido.', 'Elige tres prácticas de este cuaderno que quieras seguir haciendo después del día 30.', '¿Qué he aprendido a darme?', 'Me trato cada día con un poco más de cariño.'],
  // Cierre
  ['Carta a mi yo del futuro', 'Escribir al futuro es una forma de cuidarnos desde hoy.', 'Escribe una carta a la persona que serás dentro de un año: lo que esperas para ella, lo que le pides, lo que le deseas. Guárdala con fecha.', '¿Qué quiero que recuerde de este mes?', 'Confío en la persona en la que me estoy convirtiendo.'],
  ['Día 30: lo que me llevo', 'Treinta días tratándote con más cariño. Eso ya es mucho.', 'Vuelve al test del principio y responde otra vez. Compara.', '¿Qué ha cambiado en mi forma de tratarme?', 'Soy suficiente, y sigo creciendo.'],
];
if (DAYS.length !== 30) throw new Error('need 30 days, got ' + DAYS.length);

const WEEKS = [['Semana 1', 'Conocerte', 'Mirar cómo te hablas, de dónde vienes y qué te importa.', 0], ['Semana 2', 'Cuidarte', 'El cuerpo, el descanso, tu espacio y pedir ayuda.', 7], ['Semana 3', 'Tus límites', 'Decir que no, elegir con quién estar y soltar la perfección.', 14], ['Semana 4', 'Celebrarte', 'Tus logros, tus sueños y tus propias palabras.', 21], ['Cierre', 'Lo que te llevas', 'Dos días para despedirte de este cuaderno y llevártelo contigo.', 28]];

const dayPage = (n) => {
  const [t, idea, ex, q, af] = DAYS[n - 1];
  page('light', `
    <div style="display:flex;align-items:baseline;gap:4mm"><span style="font-family:Literata;font-size:34pt;color:#d6af5b;line-height:1">${n}</span>
    <div><div class="kicker" style="margin:0">Día ${n} de 30</div><h2 style="margin:0">${esc(t)}</h2></div><span class="muted" style="margin-left:auto;font-size:8pt">Fecha: ________</span></div>
    <p style="font-family:Literata;font-style:italic;font-size:11.5pt;margin:4mm 0 3mm">${esc(idea)}</p>
    <div class="box" style="padding:3.4mm 5mm"><div class="kicker" style="margin:0 0 1mm">El ejercicio</div><div style="font-size:10pt;line-height:1.5">${esc(ex)}</div></div>
    ${lines(10, 'tight')}
    <h3 style="margin-top:4mm">${esc(q)}</h3>${lines(4, 'tight')}
    <div class="box gold center" style="margin-top:4mm;font-family:Literata;font-style:italic;font-size:12pt">«${esc(af)}»</div>
    <div style="display:flex;gap:2mm;justify-content:center;margin-top:3mm;font-size:8.6pt" class="muted">Hoy me siento: ☐ ligera/o &nbsp; ☐ tranquila/o &nbsp; ☐ removida/o &nbsp; ☐ cansada/o &nbsp; ☐ ______</div>`);
};

/* ---------- opening ---------- */
page('dark', `
  <div class="center" style="margin-top:28mm">${mirror(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Cuaderno imprimible · Luminanima</div>
    <h1 style="font-size:44pt">Cuaderno de <em style="font-style:italic">Amor Propio</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">30 días para tratarte con cariño</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Un ejercicio y una afirmación para cada día,<br>en cuatro semanas: conocerte, cuidarte, tus límites y celebrarte</p>
  </div>`, 1301);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>La relación más larga de tu vida</h2>
  <p>Hay una persona que va a estar contigo cada día, desde que te despiertas hasta que te duermes, toda la vida: tú. Y sin embargo, muchas veces es a quien peor tratamos. Nos exigimos más de lo que exigiríamos a nadie, nos criticamos por todo y dejamos nuestro cuidado para cuando sobre tiempo.</p>
  <p>Este cuaderno te propone treinta días para cambiar un poco esa relación. No para convertirte en otra persona, sino para mirarte con más amabilidad. Cada día tiene una idea, un ejercicio corto, una pregunta y una afirmación.</p>
  <div class="orn">${mirror(16)}</div>
  <h3>Cómo usar este cuaderno</h3>
  ${dots(['<b>Un día cada día</b>, de 10 a 20 minutos. Si un día no puedes, sigue al siguiente.', '<b>Escribe a mano</b> si puedes: va más despacio y llega más hondo.', '<b>Sé honesta u honesto</b>: nadie más va a leerlo.', '<b>Los días de revisión</b> son para releer, no para juzgarte.'])}
  <div class="box gold" style="margin-top:5mm"><b>Una nota importante:</b> este cuaderno es una herramienta de bienestar, no una terapia. Algunos ejercicios pueden remover recuerdos o emociones; si algo te pesa demasiado, para, respira y habla con alguien de confianza o con un profesional de la psicología. Si piensas en hacerte daño, en España puedes llamar gratis al 024, a cualquier hora.</div>`);

B.toc([
  ['Antes de empezar', ''], ['¿Cómo me trato?', 'Test de reflexión'], ['Mi compromiso', ''],
  ['Los 30 días', ''], ['Semana 1 · Conocerte', 'Días 1 a 7'], ['Semana 2 · Cuidarte', 'Días 8 a 14'], ['Semana 3 · Tus límites', 'Días 15 a 21'], ['Semana 4 · Celebrarte', 'Días 22 a 28'], ['Cierre', 'Días 29 y 30'],
  ['Para después', ''], ['40 afirmaciones de amor propio', ''], ['Mi plan de cuidado', 'Hoja'], ['Tarjetas para recortar', ''],
]);

const TEST = ['Me hablo con amabilidad cuando me equivoco', 'Sé decir que no sin sentir culpa durante horas', 'Descanso sin sentir que tengo que ganármelo', 'Puedo nombrar cosas que me gustan de mí', 'Pido ayuda cuando la necesito', 'Me trato con respeto cuando me miro al espejo', 'Celebro mis logros, también los pequeños', 'Dedico tiempo a cosas que me gustan', 'Me permito equivocarme', 'Siento que merezco cosas buenas'];
const testPage = (title, sub) => page('light', `
  ${head('Reflexión', title, sub)}
  <table style="width:100%;border-collapse:collapse;font-size:9.6pt;margin-top:2mm">
    <tr><th style="text-align:left;padding:1.6mm 0;border-bottom:.3mm solid #d6af5b">Frase</th>${['Casi nunca', 'A veces', 'A menudo', 'Casi siempre'].map((h) => `<th style="width:17mm;font-size:7.6pt;font-weight:600;border-bottom:.3mm solid #d6af5b">${h}</th>`).join('')}</tr>
    ${TEST.map((t) => `<tr><td style="padding:2.4mm 0;border-bottom:.2mm solid #eee5cf">${esc(t)}</td>${[0, 1, 2, 3].map(() => '<td style="text-align:center;border-bottom:.2mm solid #eee5cf"><span style="display:inline-block;width:4mm;height:4mm;border:.3mm solid #d6af5b;border-radius:50%"></span></td>').join('')}</tr>`).join('')}
  </table>
  <p class="muted" style="font-size:8.8pt;margin-top:3mm">No es un test con puntuación ni un diagnóstico: es una foto de cómo te tratas hoy. Fíjate en las frases donde marcaste «casi nunca»: son tu camino para estos 30 días.</p>
  <h3>Lo que veo</h3>${lines(5, 'tight')}`);

testPage('¿Cómo me trato?', 'Responde con sinceridad, sin pensar mucho. Lo repetirás el día 30.');
page('light', `
  ${head('Antes de empezar', 'Mi compromiso', 'Escríbelo con tus palabras.')}
  <h3>¿Por qué empiezo este cuaderno?</h3>${lines(4, 'tight')}
  <h3>¿Cómo me gustaría tratarme dentro de 30 días?</h3>${lines(4, 'tight')}
  <h3>¿Qué hora del día me reservo?</h3>${lines(1, 'tight')}
  <h3>Si un día no tengo ganas, me diré:</h3>${lines(2, 'tight')}
  <div style="margin-top:10mm;display:flex;gap:12mm;font-size:9pt"><span class="muted">Firma: ______________________</span><span class="muted">Fecha de inicio: ____________</span></div>`);

WEEKS.forEach(([k, t, s, start], i) => {
  divider(k, t, s);
  const end = i < WEEKS.length - 1 ? WEEKS[i + 1][3] : 30;
  for (let d = start + 1; d <= end; d++) dayPage(d);
  if (i === WEEKS.length - 1) testPage('¿Cómo me trato ahora?', 'El mismo test del principio. Compara con calma.');
});

/* ---------- after ---------- */
divider('Para después', 'Seguir cuidándote', 'Afirmaciones, un plan sencillo y tarjetas para tenerlas a la vista.');
const AFF = DAYS.map((d) => d[4]).concat(['Me doy permiso para ir despacio.', 'No tengo que demostrar nada para merecer cariño.', 'Mis emociones son bienvenidas.', 'Puedo empezar de nuevo cuantas veces haga falta.', 'Mi valor no depende de lo que produzco.', 'Me merezco el mismo respeto que doy.', 'Estoy aprendiendo y eso está bien.', 'Mi voz importa.', 'Puedo cambiar de opinión.', 'Hoy hago lo que puedo, y es suficiente.']);
page('light', `
  ${head('Para después', '40 afirmaciones de amor propio', 'Léelas en voz alta. Quédate con las que te suenen verdad.')}
  <div class="two" style="font-size:9.2pt;line-height:1.45">${[AFF.slice(0, 20), AFF.slice(20, 40)].map((col) => `<div>${dots(col.map(esc))}</div>`).join('')}</div>`);

page('light', `
  ${head('Hoja', 'Mi plan de cuidado', 'Para pegar en la nevera o en tu agenda.')}
  <div class="two">
    <div><h3>Cada día</h3>${lines(4, 'tight')}<h3>Cada semana</h3>${lines(4, 'tight')}</div>
    <div><h3>Cuando estoy mal</h3>${lines(4, 'tight')}<h3>Personas a las que puedo llamar</h3>${lines(4, 'tight')}</div>
  </div>
  <h3>Mis señales de alarma (cuando me trato peor)</h3>${lines(3, 'tight')}
  <h3>Mi mantra</h3><div class="box gold" style="height:16mm"></div>`);

const CARDS = ['Puedo hablarme con ternura.', 'Descansar también es avanzar.', 'Mi no también me cuida.', 'Hecho con cariño es mejor que perfecto.', 'Soy suficiente, y sigo creciendo.', 'Me merezco el mismo respeto que doy.', 'Hoy hago lo que puedo.', 'Mi valor no depende de lo que produzco.'];
page('light', `
  ${head('Para recortar', 'Tarjetas de amor propio', 'Recórtalas por la línea y ponlas en el espejo, la cartera o la agenda.')}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin-top:3mm">${CARDS.map((c) => `<div style="border:.4mm dashed #d6af5b;border-radius:3mm;height:46mm;display:grid;place-items:center;text-align:center;padding:5mm;background:#fffaf0"><div>${mirror(22)}<div style="font-family:Literata;font-style:italic;font-size:13pt;margin-top:2mm">${esc(c)}</div></div></div>`).join('')}</div>`);

B.closing('Trátate como<br><em>tratas a quien quieres</em>', 'Vuelve a este cuaderno cuando lo necesites: cualquier día puede ser el día 1. Para respirar, escribir y más prácticas gratis, visita');
L.toPdf(L.doc('Cuaderno de Amor Propio', B.P), path.join(__dirname, 'out', 'cuaderno-amor-propio.pdf')).then(() => console.log('amor propio pages', B.count()));
