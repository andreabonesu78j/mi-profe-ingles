// Producto de pago: «Mercurio retrógrado 2027» → out/mercurio-retrogrado-2027.pdf
// Fechas calculadas con PyEphem (estaciones a la hora, sombras incluidas).
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps, checks } = require('./bookkit');
const { SIGNS, EL, g, wheel } = require('./astrokit');

const ORDER = SIGNS.map((s) => s.name);
const house = (sign, other) => ((ORDER.indexOf(other) - ORDER.indexOf(sign) + 12) % 12) + 1;
const AREA = [null, 'tu imagen y cómo te presentas', 'tu dinero y lo que valoras', 'tus mensajes, estudios y trayectos', 'tu hogar y tu familia',
  'el amor, la creatividad y el ocio', 'tu trabajo diario y tus rutinas de salud', 'la pareja y los acuerdos', 'el dinero compartido y la intimidad',
  'los viajes, los estudios y tus creencias', 'tu carrera y tus metas', 'tus amistades y proyectos de grupo', 'el descanso y tu mundo interior'];

const P = [
  {
    n: 1, title: 'Primer periodo', signs: 'De Piscis a Acuario',
    pre: '25 de enero', retro: '9 de febrero', dir: '3 de marzo', post: '23 de marzo',
    mx: 'En México: retrógrado el 9 de febrero (mediodía) y directo el 3 de marzo (mañana).',
    s1: 'Piscis', s2: 'Acuario',
    tema: 'Empieza en Piscis, el signo de los sueños y la intuición, y retrocede hasta Acuario, el de las amistades, los grupos y la tecnología. Es un periodo para escuchar lo que sientes antes de explicarlo, revisar tus proyectos de futuro y reconectar con amistades que se habían quedado lejos. También es buen momento para ordenar tu móvil, tus contraseñas y tus redes.',
    revisa: ['Mensajes que se pueden malinterpretar: léelos dos veces antes de enviar.', 'Tus metas para el año: ¿siguen siendo tuyas?', 'Grupos, comunidades y redes en las que estás: ¿te suman?', 'Copias de seguridad, contraseñas y aplicaciones.'],
    ritual: 'Una noche de este periodo, escribe a mano una carta a tu yo de dentro de un año. Guárdala en un sobre con la fecha y ábrela en febrero de 2028.',
  },
  {
    n: 2, title: 'Segundo periodo', signs: 'De Cáncer a Géminis',
    pre: '26 de mayo', retro: '10 de junio', dir: '4 de julio', post: '19 de julio',
    mx: 'En México: retrógrado el 10 de junio (mediodía) y directo el 4 de julio (tarde).',
    s1: 'Cáncer', s2: 'Géminis',
    tema: 'Empieza en Cáncer, el signo del hogar, la familia y la memoria, y vuelve a Géminis, el de las palabras, los trámites y los trayectos. Puede que vuelvan recuerdos, conversaciones pendientes con la familia o asuntos de la casa. Es buen momento para ordenar fotos y papeles, revisar documentos antes de las vacaciones y cuidar cómo hablamos con quien más queremos.',
    revisa: ['Documentos de viaje, reservas y billetes antes del verano.', 'Conversaciones pendientes con tu familia.', 'Arreglos de casa: mejor planificar que empezar con prisa.', 'Fotos, recuerdos y papeles antiguos: ordena y suelta.'],
    ritual: 'Elige un cajón o una caja de recuerdos. Ordénala con calma, quédate solo con lo que te emociona y escribe en una nota qué aprendiste de esa etapa.',
  },
  {
    n: 3, title: 'Tercer periodo', signs: 'De Escorpio a Libra',
    pre: '17 de septiembre', retro: '7 de octubre', dir: '28 de octubre', post: '13 de noviembre',
    mx: 'En México: retrógrado el 7 de octubre (mañana) y directo el 28 de octubre (mañana).',
    s1: 'Escorpio', s2: 'Libra',
    tema: 'Empieza en Escorpio, el signo de lo profundo, lo íntimo y el dinero compartido, y retrocede a Libra, el de la pareja y los acuerdos. Pueden salir a la luz verdades que estaban guardadas, o temas de pareja que pedían conversación. Revisa contratos, deudas, seguros y cuentas en común, y escucha con paciencia antes de responder.',
    revisa: ['Contratos, seguros, deudas y cuentas compartidas.', 'Acuerdos con tu pareja, socias o socios.', 'Lo que callas por miedo a incomodar.', 'Suscripciones y pagos automáticos que ya no usas.'],
    ritual: 'Escribe en un papel lo que quieres dejar de cargar. Léelo en voz alta, rómpelo en trozos pequeños y tíralo. Después escribe un acuerdo nuevo contigo.',
  },
];

