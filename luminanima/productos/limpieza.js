// Dos guías de pago: «Limpieza y bendición del hogar» y «Limpieza energética personal».
// node limpieza.js → out/guia-limpieza-hogar.pdf + out/guia-limpieza-personal.pdf
const fs = require('fs');
const path = require('path');
const L = require('./lib');
const { data, esc, moon, stars, lines, fmt, MONTHS, fullMoons, foot, localParts } = L;
const TZ = 'Europe/Madrid';

// ---------- ornaments ----------
function house(size = 60, halo = false) {
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4da"/><stop offset="1" stop-color="#d6af5b"/></linearGradient>
  <radialGradient id="hh" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="52" r="62" fill="url(#hh)"/>' : ''}
  <path d="M12 50 L50 16 L88 50" fill="none" stroke="url(#hg)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M22 46 V86 H78 V46" fill="none" stroke="url(#hg)" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M43 86 V64 a7 7 0 0 1 14 0 V86" fill="none" stroke="url(#hg)" stroke-width="3"/>
  <path d="M50 36 l2.2 5 5 .6 -3.8 3.4 1.1 5 -4.5-2.6 -4.5 2.6 1.1-5 -3.8-3.4 5-.6z" fill="#f3e2b0"/>
  <path d="M70 30 c-6 -8 4 -14 0 -22 M76 30 c-5 -7 4 -12 0 -19" fill="none" stroke="#f3e2b0" stroke-width="1.4" stroke-linecap="round" opacity=".8"/></svg>`;
}
function drop(size = 60, halo = false) {
  let leaves = '';
  for (let i = 0; i < 6; i++) leaves += `<path d="M50 50 C${42} ${30} ${46} ${16} 50 8 C${54} ${16} ${58} ${30} 50 50Z" transform="rotate(${i * 60} 50 50)" fill="none" stroke="#e7cf8f" stroke-width="1.1" opacity=".75"/>`;
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><linearGradient id="dg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#d6af5b"/></linearGradient>
  <radialGradient id="dh" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#dh)"/>' : ''}${leaves}
  <path d="M50 22 C60 38 68 48 68 60 a18 18 0 0 1 -36 0 C32 48 40 38 50 22Z" fill="url(#dg)" stroke="#c9a14f" stroke-width="1"/>
  <path d="M42 60 a8 8 0 0 0 8 8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/></svg>`;
}

const dots = (list) => `<ul class="dots">${list.map((t) => `<li>${t}</li>`).join('')}</ul>`;
const steps = (list) => `<ol class="steps">${list.map(([a, b]) => `<li><b>${esc(a)}</b>${esc(b)}</li>`).join('')}</ol>`;
const checks = (list, cols = 2) => `<div style="columns:${cols};column-gap:8mm;font-size:9.6pt">${list.map((r) => `<div style="display:flex;gap:2.5mm;align-items:flex-start;margin-bottom:2.2mm;break-inside:avoid"><span style="flex:0 0 4.2mm;height:4.2mm;border:.3mm solid #d6af5b;border-radius:1mm;margin-top:.8mm"></span><span>${esc(r)}</span></div>`).join('')}</div>`;
const phases27 = data.phases.filter((p) => localParts(p.ts, TZ).y === 2027);

function book(brand, icon, seedBase) {
  let n = 0;
  const P = [];
  const page = (cls, inner, seed) => {
    n++;
    const wm = cls.includes('light') ? `<div class="wm" style="opacity:.06">${icon(560)}</div>` : '';
    P.push(`<section class="page ${cls}">${cls.includes('dark') ? stars(seed || seedBase + n * 7) : ''}${wm}${inner}${n > 1 ? foot(brand, n) : ''}</section>`);
  };
  const head = (kicker, title, meta) => `
    <div style="display:flex;gap:6mm;align-items:center">${icon(58)}<div><div class="kicker" style="margin:0">${kicker}</div><h2 style="margin:0">${title}</h2></div></div>
    ${meta ? `<p class="muted" style="font-size:9.8pt;margin:3mm 0 2mm">${meta}</p>` : ''}`;
  const divider = (kicker, title, sub) => page('dark', `
    <div class="center" style="margin-top:64mm">${icon(120, true)}</div>
    <div class="center" style="margin-top:10mm"><div class="kicker">${kicker}</div><h1 style="font-size:40pt">${title}</h1>
    <p class="muted" style="font-size:12.5pt;max-width:130mm;margin:5mm auto 0">${sub}</p></div>`);
  const toc = (items) => page('light', `
    <div class="kicker">Contenido</div><h2>En esta guía</h2>
    <div style="margin-top:4mm">${items.map((t) => t[0].startsWith('Parte')
      ? `<div class="kicker" style="margin:4.5mm 0 1mm">${esc(t[0])}</div>`
      : `<div style="display:flex;align-items:baseline;gap:4mm;padding:2.1mm 0;border-bottom:.2mm solid #e8dfc8"><span style="font-family:Literata;font-size:12.5pt">${esc(t[0])}</span><span class="muted" style="margin-left:auto;font-size:8.8pt">${esc(t[1])}</span></div>`).join('')}</div>`);
  const closing = (title, text) => page('dark', `
    <div class="center" style="margin-top:46mm">${icon(120, true)}</div>
    <div class="center" style="margin-top:12mm"><h2 style="font-size:28pt">${title}</h2>
    <p class="muted" style="max-width:130mm;margin:6mm auto 0">${text}</p>
    <p style="font-family:Literata;font-size:15pt;color:#e2c47c">luminanima.com/espiritualidad-practica</p></div>
    <p class="muted center" style="position:absolute;left:22mm;right:22mm;bottom:22mm;font-size:7.6pt">© 2026 Luminanima. Guía para uso personal: puedes imprimirla tantas veces como quieras para ti, pero no revenderla ni compartirla. Contenido de bienestar y tradición popular; no sustituye el consejo médico, psicológico ni de seguridad.</p>`, 997);
  return { page, head, divider, toc, closing, P, count: () => n };
}

// =====================================================================
// 1. LIMPIEZA Y BENDICIÓN DEL HOGAR
// =====================================================================
{
  const B = book('Limpieza y bendición del hogar · Luminanima', house, 300);
  const { page, head, divider } = B;

  page('dark', `
    <div class="center" style="margin-top:30mm">${house(220, true)}</div>
    <div class="center" style="margin-top:12mm">
      <div class="kicker">Guía práctica · Luminanima</div>
      <h1 style="font-size:42pt">Limpieza y bendición <em style="font-style:italic">del hogar</em></h1>
      <p class="muted" style="font-size:12pt;margin-top:6mm">Rituales sencillos y seguros para que tu casa<br>vuelva a sentirse ligera, luminosa y tuya</p>
    </div>`, 301);

  page('light', `
    <div class="kicker">Bienvenida</div>
    <h2>Tu casa también necesita respirar</h2>
    <p>Hay días en que entramos en casa y la sentimos pesada aunque esté limpia. Otras veces la casa guarda el eco de una mala racha, de una enfermedad, de discusiones o simplemente de meses de prisas. En casi todas las culturas existen rituales para «limpiar» el hogar: abrir puertas y ventanas, barrer hacia fuera, quemar hierbas, poner sal, tocar campanas, bendecir con pan y agua.</p>
    <p>Esta guía reúne lo mejor de esas tradiciones en una versión sencilla, segura y práctica: aire, agua, sonido, tierra y luz. No necesitas comprar nada especial. Lo que transforma tu casa es la combinación de orden, limpieza y la intención con la que lo haces.</p>
    <div class="orn">${house(16)}</div>
    <h3>Cómo usar esta guía</h3>
    ${dots([
      '<b>Lee primero «Los cinco elementos»</b> para entender cada paso.',
      '<b>Elige tu versión:</b> el ritual completo (1–2 horas), la versión de 10 minutos o la limpieza mensual.',
      '<b>Usa las hojas</b> para hacer el mapa de tu casa y planificar por estancias.',
      '<b>Apunta en tu agenda</b> los cuartos menguantes y los cambios de estación de 2027 (al final de la guía).',
    ])}
    <div class="box gold" style="margin-top:6mm"><b>Una nota honesta:</b> estos rituales son tradiciones populares y gestos de cuidado. No sustituyen la ventilación de humedades, la revisión de instalaciones ni la ayuda profesional si en casa hay un problema de salud, convivencia o seguridad.</div>`);

  B.toc([
    ['Parte 1 · Entender', ''], ['Señales de que tu casa pide limpieza', ''], ['Los cinco elementos de la limpieza', 'Aire, agua, sonido, tierra, luz'],
    ['Parte 2 · Limpiar', ''], ['El ritual completo', '1–2 horas'], ['Versión de 10 minutos y limpieza mensual', ''], ['Habitación por habitación', '6 estancias'], ['Aguas de limpieza', '4 recetas seguras'], ['Sonido, aire y humo con cuidado', ''],
    ['Parte 3 · Bendecir y proteger', ''], ['Bendición de una casa nueva', 'Mudanzas'], ['Protección suave del hogar', 'Sal, plantas y umbral'], ['Plantas para el hogar', 'Con avisos para mascotas'],
    ['Hojas y calendario', ''], ['El mapa de mi casa', 'Hoja'], ['Limpieza de estación', 'Lista'], ['La intención de mi hogar', 'Hoja'], ['Calendario 2027', 'Menguantes y estaciones'],
  ]);

  divider('Parte 1', 'Entender', 'Antes de limpiar, mira tu casa con calma. Cada espacio cuenta cómo estás.');

  page('light', `
    ${head('Escucha tu casa', 'Señales de que tu casa pide limpieza', '')}
    <div class="two"><div><h3 style="margin-top:2mm">Señales</h3>${dots(['Te cuesta descansar o dormir en casa.', 'Evitas una habitación o un rincón.', 'Se acumulan papeles, ropa u objetos sin sitio.', 'Ha habido discusiones, enfermedad o una mala racha.', 'El aire se siente cargado o huele a cerrado.', 'Las plantas se marchitan aunque las riegas.', 'Llegas a casa y no te apetece estar.'])}</div>
    <div><h3 style="margin-top:2mm">Buenos momentos</h3>${dots(['Cada cambio de estación.', 'En cuarto menguante, la fase de soltar.', 'Antes de Año Nuevo o de tu cumpleaños.', 'Al mudarte o cuando alguien se va de casa.', 'Después de una enfermedad o una visita difícil.', 'Cuando empiezas un proyecto importante.'])}</div></div>
    <h3>Mi casa ahora mismo</h3>
    <p class="muted" style="font-size:9.6pt">Del 1 al 5, ¿cómo de ligera sientes tu casa hoy? ¿Qué habitación te pide más atención?</p>${lines(5, 'tight')}`);

  const EL = [
    ['Aire', 'Abrir ventanas y puertas renueva el ambiente y es el paso más poderoso. Quince minutos de corriente cambian la sensación de una casa.'],
    ['Agua', 'Limpiar superficies, suelos, pomos y la puerta de entrada con agua tibia y limón, vinagre o romero. El agua arrastra lo viejo.'],
    ['Sonido', 'Palmas en las esquinas, una campana, un cuenco o tu música favorita. El sonido «mueve» el ambiente y te cambia el ánimo.'],
    ['Tierra', 'La sal gruesa y las plantas. La sal se usa en muchas culturas para absorber y proteger; las plantas llenan de vida.'],
    ['Luz', 'Abrir cortinas, limpiar cristales y terminar con una vela o una lámpara cálida. La luz marca el final y el comienzo.'],
  ];
  page('light', `
    ${head('Lo esencial', 'Los cinco elementos de la limpieza', 'Todas las tradiciones de limpieza del hogar combinan, de una forma u otra, estos cinco elementos. Úsalos en este orden.')}
    ${EL.map(([t, x], i) => `<div style="display:flex;gap:5mm;align-items:flex-start;margin:3.6mm 0"><span style="flex:0 0 12mm;height:12mm;border-radius:50%;border:.4mm solid #d6af5b;display:grid;place-items:center;font-family:Literata;font-size:15pt;color:#b48c35">${i + 1}</span><div><div style="font-family:Literata;font-size:14pt">${t}</div><div style="font-size:10.2pt">${esc(x)}</div></div></div>`).join('')}
    <div class="box gold"><b>La clave:</b> primero sacar (aire, orden), después limpiar (agua, sonido) y por último llenar (tierra, luz). Si lo haces al revés, llenas un espacio que todavía no tiene sitio.</div>`);

  divider('Parte 2', 'Limpiar', 'Del ritual completo a los diez minutos: elige lo que tu casa y tu tiempo te permitan.');

  page('light', `
    ${head('1–2 horas · en cuarto menguante o cuando lo necesites', 'El ritual completo', '')}
    <div class="two"><div><h3 style="margin-top:0">Qué necesitas</h3>${dots(['Bolsas: tirar, reciclar, regalar', 'Cubo, paños y una de las aguas de limpieza', 'Un cuenco con sal gruesa', 'Música o una campanita', 'Una planta, flores o una vela'])}</div>
    <div><h3 style="margin-top:0">Antes de empezar</h3><p style="font-size:10.2pt">Quédate en la puerta de entrada, respira hondo tres veces y di tu intención: «Que mi casa sea un lugar de calma, alegría y descanso».</p></div></div>
    ${steps([
      ['Aire', 'Abre todas las ventanas, armarios y cajones durante quince minutos mientras pones música.'],
      ['Soltar', 'Recorre la casa con las bolsas. Lo roto se tira, lo que no usas se regala. Una habitación bien hecha vale más que cinco a medias.'],
      ['Agua', 'Limpia de arriba abajo y de dentro hacia fuera: estanterías, superficies, pomos, interruptores y, al final, la puerta de entrada.'],
      ['Barrer hacia fuera', 'Barre o aspira desde el fondo de la casa hacia la puerta, como si sacaras lo viejo.'],
      ['Sonido', 'Pasa por cada estancia dando palmadas en las esquinas o tocando la campana, de dentro hacia fuera.'],
      ['Sal', 'Pon el cuenco de sal en la habitación más cargada y déjalo una noche. Al día siguiente, tírala con agua.'],
      ['Luz y vida', 'Cierra las ventanas, enciende una vela o una lámpara cálida y coloca la planta o las flores. Da las gracias a tu casa.'],
    ])}`);

  page('light', `
    ${head('Cuando no tienes tiempo', 'Versión de 10 minutos', '')}
    ${steps([
      ['2 minutos', 'Abre las ventanas de la casa y pon una canción que te guste.'],
      ['5 minutos', 'Ordena la entrada: zapatos, llaves, bolsas y papeles. Limpia la puerta y el pomo.'],
      ['2 minutos', 'Da palmadas en las cuatro esquinas del salón y del dormitorio.'],
      ['1 minuto', 'Cierra, enciende una luz cálida y di: «Gracias, casa».'],
    ])}
    <div style="margin-top:4mm">${head('Cada mes', 'Limpieza mensual en el cuarto menguante', 'Un pequeño mantenimiento para que la casa no vuelva a cargarse.')}</div>
    ${checks(['Ventilar toda la casa 15 minutos', 'Vaciar papeleras y la nevera', 'Regalar o tirar 5 objetos', 'Cambiar sábanas y toallas', 'Limpiar la puerta de entrada', 'Regar y limpiar las plantas', 'Renovar el cuenco de sal', 'Borrar fotos y apps del móvil'])}`);

  const ROOMS = [
    ['La entrada', 'Es la boca de la casa: por ahí entra todo.', 'Despeja zapatos y llaves, limpia el felpudo y la puerta, pon algo que te dé la bienvenida (una planta, una foto, una luz).'],
    ['La cocina', 'El corazón que alimenta.', 'Vacía lo caducado, limpia fogones y horno, deja la encimera despejada y un frutero lleno a la vista.'],
    ['El salón', 'El lugar de estar y compartir.', 'Retira lo acumulado en mesas y sofás, abre cortinas, mueve los cojines y ventila los textiles al sol si puedes.'],
    ['El dormitorio', 'Donde recuperas fuerzas.', 'Nada debajo de la cama, sábanas limpias, mesitas despejadas y el móvil lejos de la almohada.'],
    ['El baño', 'Donde el agua se lleva lo del día.', 'Tira productos vacíos o caducados, renueva toallas y deja una planta que aguante humedad.'],
    ['El rincón de trabajo', 'Donde nacen las ideas.', 'Archiva papeles, vacía la papelera, limpia la pantalla y deja solo lo de esta semana a la vista.'],
  ];
  page('light', `
    ${head('Estancia por estancia', 'Habitación por habitación', 'Cada espacio tiene su función. Limpia pensando en ella.')}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:3.5mm 5mm;margin-top:2mm">${ROOMS.map(([t, s, x]) => `<div class="box" style="margin:0;padding:3.5mm 4.5mm"><div style="font-family:Literata;font-size:13pt">${t}</div><div class="kicker" style="margin:0 0 1.2mm;font-size:6.8pt">${esc(s)}</div><div style="font-size:9.4pt;line-height:1.45">${esc(x)}</div>${lines(2, 'tight')}</div>`).join('')}</div>`);

  const WATERS = [
    ['Agua de limón', 'Para superficies y suelos', 'El zumo de un limón en un cubo de agua tibia. Fresca y luminosa. No usar sobre mármol.'],
    ['Agua de vinagre y romero', 'Para cristales y suelos', 'Un vaso de vinagre blanco y unas ramas de romero en un cubo de agua. El olor del vinagre desaparece al secar.'],
    ['Agua de sal', 'Para el umbral y la puerta', 'Un puñado de sal gruesa disuelta en un cubo de agua. Limpia la puerta de entrada y el suelo de la entrada. Aclara si es madera.'],
    ['Agua de laurel y naranja', 'Para el final, perfumar', 'Hierve agua con unas hojas de laurel, piel de naranja y una rama de canela. Deja la olla destapada a fuego mínimo un rato, sin perderla de vista.'],
  ];
  page('light', `
    ${head('Recetas', 'Aguas de limpieza', 'Cuatro aguas sencillas con ingredientes de cocina. Úsalas el día que las preparas.')}
    ${WATERS.map(([t, u, x]) => `<div class="box" style="padding:3.6mm 5mm"><div style="display:flex;justify-content:space-between;align-items:baseline"><span style="font-family:Literata;font-size:13pt">${t}</span><span class="kicker" style="margin:0;font-size:6.8pt">${u}</span></div><div style="font-size:10pt">${esc(x)}</div></div>`).join('')}
    <div class="box" style="font-size:9.2pt;border-color:#e6b9a8;background:#fff6f2"><b>Seguridad:</b> nunca mezcles vinagre, limón o amoniaco con lejía: producen gases tóxicos. Usa guantes si tienes la piel sensible. Los aceites esenciales pueden ser tóxicos para gatos y perros: si los usas, que sea muy diluido y lejos de sus zonas.</div>`);

  page('light', `
    ${head('Mover el ambiente', 'Sonido, aire y humo con cuidado', '')}
    <h3>Sonido</h3>
    <p style="font-size:10.2pt">Recorre la casa de dentro hacia fuera. En cada esquina, da tres palmadas fuertes y secas, o toca una campana hasta que el sonido se apague solo. Donde el sonido «suena apagado», repite. También funciona poner tu música favorita a buen volumen y bailar por la casa: el ánimo cambia el ambiente.</p>
    <h3>Aire</h3>
    <p style="font-size:10.2pt">Crea corriente abriendo ventanas en lados opuestos de la casa. Sacude alfombras, cojines y mantas en el balcón o la ventana. Si puedes, deja que les dé el sol un rato.</p>
    <h3>Humo (opcional)</h3>
    <p style="font-size:10.2pt">Muchas culturas usan humo de hierbas, incienso o resinas para limpiar los espacios. Si quieres hacerlo, usa incienso o hierbas secas de tu cocina (romero, laurel) en un recipiente resistente al calor, pasa por las estancias con las ventanas abiertas y apágalo del todo con arena o agua al terminar.</p>
    <div class="box" style="font-size:9.2pt;border-color:#e6b9a8;background:#fff6f2"><b>Con cuidado:</b> el humo irrita los pulmones de bebés, mascotas, pájaros y personas con asma o alergias: en esos casos, sustitúyelo por sonido y aire. No lo dejes nunca sin vigilancia, lejos de cortinas y detectores de humo. Respeta las tradiciones cerradas de otros pueblos: usa plantas de tu propia cocina y región.</div>`);

  divider('Parte 3', 'Bendecir y proteger', 'Después de limpiar, llena tu casa de intención: gestos sencillos para que sea un refugio.');

  page('light', `
    ${head('Mudanzas y nuevos comienzos', 'Bendición de una casa nueva', 'En muchos países se lleva pan y sal a una casa nueva para que nunca falte comida ni sabor en la vida. Este ritual es perfecto para el primer día en tu nuevo hogar.')}
    <div class="two"><div><h3 style="margin-top:0">Qué necesitas</h3>${dots(['Un pan', 'Un cuenco pequeño con sal', 'Una vela y una planta', 'Agua en una jarra'])}</div>
    <div><h3 style="margin-top:0">Con quién</h3><p style="font-size:10.2pt">Con las personas que vivirán en la casa. Si quieres, invita a alguien querido a traer el pan.</p></div></div>
    ${steps([
      ['Limpia primero', 'Haz la versión de 10 minutos del ritual de limpieza, aunque la casa esté vacía.'],
      ['Pan y sal', 'Coloca el pan y la sal en la mesa de la cocina. Di: «Que en esta casa nunca falten el pan ni la alegría».'],
      ['Agua', 'Riega la planta con la jarra: «Que todo lo que plantemos aquí crezca».'],
      ['Luz', 'Enciende la vela y recorre las habitaciones diciendo en cada una para qué la quieres: descanso, juego, trabajo, amor.'],
      ['Compartid', 'Comed un trozo de pan juntos. Guarda la sal para cocinar la primera comida de la casa.'],
    ])}`);

  page('light', `
    ${head('Tradiciones populares', 'Protección suave del hogar', 'Gestos de muchas culturas para sentirte a salvo en casa. Su fuerza está en el cuidado y la atención que pones en tu hogar.')}
    ${dots([
      '<b>Sal en la entrada:</b> un cuenco pequeño de sal gruesa junto a la puerta. Cámbiala cada mes, en el cuarto menguante.',
      '<b>Un umbral cuidado:</b> felpudo limpio, puerta sin golpes ni chirridos, una luz en la entrada. Lo que cuidas, te cuida.',
      '<b>Una planta viva:</b> en muchas casas se pone romero o lavanda en la entrada como símbolo de protección y buen olor.',
      '<b>Un objeto con significado:</b> algo que te recuerde quién eres y a quién quieres: una foto, una piedra de un viaje, un dibujo.',
      '<b>Agradecer al salir y al entrar:</b> un «hasta luego, casa» y un «hola, casa» parecen pequeños, pero cambian cómo vives tu hogar.',
      '<b>Rotar y reparar:</b> arregla lo que está roto (un grifo que gotea, una bombilla fundida). En muchas tradiciones, lo roto «pierde energía».',
    ])}
    <div class="box gold" style="margin-top:4mm"><b>Frase para la entrada:</b> <i>«A esta casa solo entra lo que viene en paz.»</i> Escríbela en un papel bonito y guárdala detrás de un cuadro o dentro del recibidor.</div>`);

  const PLANTS = [
    ['Romero', 'Protección y claridad', 'Seguro para perros y gatos. Necesita sol.'],
    ['Lavanda', 'Calma y descanso', 'Tóxica para gatos en cantidad: ponla fuera de su alcance.'],
    ['Laurel', 'Victoria y buena suerte', 'Las hojas no deben comerlas las mascotas.'],
    ['Albahaca', 'Prosperidad y hogar', 'Segura para mascotas. Ideal en la cocina.'],
    ['Aloe vera (sábila)', 'Protección en Latinoamérica', 'Tóxica para perros y gatos: en alto o fuera de su alcance.'],
    ['Potus', 'Abundancia y crecimiento', 'Tóxico para mascotas si lo muerden.'],
    ['Menta', 'Frescura y ánimo', 'Mejor en maceta propia: es invasiva.'],
    ['Cinta (malamadre)', 'Purificar el aire', 'Segura para mascotas y muy resistente.'],
  ];
  page('light', `
    ${head('Plantas', 'Plantas para el hogar', 'Su significado tradicional y lo que conviene saber si convives con animales.')}
    <table><thead><tr><th>Planta</th><th>Tradición</th><th>Ten en cuenta</th></tr></thead><tbody>
    ${PLANTS.map(([a, b, c]) => `<tr><td style="font-family:Literata;font-size:11pt">${a}</td><td>${b}</td><td class="muted">${c}</td></tr>`).join('')}</tbody></table>
    <p class="muted" style="font-size:8.6pt;margin-top:3mm">Si tienes dudas sobre una planta concreta, consulta con tu veterinario. La ruda, muy usada en Latinoamérica, irrita la piel con el sol: manipúlala con guantes y no la tengas al alcance de niños ni mascotas.</p>
    <h3>Mis plantas</h3>${lines(4, 'tight')}`);

  page('light', `
    <div class="kicker">Hoja</div><h2>El mapa de mi casa</h2>
    <p class="muted">Dibuja un plano sencillo de tu casa. Colorea cada estancia según cómo la sientes: verde (ligera), amarillo (regular), rojo (pide limpieza).</p>
    <div style="border:.35mm dashed #c9b27a;border-radius:3mm;height:118mm;margin:3mm 0;background:#fff"></div>
    <table><thead><tr><th>Estancia</th><th style="width:18mm">Color</th><th>Qué necesita</th><th style="width:22mm">Hecho</th></tr></thead>
    <tbody>${Array.from({ length: 6 }, () => '<tr style="height:10mm"><td></td><td></td><td></td><td>☐</td></tr>').join('')}</tbody></table>`);

  page('light', `
    <div class="kicker">Lista</div><h2>Limpieza de estación</h2>
    <p class="muted">Cuatro veces al año, con el cambio de estación. Marca con la inicial de la estación: P, V, O, I.</p>
    ${checks(['Lavar cortinas y visillos', 'Limpiar cristales por dentro y por fuera', 'Vaciar y limpiar la nevera', 'Ordenar el armario y cambiar la ropa de temporada', 'Ventilar colchones y almohadas', 'Limpiar lámparas y bombillas', 'Revisar el botiquín y tirar lo caducado', 'Ordenar papeles y facturas', 'Limpiar debajo de camas y sofás', 'Regalar lo que no se ha usado en la estación', 'Limpiar la puerta, el buzón y el felpudo', 'Revisar plantas: trasplantar y abonar', 'Limpiar el horno y la campana', 'Ordenar fotos y archivos del móvil', 'Renovar la sal de la entrada', 'Hacer el ritual completo de limpieza'])}
    <h3>Mis tareas propias</h3>${lines(4, 'tight')}`);

  page('light', `
    <div class="center">${house(46)}<div class="kicker" style="margin-top:2mm">Hoja</div><h2>La intención de mi hogar</h2></div>
    <p class="muted center">¿Cómo quieres que se sienta tu casa? ¿Qué quieres que pase entre sus paredes?</p>
    <h3>Tres palabras para mi casa</h3>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:5mm">${[1, 2, 3].map(() => '<div style="border:.35mm solid #d6af5b;border-radius:3mm;height:18mm;background:#fff"></div>').join('')}</div>
    <h3>Mi casa es un lugar donde…</h3>${lines(4, 'tight')}
    <h3>Lo que ya no quiero que entre</h3>${lines(3, 'tight')}
    <h3>Mi frase para la entrada</h3>${lines(2, 'tight')}`);

  const quarters = phases27.filter((p) => p.phase === 3);
  const SEASONS = [['Equinoccio de marzo', '20 mar, 21:24'], ['Solsticio de junio', '21 jun, 16:10'], ['Equinoccio de septiembre', '23 sep, 08:01'], ['Solsticio de diciembre', '22 dic, 03:42']];
  page('light', `
    <div class="kicker">Calendario</div><h2>Tu calendario de limpieza 2027</h2>
    <p class="muted" style="font-size:9.4pt">Cuartos menguantes (la fase de soltar) y cambios de estación, en hora de España peninsular.</p>
    <div class="two"><div><h3 style="margin-top:2mm">Cuartos menguantes</h3>
    <table><tbody>${quarters.map((p) => `<tr><td>${moon(0.75, 12)} ${esc(fmt(p.ts, TZ))}</td><td style="width:8mm">☐</td></tr>`).join('')}</tbody></table></div>
    <div><h3 style="margin-top:2mm">Cambios de estación</h3>
    <table><tbody>${SEASONS.map(([a, b]) => `<tr><td style="font-family:Literata">${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>
    <div class="box" style="font-size:9.2pt;margin-top:5mm">En el hemisferio sur, las estaciones van al revés: el equinoccio de marzo marca el otoño y el solsticio de junio, el invierno.</div>
    <h3>Mis fechas</h3>${lines(5, 'tight')}</div></div>`);

  B.closing('Que tu casa sea<br><em>tu refugio</em>', 'Vuelve a esta guía cada cambio de estación. Para rituales de luna gratuitos, tu carta del día y el calendario lunar, visita');
  L.toPdf(L.doc('Limpieza y bendición del hogar', B.P), path.join(__dirname, 'out', 'guia-limpieza-hogar.pdf')).then(() => console.log('hogar pages', B.count()));
}

// =====================================================================
// 2. LIMPIEZA ENERGÉTICA PERSONAL
// =====================================================================
{
  const B = book('Limpieza energética personal · Luminanima', drop, 500);
  const { page, head, divider } = B;

  page('dark', `
    <div class="center" style="margin-top:30mm">${drop(220, true)}</div>
    <div class="center" style="margin-top:12mm">
      <div class="kicker">Guía práctica · Luminanima</div>
      <h1 style="font-size:40pt">Limpieza energética <em style="font-style:italic">personal</em></h1>
      <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">Baños rituales y gestos para el cuerpo</p>
      <p class="muted" style="font-size:12pt;margin-top:5mm">Para soltar el cansancio, renovarte<br>y volver a sentirte en tu piel</p>
    </div>`, 501);

  page('light', `
    <div class="kicker">Bienvenida</div>
    <h2>Volver a ti</h2>
    <p>Después de un día difícil, de una discusión, de mucha gente o de una temporada de estrés, a veces sentimos que «llevamos algo encima». En casi todas las culturas existe una forma de limpiarse por dentro y por fuera: los baños de sal del Mediterráneo, los baños de flores y las limpias de Latinoamérica, las saunas del norte, el agua fría de los ríos.</p>
    <p>Esta guía te propone versiones sencillas y seguras para hacer en casa: baños, duchas, respiración, movimiento y pequeños gestos. Son rituales de autocuidado: un rato para ti, con agua, aromas y atención.</p>
    <div class="orn">${drop(16)}</div>
    <h3>Cómo usar esta guía</h3>
    ${dots(['<b>Lee «Antes de empezar»</b>: las precauciones son importantes.', '<b>Elige el baño</b> según lo que necesites: soltar, calma, amor propio o energía.', '<b>¿Sin bañera?</b> Cada ritual tiene su versión en ducha o para los pies.', '<b>Escribe después</b> en la hoja de diario: es ahí donde se nota el cambio.'])}
    <div class="box gold" style="margin-top:5mm"><b>Una nota honesta:</b> estos rituales son de bienestar y tradición popular. No curan enfermedades ni sustituyen la ayuda médica o psicológica. Si te sientes mal de forma continuada, habla con un profesional.</div>`);

  B.toc([
    ['Parte 1 · Preparar', ''], ['Antes de empezar', 'Precauciones'], ['Tu espacio de baño', ''],
    ['Parte 2 · Baños y duchas', ''], ['Baño de sal: soltar', ''], ['Baño de flores: amor propio', ''], ['Baño de hierbas: calma', ''], ['Ducha de limpieza', 'Sin bañera'], ['Baño de pies', '15 minutos'],
    ['Parte 3 · Sin agua', ''], ['Sacudir, respirar, soltar', 'Movimiento y respiración'], ['Escudo de luz', 'Visualización'],
    ['Hojas y calendario', ''], ['Hierbas y flores para el baño', 'Tabla con precauciones'], ['Diario después del baño', 'Hoja'], ['Un baño cada luna llena', 'Calendario 2027'],
  ]);

  divider('Parte 1', 'Preparar', 'Un buen baño ritual empieza antes de abrir el grifo.');

  page('light', `
    ${head('Importante', 'Antes de empezar', 'Lee estas precauciones una vez. Te ayudarán a disfrutar sin riesgos.')}
    ${dots([
      '<b>Nada se bebe ni se come.</b> Las hierbas y sales de esta guía son solo para el agua del baño.',
      '<b>Prueba en la piel:</b> antes de usar una hierba o flor nueva, frota un poco de la infusión fría en el interior del brazo y espera 24 horas.',
      '<b>Embarazo, lactancia, niños, piel atópica, heridas o problemas de corazón o tensión:</b> consulta antes con tu médico, sobre todo para sal en cantidad, agua muy caliente o aceites esenciales.',
      '<b>Temperatura:</b> agua agradable, no ardiendo (unos 36–38 °C). Máximo 20 minutos. Levántate despacio.',
      '<b>Aceites esenciales:</b> nunca directos en el agua: mézclalos antes con una cucharada de aceite o leche. Máximo 3–5 gotas.',
      '<b>Velas:</b> lejos de toallas y cortinas, y nunca encendidas si te puedes quedar dormida o dormido.',
      '<b>Mascotas:</b> muchas hierbas y aceites son tóxicos para gatos y perros: guarda los restos fuera de su alcance.',
    ])}
    <h3>Mis precauciones personales</h3><p class="muted" style="font-size:9.4pt">Alergias, medicación o cosas que quiero evitar:</p>${lines(5, 'tight')}`);

  page('light', `
    ${head('Preparación', 'Tu espacio de baño', 'Diez minutos de preparación convierten una ducha cualquiera en un ritual.')}
    ${steps([
      ['Limpia el baño', 'Recoge, limpia la bañera o el plato de ducha y deja solo lo que vas a usar.'],
      ['Luz suave', 'Apaga la luz principal. Una vela segura, una lámpara pequeña o la luz de la ventana.'],
      ['Silencio o música', 'Deja el móvil fuera o en modo avión. Si quieres, pon música tranquila.'],
      ['Toalla y ropa limpias', 'Prepáralas antes. Salir del baño a algo limpio forma parte del ritual.'],
      ['Tu intención', 'Antes de entrar, di qué quieres soltar y qué quieres recibir: «Suelto el cansancio de esta semana. Recibo calma».'],
    ])}
    <div class="box gold"><b>Después del baño:</b> bebe un vaso de agua, abrígate y, si puedes, no hagas nada exigente en la siguiente hora. Deja que el cuerpo lo note.</div>
    <h3>Mi rincón de baño ideal</h3><p class="muted" style="font-size:9.4pt">¿Qué luz, aromas, música y objetos quiero tener?</p>${lines(5, 'tight')}`);

  divider('Parte 2', 'Baños y duchas', 'Cinco rituales con agua para cada momento.');

  const bath = (kicker, title, meta, mats, st, shower, phrase) => page('light', `
    ${head(kicker, title, meta)}
    <div class="two"><div><h3 style="margin-top:0">Qué necesitas</h3>${dots(mats)}</div><div><h3 style="margin-top:0">Versión en ducha</h3><p style="font-size:10pt">${esc(shower)}</p></div></div>
    ${steps(st)}
    <p class="center" style="font-family:Literata;font-style:italic;font-size:13pt;color:#6b4f9a;margin-top:1mm">«${esc(phrase)}»</p>
    <h3 style="margin-top:2mm">Mis notas</h3>${lines(5, 'tight')}`);

  bath('Para soltar · 20 minutos', 'Baño de sal', 'El más clásico. Desde siempre, la sal se usa para limpiar y proteger. Es ideal después de un día cargado o una situación difícil.',
    ['Un puñado de sal gruesa o sal de Epsom (unos 200 g)', 'Opcional: el zumo de un limón', 'Una vela y una toalla limpia'],
    [['Disuelve la sal', 'Echa la sal con el grifo abierto y remueve con la mano hasta que se disuelva.'], ['Entra despacio', 'Siéntate y moja la nuca y los hombros con las manos.'], ['Suelta', 'Con cada exhalación, imagina que lo que te pesa se disuelve en el agua como la sal.'], ['Quédate', 'Diez o quince minutos, sin móvil, respirando despacio.'], ['Vacía la bañera antes de salir', 'Mira cómo se va el agua. Después, aclárate con agua limpia en la ducha.']],
    'Mezcla una cucharada de sal con un poco de gel o aceite y frótala suavemente por brazos, piernas y espalda, sin tocar cara ni heridas. Aclara de arriba abajo.',
    'El agua se lleva lo que ya no es mío.');

  bath('Para quererte · 20 minutos', 'Baño de flores', 'Inspirado en los baños de flores de Latinoamérica y el Mediterráneo. Para días en que necesitas tratarte con más cariño.',
    ['Un puñado de pétalos de rosa (sin pesticidas) o flores de tu jardín', 'Una cucharada de miel o un vaso de leche', 'Opcional: 3 gotas de aceite de rosa o lavanda mezcladas en la leche'],
    [['Prepara las flores', 'Ponlas en un cuenco con agua tibia mientras se llena la bañera.'], ['Añade la miel o la leche', 'Disuélvela en el agua: deja la piel suave.'], ['Echa los pétalos', 'Uno a uno, diciendo en cada uno algo que te gusta de ti.'], ['Disfruta', 'Quince minutos de calma. Si te apetece, escribe después tres cosas bonitas de ti.'], ['Recoge las flores', 'Con un colador antes de vaciar, para no atascar el desagüe. Llévalas a una maceta o a la tierra.']],
    'Prepara la infusión de pétalos en un cuenco, déjala templar y viértela despacio desde los hombros al final de la ducha.',
    'Me trato con la ternura que doy a quien quiero.');

  bath('Para la calma · 20 minutos', 'Baño de hierbas', 'Una infusión grande de hierbas de tu cocina para relajar cuerpo y mente. Ideal antes de dormir.',
    ['Un puñado de romero, lavanda y/o manzanilla secos', 'Una olla con un litro de agua', 'Un colador y un paño de algodón'],
    [['Haz la infusión', 'Hierve el agua, apaga el fuego, añade las hierbas, tapa y deja reposar 15 minutos.'], ['Cuela', 'Filtra con el colador y el paño. Deja que temple un poco.'], ['Añádela al baño', 'Viértela en el agua de la bañera, removiendo.'], ['Respira el aroma', 'Cierra los ojos y respira despacio: cuatro tiempos dentro, seis fuera.'], ['Sal despacio', 'Sécate con suavidad, ponte ropa cómoda y ve a descansar.']],
    'Vierte la infusión templada desde la nuca hacia abajo al final de la ducha y no aclares.',
    'Mi cuerpo descansa y mi mente se aquieta.');

  bath('Sin bañera · 10 minutos', 'Ducha de limpieza', 'Para cualquier día. Convierte tu ducha de siempre en un pequeño ritual de renovación.',
    ['Tu gel habitual', 'Opcional: una cucharada de sal gruesa', 'Una toalla limpia'],
    [['Antes de entrar', 'Di qué quieres soltar hoy.'], ['De arriba abajo', 'Deja caer el agua primero sobre la cabeza y luego por el cuerpo, imaginando que arrastra el cansancio hacia los pies.'], ['Frota con intención', 'Al enjabonarte, nombra lo que dejas ir: «el estrés del trabajo», «esa conversación».'], ['Agua más fresca al final', 'Treinta segundos de agua más fresca en brazos y piernas, si tu salud lo permite. Despierta y cierra el ritual.'], ['Mira el desagüe', 'Mira cómo el agua se va y di: «Ya está».']],
    'Esta es la versión en ducha. Si tienes poco tiempo, haz solo el paso 2 y el 5.',
    'Me quito lo que no es mío y me quedo con lo que soy.');

  bath('Para pies cansados · 15 minutos', 'Baño de pies', 'Los pies nos sostienen todo el día. Un baño de pies es una forma rápida y profunda de descargar, sentada o sentado en el sofá.',
    ['Un barreño con agua templada', 'Dos cucharadas de sal gruesa', 'Unas ramas de romero o unas gotas de limón', 'Una toalla'],
    [['Prepara el agua', 'Disuelve la sal y añade el romero o el limón.'], ['Mete los pies', 'Siéntate con la espalda recta y apoya bien los pies en el fondo.'], ['Respira hacia los pies', 'Imagina que con cada exhalación el cansancio baja por las piernas y sale al agua.'], ['Masaje', 'Al sacarlos, sécalos bien y masajea las plantas con un poco de crema o aceite.'], ['Tira el agua', 'Viértela por el desagüe y aclara el barreño.']],
    'No necesita ducha: puedes hacerlo viendo una película o escuchando música.',
    'Mis pies se apoyan en la tierra y descansan.');

  divider('Parte 3', 'Sin agua', 'Cuando no hay tiempo ni bañera, el cuerpo tiene sus propias formas de limpiarse.');

  page('light', `
    ${head('5 minutos · en cualquier lugar', 'Sacudir, respirar, soltar', 'Los animales se sacuden después de un susto para soltar la tensión. Nosotros también podemos.')}
    ${steps([
      ['Sacude las manos', 'De pie, sacude las manos con fuerza durante treinta segundos, como si quisieras quitarte agua.'],
      ['Sacude todo el cuerpo', 'Añade brazos, hombros, piernas. Rebota suavemente sobre los talones un minuto entero.'],
      ['Para y siente', 'Quédate quieta o quieto. Nota el cosquilleo y el calor.'],
      ['Respiración 4-6', 'Inhala por la nariz contando cuatro, suelta el aire por la boca contando seis. Diez veces.'],
      ['Barrido', 'Pasa las manos por tus brazos, piernas y costados, de arriba abajo, como si te quitaras polvo. Termina sacudiendo las manos.'],
      ['Agua en la cara', 'Si puedes, lávate las manos y la cara con agua fresca.'],
    ])}
    <div class="box gold"><b>Cuándo usarlo:</b> después de una reunión tensa, al llegar a casa, antes de dormir o antes de un ritual de luna.</div>`);

  page('light', `
    ${head('Visualización · 7 minutos', 'Escudo de luz', 'Una visualización sencilla para sentirte protegida o protegido antes de un día difícil. Funciona con la imaginación: no hace falta creer en nada.')}
    ${steps([
      ['Siéntate cómoda o cómodo', 'Pies en el suelo, espalda recta, ojos cerrados. Tres respiraciones lentas.'],
      ['Imagina una luz', 'Sobre tu cabeza aparece una luz cálida, del color que quieras: dorada, blanca, rosa.'],
      ['Deja que baje', 'La luz baja despacio por la cabeza, la cara, el cuello, los hombros… hasta los pies.'],
      ['Crea la burbuja', 'La luz sale de tu cuerpo y forma una burbuja a tu alrededor, a un brazo de distancia.'],
      ['Ponle una frase', '«Dentro de esta luz estoy en calma. Lo que no es mío, rebota».'],
      ['Vuelve', 'Mueve los dedos, abre los ojos. Lleva la burbuja contigo todo el día.'],
    ])}
    <p class="muted" style="font-size:9.4pt">Si en algún momento te sientes incómoda o incómodo, abre los ojos y respira normal. Esta práctica no sustituye poner límites reales ni pedir ayuda si alguien te hace daño.</p>`);

  const HERBS = [
    ['Romero', 'Energía, claridad, protección', 'Evitar en embarazo y con tensión alta.'],
    ['Lavanda', 'Calma y sueño', 'Puede irritar pieles sensibles. Tóxica para gatos.'],
    ['Manzanilla', 'Suavidad, calma', 'Cuidado si tienes alergia a las margaritas.'],
    ['Rosa (pétalos)', 'Amor propio, ternura', 'Sin pesticidas: de tu jardín o de flores comestibles.'],
    ['Laurel', 'Fuerza, logros', 'Solo unas hojas.'],
    ['Menta / hierbabuena', 'Frescura, ánimo', 'Poca cantidad: puede picar. No en niños pequeños.'],
    ['Caléndula', 'Piel calmada', 'Cuidado si tienes alergia a las margaritas.'],
    ['Sal gruesa / Epsom', 'Soltar, limpiar', 'Evitar con heridas abiertas, problemas de riñón o tensión sin consultar.'],
    ['Avena', 'Piel suave y calmada', 'En una bolsita de tela para no atascar el desagüe.'],
    ['Limón (zumo)', 'Frescura, renovación', 'No te expongas al sol después: puede manchar la piel.'],
  ];
  page('light', `
    <div class="kicker">Para consultar</div><h2>Hierbas y flores para el baño</h2>
    <p class="muted" style="font-size:9.4pt">Su significado tradicional y lo que conviene saber. Solo para uso externo, en el agua del baño.</p>
    <table><thead><tr><th style="width:38mm">Planta</th><th>Tradición</th><th>Precauciones</th></tr></thead><tbody>
    ${HERBS.map(([a, b, c]) => `<tr><td style="font-family:Literata;font-size:11pt">${a}</td><td>${b}</td><td class="muted">${c}</td></tr>`).join('')}</tbody></table>
    <div class="box" style="font-size:9.2pt;border-color:#e6b9a8;background:#fff6f2;margin-top:4mm"><b>Evita en el baño:</b> ruda, ajenjo, poleo, canela en cantidad, guindilla, aceite esencial de canela o clavo y cualquier planta que no conozcas bien. Pueden quemar o irritar la piel y ser peligrosas en el embarazo.</div>`);

  page('light', `
    <div class="kicker">Hoja</div><h2>Diario después del baño</h2>
    <p class="muted">Fecha: ______________ &nbsp; Ritual: ______________________ &nbsp; Fase de la luna: ____________</p>
    <h3>Antes, me sentía…</h3>${lines(2, 'tight')}
    <h3>Lo que quise soltar</h3>${lines(3, 'tight')}
    <h3>Lo que noté durante el ritual</h3>${lines(3, 'tight')}
    <h3>Después, me siento…</h3>${lines(2, 'tight')}
    <h3>Un gesto de cuidado para los próximos días</h3>${lines(2, 'tight')}
    <div style="display:flex;gap:5mm;align-items:center;margin-top:4mm" class="muted"><span>Del 1 al 5, ¿cuánto me ha ayudado?</span>${[1, 2, 3, 4, 5].map((k) => `<span style="width:7mm;height:7mm;border:.3mm solid #d6af5b;border-radius:50%;display:inline-grid;place-items:center;font-size:8pt">${k}</span>`).join('')}</div>`);

  const fulls = fullMoons(2027);
  page('light', `
    <div class="kicker">Calendario</div><h2>Un baño cada luna llena</h2>
    <p class="muted" style="font-size:9.4pt">La luna llena es la fase tradicional para soltar. Reserva un rato para ti cada una de estas noches (hora de España peninsular).</p>
    <table><thead><tr><th>Luna llena 2027</th><th>Nombre</th><th>Ritual que haré</th><th style="width:12mm">✓</th></tr></thead><tbody>
    ${fulls.map((f) => `<tr style="height:10.5mm"><td>${moon(0.5, 12)} ${esc(fmt(f.ts, TZ))}</td><td style="font-family:Literata">${esc(f.name)}</td><td></td><td>☐</td></tr>`).join('')}</tbody></table>`);

  B.closing('Cuídate<br><em>como cuidas a quien quieres</em>', 'Vuelve a esta guía cada vez que necesites soltar y renovarte. Para rituales de luna gratuitos, tu carta del día y el calendario lunar, visita');
  L.toPdf(L.doc('Limpieza energética personal', B.P), path.join(__dirname, 'out', 'guia-limpieza-personal.pdf')).then(() => console.log('personal pages', B.count()));
}
