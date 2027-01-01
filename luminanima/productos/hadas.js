// Guía de pago: «El Pequeño Pueblo: hadas, duendes y elfos del folclore» → out/guia-pequeno-pueblo.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps, checks } = require('./bookkit');

function fairy(size = 60, halo = false) {
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#d6af5b"/></linearGradient>
  <radialGradient id="fh" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#fh)"/>' : ''}
  <path d="M50 52 C30 20 8 26 14 44 C18 56 36 58 50 52Z M50 52 C70 20 92 26 86 44 C82 56 64 58 50 52Z" fill="none" stroke="url(#fg)" stroke-width="2"/>
  <path d="M50 54 C36 66 22 80 32 86 C40 90 46 74 50 56Z M50 54 C64 66 78 80 68 86 C60 90 54 74 50 56Z" fill="none" stroke="url(#fg)" stroke-width="1.6" opacity=".85"/>
  <path d="M28 40 C34 36 40 40 44 46 M72 40 C66 36 60 40 56 46" fill="none" stroke="#e7cf8f" stroke-width=".8" opacity=".7"/>
  <circle cx="50" cy="50" r="4" fill="#fff4da"/><path d="M50 46 L50 32 M50 32 l-3 -4 M50 32 l3 -4" stroke="#e7cf8f" stroke-width="1" fill="none"/>
  ${[[20, 14], [84, 16], [10, 70], [90, 72], [50, 8]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 1.4 : 2}" fill="#f3e2b0"/>`).join('')}</svg>`;
}

const B = book('El Pequeño Pueblo · Luminanima', fairy, 900);
const { page, head, divider } = B;
const being = (name, where, text, tale, gift) => `
  <div class="box" style="padding:2.6mm 4.5mm;margin:1.8mm 0">
    <div style="display:flex;justify-content:space-between;align-items:baseline"><span style="font-family:Literata;font-size:13.5pt">${name}</span><span class="kicker" style="margin:0;font-size:6.8pt">${where}</span></div>
    <div style="font-size:9.3pt;line-height:1.38">${esc(text)}</div>
    <div style="font-size:8.9pt;line-height:1.38;margin-top:1mm"><i>Cuentan que…</i> ${esc(tale)}</div>
    <div class="muted" style="font-size:8.8pt;margin-top:1mm">Su lección: ${esc(gift)}</div>
  </div>`;

page('dark', `
  <div class="center" style="margin-top:28mm">${fairy(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Guía de folclore · Luminanima</div>
    <h1 style="font-size:44pt">El Pequeño <em style="font-style:italic">Pueblo</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">Hadas, duendes y elfos del folclore</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Leyendas, un jardín de hadas, noches mágicas<br>y juegos de imaginación para todas las edades</p>
  </div>`, 901);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Antes de que hubiera libros</h2>
  <p>En cada valle de Europa, alguien contaba al calor del fuego que en la fuente vivía una dama de cabellos de oro, que en el bosque bailaban seres de luz o que un duende escondía las cosas de la casa. Esas historias, que hoy llamamos folclore, enseñaban a respetar el agua, el bosque y la hospitalidad, y a mirar el mundo con asombro.</p>
  <p>Esta guía reúne a los seres más queridos de ese pequeño pueblo, de Asturias a Escandinavia, y te propone formas de traer su magia a casa: un jardín de hadas, las noches del calendario en que se dejaban ver, ofrendas respetuosas con la naturaleza y juegos de escritura e imaginación.</p>
  <div class="orn">${fairy(16)}</div>
  <h3>Cómo usar esta guía</h3>
  ${dots(['<b>Léela como un libro de cuentos:</b> en voz alta, en familia o a solas.', '<b>Haz el jardín de hadas</b> de la Parte 2 en una tarde.', '<b>Apunta las noches mágicas</b> del calendario y celébralas.', '<b>Escribe y dibuja</b> en las páginas de la Parte 3.'])}
  <div class="box gold" style="margin-top:5mm"><b>Una nota honesta:</b> aquí contamos las hadas, los duendes y los elfos como lo que son: folclore, cuentos y tradición popular. No prometemos que concedan deseos. Lo que sí hacen es invitarnos a cuidar la naturaleza, a jugar y a imaginar.</div>`);

B.toc([
  ['Parte 1 · Quiénes son', ''], ['Hadas de la península', 'Xanas, mouras, lamias, anjanas, encantadas'], ['Hadas y elfos de Europa', 'Aos sí, elfos, huldras'], ['Duendes de la casa', 'Trasgos, follets, menutos'],
  ['Parte 2 · Traerlos a casa', ''], ['Tu jardín de hadas', 'Paso a paso'], ['Ofrendas y buenas costumbres', ''], ['Plantas para el jardín', 'Seguras y a evitar'], ['Las noches mágicas', 'Calendario 2027'],
  ['Parte 3 · Imaginar', ''], ['Escribe tu propia leyenda', ''], ['Carta al pequeño pueblo', 'Hoja'], ['Mi jardín de hadas', 'Hoja'], ['Juegos en familia', ''],
]);

divider('Parte 1', 'Quiénes son', 'De las fuentes de Asturias a los bosques de Noruega: el pequeño pueblo tiene muchos nombres.');

page('light', `
  ${head('España y Portugal', 'Hadas de la península', 'Casi todas viven junto al agua y guardan tesoros. Todas premian la bondad y castigan la codicia.')}
  ${being('Xanas', 'Asturias', 'Pequeñas damas del agua, de cabellos larguísimos, que viven en fuentes, ríos y cuevas. Hilan madejas de oro y peinan su pelo con peines de oro al sol.', 'la mañana de San Juan, quien encuentra a una xana peinándose junto a la fuente puede romper su encantamiento con un gesto de bondad.', 'cuidar las fuentes y el agua limpia.')}
  ${being('Mouras', 'Galicia y norte de Portugal', 'Mujeres encantadas que guardan tesoros en los castros, las mámoas y las piedras antiguas. Aparecen tendiendo madejas de oro al sol.', 'a quien guarda su secreto le dan riquezas; a quien lo cuenta, se le convierten en carbón.', 'respetar los lugares antiguos y guardar lo que nos confían.')}
  ${being('Lamias', 'País Vasco', 'Seres de los ríos con pies de pato o de gallina que se peinan con peines de oro a la luz de la luna. Construyen puentes y dólmenes en una sola noche.', 'si alguien les roba el peine, no descansan hasta recuperarlo.', 'no tomar lo que no es nuestro.')}
  ${being('Anjanas', 'Cantabria', 'Hadas buenas de los bosques, con bastón de espino y túnica de flores, que ayudan a los pobres y a los animales heridos.', 'cada cuatro años, la noche de San Juan, reparten rosas de oro a quien ha sido bueno.', 'ayudar sin esperar nada a cambio.')}
  ${being('Encantadas y goges', 'Aragón y Cataluña', 'Damas de las aguas y de las cuevas del Pirineo que lavan su ropa blanca en los ríos la noche de San Juan.', 'quien ve su colada tendida al amanecer tendrá un año afortunado.', 'madrugar para ver la belleza.')}`);

page('light', `
  ${head('Europa', 'Hadas y elfos de Europa', 'Del Atlántico a los fiordos, el pequeño pueblo cambia de forma pero no de alma.')}
  ${being('Aos sí', 'Irlanda y Escocia', 'El «pueblo de las colinas», que vive bajo los túmulos antiguos. Son nobles, hermosos y muy sensibles a la falta de respeto.', 'en Beltane y Samhain, las puertas de sus colinas se abren y se oye su música.', 'no estropear los círculos de setas ni los espinos solitarios.')}
  ${being('Elfos de luz', 'Escandinavia', 'Seres luminosos de los bosques y praderas, más bellos que el sol, que bailan en la niebla del amanecer.', 'quien entra en un corro de elfos baila una noche y, al salir, han pasado cien años.', 'no perder la noción del tiempo en lo que nos atrapa.')}
  ${being('Huldras', 'Noruega y Suecia', 'Mujeres del bosque, bellísimas de frente, con cola de vaca o espalda de corteza. Cuidan el ganado de quien las trata bien.', 'un joven que se casó con una huldra la trató con cariño, y ella se volvió completamente humana.', 'la amabilidad transforma.')}
  ${being('Hadas madrinas', 'Francia e Italia', 'Las fées de los cuentos, que asisten a los nacimientos y conceden dones a los recién nacidos.', 'si se olvida invitar a una al bautizo, su regalo puede ser un encantamiento.', 'no dejar a nadie fuera.')}
  ${being('Tylwyth Teg', 'Gales', 'La «familia hermosa»: hadas rubias que viven bajo los lagos y bailan en círculos en las noches de luna.', 'un pastor se casó con una dama del lago con una condición: no tocarla nunca con hierro. Cuando lo olvidó, ella volvió al agua con todo su ganado.', 'cumplir las promesas.')}
  <div class="box gold" style="font-size:9.4pt"><b>¿Y Campanilla?</b> Las hadas pequeñas con alas de mariposa son sobre todo una imagen de la época victoriana y de los libros infantiles. En el folclore antiguo, las hadas solían ser del tamaño de una persona.</div>`);

page('light', `
  ${head('En casa', 'Duendes de la casa', 'Los más cercanos del pequeño pueblo: viven bajo nuestro techo, ayudan si se les trata bien y hacen travesuras si se les olvida.')}
  ${being('El duende', 'Castilla y toda la península', 'Su nombre viene de «dueño de casa»: el espíritu que habita un hogar. A menudo se le describe como un frailecillo pequeño, con hábito y capucha.', 'una familia se mudó para librarse de su duende y, al llegar, lo oyeron decir desde el carro: «¡Ya nos mudamos!».', 'lo que llevamos dentro viaja con nosotros.')}
  ${being('Trasgos', 'Asturias, Cantabria y León', 'Duendecillos con gorro rojo y una mano agujereada. Hacen las tareas de la casa de noche, o lo desordenan todo si están de mal humor.', 'para librarse de uno, se le pide que recoja un puñado de linaza con su mano agujereada; como no puede, se marcha avergonzado.', 'el orden y el buen humor en casa.')}
  ${being('Follets', 'Cataluña', 'Duendes juguetones que se esconden en los rincones y pueden llevar al caballo a galopar de noche.', 'se dice que caben en una aguja, y que quien los encierra en un canuto de agujas tiene un ayudante para siempre.', 'la curiosidad y el juego.')}
  ${being('Menutos y diaños', 'Galicia y Asturias', 'Seres traviesos que se transforman en animales para gastar bromas a los caminantes.', 'el diaño burlón se convierte en cordero perdido y, cuando lo cargas, se ríe en tu espalda.', 'no fiarse de las apariencias.')}
  ${being('Tomte y nisse', 'Escandinavia', 'El viejecito de barba blanca y gorro rojo que cuida la granja. En Navidad se le deja un cuenco de gachas con mantequilla.', 'una Navidad, el granjero olvidó la mantequilla, y el tomte, enfadado, mezcló todas las vacas.', 'agradecer a quien nos cuida.')}
  <p class="muted" style="font-size:9pt">De estas tradiciones viene la costumbre moderna del «elfo de Navidad» que se esconde en casa durante diciembre: un juego familiar muy reciente con raíces muy antiguas.</p>`);

divider('Parte 2', 'Traerlos a casa', 'Un jardín de musgo, unas ofrendas respetuosas y las noches en que, según los cuentos, la puerta entre mundos está abierta.');

page('light', `
  ${head('Manualidad · 1–2 horas', 'Tu jardín de hadas', 'En una maceta ancha, una bandeja o un trozo de jardín. Perfecto para hacer en familia.')}
  <div class="two"><div><h3 style="margin-top:0">Qué necesitas</h3>${dots(['Una maceta ancha, bandeja o caja de madera', 'Tierra y musgo de vivero', 'Plantas pequeñas (ver la página de plantas)', 'Piedras, piñas, ramitas, conchas', 'Opcional: puerta o casita en miniatura, luz LED'])}</div>
  <div><h3 style="margin-top:0">Ideas de paisaje</h3>${dots(['Un camino de piedrecitas', 'Un estanque con una tapa de agua', 'Un banco de ramitas', 'Una escalera de palitos hacia una planta alta', 'Un círculo de piedras para bailar'])}</div></div>
  ${steps([['Elige el lugar', 'Con luz suave, cerca de una ventana o en el balcón.'], ['Crea el terreno', 'Llena de tierra y haz relieve: una colina, un valle, un claro en el centro.'], ['Planta', 'Coloca las plantas pequeñas y cubre el suelo con musgo.'], ['Construye', 'Añade la puerta, el camino y los detalles. Deja siempre el claro libre.'], ['Haz la invitación', 'Deja una flor y un poco de agua en el claro, y escribe una nota diminuta de bienvenida.'], ['Cuídalo', 'Riega con pulverizador, cambia los detalles con cada estación y quita lo que se estropee.']])}`);

page('light', `
  ${head('Respeto', 'Ofrendas y buenas costumbres', 'En los cuentos, el pequeño pueblo premia a quien es generoso, respetuoso y discreto. Estas son sus normas, en versión ecológica.')}
  <div class="two"><div><h3 style="margin-top:0">Ofrendas tradicionales</h3>${dots(['Una flor fresca o pétalos', 'Agua limpia en una concha', 'Una gota de miel (fuera de casa no, atrae insectos)', 'Una miga de pan sin sal', 'Una canción o un poema'])}</div>
  <div><h3 style="margin-top:0">Nunca</h3>${dots(['Purpurina, plástico ni cintas que no se descomponen', 'Comida que dañe a pájaros o erizos (chocolate, sal, pan en exceso)', 'Velas al aire libre ni sin vigilar', 'Arrancar musgo, piedras o plantas del bosque', 'Dejar restos en fuentes y ríos'])}</div></div>
  <h3>Las normas del pequeño pueblo</h3>
  ${dots(['<b>Da las gracias</b> al entrar en un bosque y al salir.', '<b>Deja las cosas mejor</b> de lo que las encontraste: recoge una basura del camino.', '<b>No pises los corros de setas</b> ni rompas ramas por romperlas.', '<b>Guarda los secretos</b> que te cuentan.', '<b>Sé generosa o generoso</b> con quien lo necesita: es lo que más premian las anjanas.'])}
  <div class="box gold" style="margin-top:4mm"><b>Para pensar:</b> en casi todas las leyendas, las hadas ponen a prueba la bondad de las personas. La verdadera ofrenda es cuidar el mundo que compartimos.</div>`);

const PL = [
  ['Musgo (de vivero)', 'Suelo y alfombra', 'Seguro. Pulverizar a menudo.'], ['Tomillo rastrero', 'Prados en miniatura', 'Seguro para niños y mascotas.'], ['Helxine (lágrimas de bebé)', 'Céspedes de hadas', 'Seguro. Necesita humedad.'], ['Violetas', 'Flores de hadas por excelencia', 'Seguras.'], ['Margaritas', 'Coronas y collares', 'Seguras.'], ['Suculentas pequeñas', 'Árboles en miniatura', 'La mayoría son seguras; evita el jade si hay gatos.'], ['Romero', 'Bosque aromático', 'Seguro para mascotas.'], ['Fresas silvestres', 'Frutos del jardín', 'Seguras y comestibles.'],
];
const BAD = ['Dedalera', 'Adelfa', 'Lirio del valle', 'Hiedra', 'Potus', 'Narcisos (bulbo)', 'Ricino', 'Tejo'];
page('light', `
  ${head('Plantas', 'Plantas para el jardín', 'Pequeñas, resistentes y seguras para casas con niños y animales.')}
  <table><thead><tr><th>Planta</th><th>Para qué</th><th>Ten en cuenta</th></tr></thead><tbody>
  ${PL.map(([a, b, c]) => `<tr><td style="font-family:Literata;font-size:11pt">${a}</td><td>${b}</td><td class="muted">${c}</td></tr>`).join('')}</tbody></table>
  <div class="box" style="font-size:9.4pt;border-color:#e6b9a8;background:#fff6f2;margin-top:4mm"><b>Evítalas si hay niños o mascotas (son tóxicas):</b> ${BAD.join(', ')}. Muchas aparecen en los cuentos de hadas, pero son peligrosas si se muerden o se tocan los ojos después. Las setas de los corros de hadas, solo para mirar: nunca se comen.</div>
  <h3>Mis plantas</h3>${lines(6, 'tight')}`);

const NIGHTS = [
  ['Imbolc', 'lunes 1 de febrero', 'Las hadas despiertan con la primera luz.'], ['Beltane', 'noche del 30 de abril', 'Las colinas se abren y se oye su música.'], ['San Juan', 'noche del 23 de junio', 'Xanas, anjanas y encantadas junto a las fuentes.'], ['Solsticio de verano', 'lunes 21 de junio', 'El día más largo, para los elfos de luz.'], ['Lunas llenas', 'cada mes', 'Las lamias se peinan a la luz de la luna.'], ['Samhain', 'noche del 31 de octubre', 'El velo entre mundos es fino.'], ['Yule y Navidad', '22–25 de diciembre', 'Tomtes, nisses y el duende de casa.'],
];
page('light', `
  ${head('Calendario', 'Las noches mágicas de 2027', 'Las fechas en que, según los cuentos, el pequeño pueblo se deja ver. Hemisferio norte; en el sur, Beltane y Samhain se intercambian.')}
  <table><thead><tr><th>Noche</th><th>Fecha 2027</th><th>Qué cuentan</th><th style="width:20mm">Lo celebro</th></tr></thead><tbody>
  ${NIGHTS.map(([a, b, c]) => `<tr style="height:11mm"><td style="font-family:Literata;font-size:11pt">${a}</td><td>${b}</td><td class="muted">${c}</td><td>☐</td></tr>`).join('')}</tbody></table>
  <h3>Ideas para esas noches</h3>
  ${checks(['Leer una leyenda en voz alta', 'Renovar el jardín de hadas', 'Un paseo al atardecer', 'Dejar una flor en el claro', 'Escribir una carta al pequeño pueblo', 'Mirar la luna sin pantallas', 'Contar un cuento inventado', 'Hacer una corona de flores'])}`);

divider('Parte 3', 'Imaginar', 'Leyendas propias, cartas y juegos: el pequeño pueblo vive mientras alguien lo cuenta.');

page('light', `
  ${head('Escritura creativa', 'Escribe tu propia leyenda', 'Todas las leyendas siguen un esquema sencillo. Úsalo para inventar la tuya, a solas o en familia.')}
  ${steps([['Un lugar', '¿Dónde vive tu ser? Una fuente, un árbol del parque, el desván de tu casa.'], ['Un ser', '¿Cómo es? ¿Qué lleva? ¿Qué le gusta y qué le enfada?'], ['Un encuentro', '¿Quién lo ve, cuándo y por qué?'], ['Una prueba', '¿Qué pide el ser a la persona? ¿Qué elige ella?'], ['Un regalo o una lección', '¿Cómo termina? ¿Qué aprende quien escucha la historia?']])}
  <h3>Mi leyenda</h3>${lines(15, 'tight')}`);

page('light', `
  <div class="center">${fairy(46)}<div class="kicker" style="margin-top:2mm">Hoja</div><h2>Carta al pequeño pueblo</h2></div>
  <p class="muted center">Escríbela en una noche mágica y déjala en tu jardín de hadas (o guárdala en un sobre).</p>
  <p style="font-family:Literata;font-size:13pt;margin-top:6mm">Querido pequeño pueblo:</p>
  ${lines(14, 'tight')}
  <p style="font-family:Literata;font-size:12pt;text-align:right;margin-top:4mm">Con cariño, ____________________</p>`);

page('light', `
  <div class="kicker">Hoja</div><h2>Mi jardín de hadas</h2>
  <p class="muted">Dibújalo desde arriba y anota qué cambiaste en cada estación.</p>
  <div style="border:.35mm dashed #c9b27a;border-radius:50%;width:150mm;height:150mm;margin:4mm auto;background:#fff"></div>
  <table><tbody>${['Primavera', 'Verano', 'Otoño', 'Invierno'].map((t) => `<tr style="height:10mm"><td style="font-family:Literata;width:30mm">${t}</td><td></td></tr>`).join('')}</tbody></table>`);

page('light', `
  ${head('En familia', 'Juegos del pequeño pueblo', 'Para jugar con niños (o con tu niña o niño interior).')}
  ${dots([
    '<b>La búsqueda de hadas:</b> en un paseo, buscad casas de hadas en los huecos de los árboles, puertas en las raíces y mesas en las setas.',
    '<b>El cartero del bosque:</b> dejad una carta en el jardín de hadas y, al día siguiente, una persona adulta contesta con una nota diminuta.',
    '<b>Las huellas de purpurina… de harina:</b> unas huellas diminutas de harina junto al jardín (se limpian con un paño).',
    '<b>La coleccionista:</b> cada uno busca un objeto natural bonito y cuenta qué ser del pequeño pueblo lo perdió.',
    '<b>El cuento encadenado:</b> uno empieza una leyenda con una frase, el siguiente añade otra, y así hasta el final.',
    '<b>El mapa mágico:</b> dibujad el mapa de vuestro barrio con los lugares donde viviría cada ser.',
    '<b>La noche de las lamias:</b> en luna llena, miradla juntos y peinaos el pelo contando la leyenda.',
  ])}
  <h3>Nuestras ideas</h3>${lines(5, 'tight')}`);

B.closing('Que nunca te falte<br><em>el asombro</em>', 'Vuelve a estas leyendas en cada noche mágica. Para rituales de luna, la Rueda del Año y tu carta del día, visita');
L.toPdf(L.doc('El Pequeño Pueblo', B.P), path.join(__dirname, 'out', 'guia-pequeno-pueblo.pdf')).then(() => console.log('hadas pages', B.count()));