const B = book('Mercurio retrógrado 2027 · Luminanima', wheel, 6100);
const { page, head, divider } = B;

page('dark', `
  <div class="center" style="margin-top:26mm">${wheel(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Guía práctica · Luminanima</div>
    <h1 style="font-size:42pt">Mercurio <em style="font-style:italic">retrógrado</em> 2027</h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">Revisar, retomar, reconectar</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Las fechas exactas, qué significa para tu signo<br>y páginas para escribir en cada periodo</p>
  </div>`, 6101);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>¿Qué es Mercurio retrógrado?</h2>
  <p>Tres o cuatro veces al año, visto desde la Tierra, Mercurio parece frenar y caminar hacia atrás en el cielo. Es una ilusión óptica: el planeta no cambia de rumbo, pero como la Tierra y Mercurio giran alrededor del Sol a velocidades distintas, durante unas semanas lo vemos retroceder.</p>
  <p>En astrología, Mercurio habla de la mente, las palabras, los mensajes, los trámites, los viajes cortos y la tecnología. Cuando está retrógrado, la tradición invita a mirar hacia atrás: revisar, corregir, terminar lo pendiente y reconectar.</p>
  <div class="box gold" style="margin-top:4mm"><b>Sin miedo.</b> Mercurio retrógrado no es un castigo ni trae mala suerte. Es una pausa natural para ir más despacio. La vida sigue: puedes firmar, viajar o comprar si lo necesitas; solo revisa con un poco más de calma.</div>
  <div class="orn">${wheel(16)}</div>
  <h3>Las cuatro fases de cada periodo</h3>
  ${steps([
    ['Sombra previa', 'Unas dos semanas antes. Mercurio pasa por los grados que luego repasará. Empiezan a aparecer los temas.'],
    ['Retrógrado', 'Unas tres semanas. Tiempo de revisar, corregir y retomar.'],
    ['Directo', 'Mercurio vuelve a avanzar. Las cosas se desatascan poco a poco.'],
    ['Sombra posterior', 'Unas dos semanas más. Integra lo que aprendiste y toma las decisiones que esperaste.'],
  ])}`);

page('light', `
  ${head('Calendario', 'Mercurio retrógrado en 2027', 'Fechas en hora de España peninsular. En América pueden caer unas horas antes.')}
  <table style="width:100%;border-collapse:collapse;font-size:10pt;margin-top:3mm">
    <tr style="color:#8a6a2a;font-size:8pt;text-transform:uppercase;letter-spacing:.08em"><td>Periodo</td><td>Sombra previa</td><td>Retrógrado</td><td>Directo</td><td>Fin de la sombra</td></tr>
    ${P.map((p) => `<tr style="border-top:.2mm solid #e8dfc8"><td style="padding:3mm 0"><b>${p.title}</b><br><span class="muted" style="font-size:8.6pt">${p.signs}</span></td><td>${p.pre}</td><td><b>${p.retro}</b></td><td><b>${p.dir}</b></td><td>${p.post}</td></tr>`).join('')}
  </table>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4mm;margin-top:6mm">
    ${P.map((p) => `<div class="box"><div class="kicker" style="margin:0 0 1mm">${p.title}</div><p style="font-size:9.4pt;margin:0">${esc(p.mx)}</p></div>`).join('')}
  </div>
  <h3>Apunta en tu agenda</h3>
  <p style="font-size:10.4pt">Marca con un color las semanas de sombra y con otro las semanas retrógradas. Así sabrás cuándo conviene dejar margen en tus planes, revisar dos veces y no tomarte los malentendidos como algo personal.</p>
  ${lines(5, 'tight')}`);

page('light', `
  ${head('Antes, durante y después', 'Tu lista práctica', 'Pequeños gestos que hacen cada periodo más fácil.')}
  <h3>Antes (en la sombra previa)</h3>
  ${checks(['Haz copia de seguridad del móvil y del ordenador', 'Revisa el coche, la bici o el transporte que usas', 'Termina los trámites que puedas', 'Confirma reservas, billetes y citas', 'Anota los temas que empiezan a aparecer', 'Deja margen en tu agenda'])}
  <h3>Durante (retrógrado)</h3>
  ${checks(['Relee los mensajes importantes antes de enviarlos', 'Lee la letra pequeña antes de firmar', 'Retoma proyectos que dejaste a medias', 'Reconecta con alguien a quien echas de menos', 'Ordena papeles, fotos y archivos', 'Escucha más y responde más despacio', 'Sal con tiempo: los retrasos son más probables', 'Descansa: tu mente también necesita pausa'])}
  <h3>Después (directo y sombra posterior)</h3>
  ${checks(['Toma las decisiones que estabas esperando', 'Lanza lo que preparaste', 'Agradece lo que aprendiste', 'Escribe qué harías distinto la próxima vez'])}`);

page('light', `
  ${head('Las palabras con «re»', 'Doce ideas para aprovecharlo', 'Mercurio retrógrado es el momento de todo lo que empieza por «re».')}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm 7mm;margin-top:3mm;font-size:10.2pt">
  ${[['Revisar', 'textos, presupuestos y contratos'], ['Retomar', 'un curso o un proyecto que dejaste'], ['Reconectar', 'con una amistad antigua'], ['Reorganizar', 'tu armario, tu escritorio o tu móvil'], ['Reparar', 'lo que lleva tiempo roto'], ['Releer', 'un libro que te marcó'], ['Recordar', 'lo que ya aprendiste'], ['Reflexionar', 'antes de responder'], ['Reescribir', 'tus metas con palabras nuevas'], ['Reciclar', 'lo que ya no usas'], ['Reconciliar', 'cuando tú también quieras'], ['Reposar', 'tu mente: dormir bien también es revisar']].map(([a, b]) => `<div style="border-bottom:.2mm solid #e8dfc8;padding:2mm 0"><b style="font-family:Literata;font-size:12pt">${a}</b><br>${b}</div>`).join('')}
  </div>
  <div class="box gold" style="margin-top:6mm"><b>Mitos frecuentes.</b> «No se puede firmar nada»: sí se puede, solo revisa con calma. «Todo sale mal»: no; lo que se nota es la prisa. «Es solo para algunos signos»: afecta a todo el mundo, pero cada signo lo vive en un área distinta de su vida.</div>`);

divider('Los tres periodos', 'Mercurio retrógrado, paso a paso', 'Para cada periodo: su tema, qué revisar, un pequeño ritual, cómo lo vive cada signo y páginas para escribir.');

P.forEach((p) => {
  page('light', `
    ${head(p.signs, p.title + ': del ' + p.retro + ' al ' + p.dir, 'Sombra desde el ' + p.pre + ' hasta el ' + p.post + '.')}
    <p style="font-size:10.8pt;line-height:1.6">${esc(p.tema)}</p>
    <h3>Qué revisar</h3>${dots(p.revisa.map(esc))}
    <div class="box gold" style="margin-top:4mm"><div class="kicker" style="margin:0 0 1mm">Pequeño ritual</div><p style="margin:0;font-size:10.4pt">${esc(p.ritual)}</p></div>
    <h3>Antes de empezar: ¿qué tengo pendiente en estas áreas?</h3>${lines(7, 'tight')}`);
  page('light', `
    <div class="kicker">${p.title} · ${p.signs}</div><h2 style="margin-top:1mm">Cómo lo vive cada signo</h2>
    <p class="muted" style="font-size:9.6pt">Lee tu signo solar y también tu ascendente.</p>
    <table style="width:100%;border-collapse:collapse;font-size:10.6pt;margin-top:2mm">
    ${SIGNS.map((s) => {
      const h1 = house(s.name, p.s1), h2 = house(s.name, p.s2);
      return `<tr style="border-top:.2mm solid #e8dfc8;vertical-align:top"><td style="width:32mm;padding:3.2mm 0"><span style="color:${EL[s.element]}">${g(s.glyph)}</span> <b>${s.name}</b></td><td style="padding:3.2mm 0">Revisa ${AREA[h1]}, y después ${AREA[h2]}.</td></tr>`;
    }).join('')}
    </table>`);
  page('light', `
    ${head(p.title, 'Mi diario de este periodo', p.signs + ' · del ' + p.pre + ' al ' + p.post)}
    ${['¿Qué temas o personas han vuelto a aparecer?', '¿Qué estoy revisando o corrigiendo?', '¿Qué malentendido me ha enseñado algo?', '¿Qué decisión tomo ahora que Mercurio avanza de nuevo?'].map((q) => `<h3 style="margin:3mm 0 0">${q}</h3>${lines(4, 'tight')}`).join('')}`);
});

B.closing('Más despacio,<br><em>más claro</em>', 'Mira cada semana cómo te afecta el cielo en tu horóscopo semanal gratis, en');
L.toPdf(L.doc('Mercurio retrógrado 2027', B.P), path.join(__dirname, 'out', 'mercurio-retrogrado-2027.pdf')).then(() => console.log('mercurio pages', B.count()));
