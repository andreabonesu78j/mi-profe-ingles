// Producto de pago: «Horóscopo 2027: el año de tu signo» → out/horoscopo-2027.pdf
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps } = require('./bookkit');
const { SIGNS, EL, g, wheel } = require('./astrokit');
const T = require('./horo2027-data');
const SKY = require('./astro2027.json');

const ORDER = SIGNS.map((s) => s.name);
const house = (sign, other) => ((ORDER.indexOf(other) - ORDER.indexOf(sign) + 12) % 12) + 1;
const AREA = [null, 'tu imagen y tu energía personal', 'tu dinero y tu autoestima', 'tus conversaciones, estudios y trayectos', 'tu hogar y tu familia',
  'el amor, la creatividad y el juego', 'tus rutinas, tu trabajo diario y tu salud', 'la pareja y tus acuerdos', 'la intimidad y lo que compartes',
  'los viajes, los estudios y las nuevas ideas', 'tu carrera y tus metas', 'tus amistades y los proyectos de grupo', 'el descanso y tu mundo interior'];
const SHORT = [null, 'imagen', 'dinero', 'comunicación', 'hogar', 'amor y creatividad', 'rutinas y salud', 'pareja', 'intimidad', 'viajes y estudios', 'carrera', 'amistades', 'descanso'];
const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MESC = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const day = (t) => { const [y, m, d] = t.slice(0, 10).split('-').map(Number); return { y, m, d }; };
const fmt = (t) => { const x = day(t); return `${x.d} ${MESC[x.m - 1]}`; };

// Sun sign on the 15th of each month (from the ingress list).
const sunOn15 = (m) => {
  let s = 'Capricornio';
  SKY.ingress.forEach((x) => { const k = day(x.t); if (k.y === 2027 && (k.m < m + 1 || (k.m === m + 1 && k.d <= 15))) s = x.sign; });
  return s;
};
const MERC = [['9 feb', '3 mar', 'Piscis', 'Acuario', 2], ['10 jun', '4 jul', 'Cáncer', 'Géminis', 6], ['7 oct', '28 oct', 'Escorpio', 'Libra', 10]];
const VENUS = [['8 ene', 'Sagitario'], ['4 feb', 'Capricornio'], ['2 mar', 'Acuario'], ['27 mar', 'Piscis'], ['21 abr', 'Aries'], ['15 may', 'Tauro'], ['9 jun', 'Géminis'], ['4 jul', 'Cáncer'], ['28 jul', 'Leo'], ['21 ago', 'Virgo'], ['15 sep', 'Libra'], ['9 oct', 'Escorpio'], ['2 nov', 'Sagitario'], ['26 nov', 'Capricornio'], ['20 dic', 'Acuario']];
const ecl = (t) => SKY.eclipses.find((e) => e.t === t);

function months(s) {
  return MES.map((name, i) => {
    const sun = sunOn15(i);
    const bits = [];
    SKY.moons.filter((m) => day(m.t).y === 2027 && day(m.t).m === i + 1).forEach((m) => {
      const h = house(s.name, m.sign);
      const e = ecl(m.t);
      const what = m.kind === 'nueva' ? 'siembra' : 'culmina';
      bits.push(`<b>Luna ${m.kind} ${fmt(m.t)}</b> en ${m.sign}${e ? ` (<b>eclipse ${e.kind}</b>)` : ''}: ${what} en ${SHORT[h]}.`);
    });
    MERC.forEach(([a, b, s1, s2, mi]) => { if (mi === i + 1) bits.push(`<b>Mercurio retrógrado ${a} – ${b}</b>: revisa ${SHORT[house(s.name, s1)]}${s1 !== s2 ? ` y ${SHORT[house(s.name, s2)]}` : ''}.`); });
    VENUS.forEach(([d, sg]) => { if (sg === s.name && d.endsWith(MESC[i])) bits.push(`<b>Venus entra en tu signo el ${d}</b>: más magnetismo y ganas de disfrutar.`); });
    if (s.name === 'Virgo' && i === 6) bits.push('<b>Júpiter entra en tu signo el 27 jul</b>: empieza tu año de crecimiento.');
    if (i === 6 && s.name !== 'Virgo') bits.push(`<b>27 jul, Júpiter pasa a Virgo</b>: crece ${SHORT[house(s.name, 'Virgo')]}.`);
    return { name, focus: AREA[house(s.name, sun)], bits };
  });
}

function keyDates(s) {
  const out = [];
  const opp = ORDER[(ORDER.indexOf(s.name) + 6) % 12];
  SKY.moons.filter((m) => day(m.t).y === 2027 && m.sign === s.name).forEach((m) => {
    const e = ecl(m.t);
    out.push(`<b>${fmt(m.t)}</b>: luna ${m.kind} en tu signo${e ? ` con eclipse ${e.kind}` : ''}${m.kind === 'nueva' ? ', tu mejor momento para empezar' : ', momento de cosecha y de soltar'}.`);
  });
  SKY.eclipses.filter((e) => e.sign === opp).forEach((e) => out.push(`<b>${fmt(e.t)}</b>: eclipse ${e.kind} en ${opp}, tu signo opuesto: relaciones en primer plano.`));
  const vi = VENUS.findIndex(([, sg]) => sg === s.name);
  VENUS.forEach(([d, sg], i) => { if (sg === s.name) out.push(`<b>${d} – ${VENUS[i + 1] ? VENUS[i + 1][0] : 'fin de año'}</b>: Venus en tu signo, buen momento para el amor y para cuidarte.`); });
  const mr = MERC.filter(([, , s1, s2]) => s1 === s.name || s2 === s.name);
  mr.forEach(([a, b]) => out.push(`<b>${a} – ${b}</b>: Mercurio retrógrado en tu signo, revisa antes de decidir.`));
  return out.length ? out : [`<b>${s.dates}</b>: tu temporada, cuando el Sol pasa por tu signo.`];
}

const B = book('Horóscopo 2027 · Luminanima', wheel, 5200);
const { page, head, divider } = B;
const bigG = (s, size = 64) => `<span style="font-family:'DejaVu Sans',sans-serif;font-size:${size}pt;color:${EL[s.element]};line-height:1">${s.glyph}\uFE0E</span>`;

page('dark', `
  <div class="center" style="margin-top:26mm">${wheel(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Guía anual · Luminanima</div>
    <h1 style="font-size:46pt">Horóscopo <em style="font-style:italic">2027</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">El año de tu signo, mes a mes</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Amor, trabajo, bienestar, fechas clave<br>y páginas para escribir tus intenciones</p>
  </div>`, 5201);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Un mapa para tu año</h2>
  <p>Esta guía está escrita a partir del cielo real de 2027: dónde estarán Júpiter, Saturno y los demás planetas, cuándo habrá eclipses, lunas nuevas y llenas, y cuándo Mercurio irá retrógrado. Para cada signo te contamos qué áreas de la vida se activan y cuándo.</p>
  <p>La usamos como lo que es: un lenguaje simbólico para reflexionar y planificar con intención, no una predicción. Lo que pase en tu año depende, sobre todo, de lo que tú elijas.</p>
  <div class="orn">${wheel(16)}</div>
  ${steps([
    ['Lee tu signo solar', 'Es el de tu fecha de nacimiento.'],
    ['Lee también tu ascendente', 'Si lo conoces, suele describir aún mejor lo que vives. Calcúlalo gratis en luminanima.com.'],
    ['Marca las fechas clave', 'Apunta en tu agenda tus mejores meses, las lunas y los Mercurios retrógrados.'],
    ['Escribe tus intenciones', 'Al final tienes páginas para tus metas del año y para repasar cada trimestre.'],
  ])}
  <div class="box gold" style="margin-top:5mm">Las fechas están en hora de España peninsular. En México y gran parte de América pueden caer un día antes.</div>`);

page('light', `
  ${head('El cielo de 2027', 'Los grandes movimientos del año', 'Los planetas lentos marcan el tono de todo el año para todos los signos.')}
  ${dots([
    '<b>Júpiter</b>, el planeta del crecimiento, recorre <b>Leo hasta el 27 de julio</b> y después entra en <b>Virgo</b>. Primero alegría, creatividad y confianza; después orden, servicio y salud.',
    '<b>Saturno</b> sigue todo el año en <b>Aries</b> (retrógrado del 11 de agosto al 25 de diciembre). Pide madurez, constancia y empezar con los pies en la tierra.',
    '<b>Neptuno</b> acompaña a Saturno en <b>Aries</b>: sueños nuevos que necesitan estructura para hacerse realidad.',
    '<b>Urano</b> sigue en <b>Géminis</b>: cambios en la forma de comunicarnos, aprender y movernos.',
    '<b>Plutón</b> continúa en <b>Acuario</b>: transformación colectiva, tecnología y comunidad.',
    '<b>Marte retrógrado</b> del <b>12 de enero al 3 de abril</b>, de Virgo a Leo: los primeros meses son para revisar más que para correr.',
    '<b>Venus no se pone retrógrada en 2027</b>: un año amable para el amor y el dinero.',
  ])}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-top:4mm">
    <div class="box"><div class="kicker" style="margin:0 0 1mm">Eclipses</div>${dots(SKY.eclipses.map((e) => `<b>${fmt(e.t)}</b>: ${e.kind} en ${e.sign}`))}</div>
    <div class="box"><div class="kicker" style="margin:0 0 1mm">Mercurio retrógrado</div>${dots(MERC.map(([a, b, s1, s2]) => `<b>${a} – ${b}</b>: de ${s1} a ${s2}`))}</div>
  </div>`);

B.toc([
  ['Parte 1 · El año signo por signo', ''], ...SIGNS.map((s) => [s.name, s.dates]),
  ['Parte 2 · Tu año en papel', ''], ['Mis intenciones para 2027', ''], ['Repaso de cada trimestre', ''],
]);

divider('Parte 1', 'El año signo por signo', 'Tres páginas para cada signo: tu año, tus áreas de vida y tu calendario mes a mes.');

const PL = [['Júpiter', 'Leo', 'hasta el 27 jul'], ['Júpiter', 'Virgo', 'desde el 27 jul'], ['Saturno y Neptuno', 'Aries', 'todo el año'], ['Urano', 'Géminis', 'todo el año'], ['Plutón', 'Acuario', 'todo el año']];

SIGNS.forEach((s) => {
  const t = T[s.slug];
  page('light', `
    <div style="display:flex;gap:7mm;align-items:center">${bigG(s, 70)}<div>
      <div class="kicker" style="margin:0">Horóscopo 2027 · ${s.dates}</div>
      <h2 style="margin:0;font-size:32pt">${s.name}</h2></div></div>
    <p style="font-family:Literata;font-style:italic;font-size:15pt;color:#8a6a2a;margin:5mm 0 3mm">${esc(t.frase)}</p>
    <h3>Tu año</h3><p style="font-size:11pt;line-height:1.62">${esc(t.ano)}</p>
    <table style="width:100%;border-collapse:collapse;font-size:9.6pt;margin-top:4mm">
      <tr style="color:#8a6a2a;font-size:8pt;text-transform:uppercase;letter-spacing:.08em"><td>Planeta</td><td>Cuándo</td><td>Para ti activa</td></tr>
      ${PL.map(([p, sg, w]) => `<tr style="border-top:.2mm solid #e8dfc8"><td style="padding:1.8mm 0"><b>${p}</b> en ${sg}</td><td>${w}</td><td>${AREA[house(s.name, sg)]}</td></tr>`).join('')}
    </table>
    <div class="box gold" style="margin-top:5mm"><div class="kicker" style="margin:0 0 1mm">Tus fechas clave</div>${dots(keyDates(s))}</div>`);
  page('light', `
    <div class="kicker">${s.name} ${g(s.glyph)} · 2027</div>
    <h3 style="margin-top:2mm">Amor</h3><p style="font-size:10.8pt">${esc(t.amor)}</p>
    <h3>Trabajo y dinero</h3><p style="font-size:10.8pt">${esc(t.trabajo)}</p>
    <h3>Bienestar</h3><p style="font-size:10.8pt">${esc(t.bienestar)}</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-top:3mm">
      <div class="box"><div class="kicker" style="margin:0 0 1mm">Tus mejores meses</div><p style="margin:0;font-size:10pt">${esc(t.mejores)}</p></div>
      <div class="box"><div class="kicker" style="margin:0 0 1mm">Tu reto del año</div><p style="margin:0;font-size:10pt">${esc(t.reto)}</p></div></div>
    <div class="box" style="border-left:1.4mm solid ${EL[s.element]};margin-top:4mm"><div class="kicker" style="margin:0 0 1mm">Afirmación para 2027</div><p style="font-family:Literata;font-style:italic;font-size:14pt;margin:0">«${esc(t.afirmacion)}»</p></div>
    <h3>¿Qué quiero que sea distinto en mi vida al terminar 2027?</h3>${lines(5, 'tight')}`);
  page('light', `
    <div class="kicker">${s.name} ${g(s.glyph)} · Mes a mes</div>
    <table style="width:100%;border-collapse:collapse;font-size:9.3pt;line-height:1.42;margin-top:2mm">
    ${months(s).map((m) => `<tr style="border-top:.2mm solid #e8dfc8;vertical-align:top"><td style="width:22mm;padding:2.1mm 0;font-family:Literata;font-size:10.5pt;text-transform:capitalize">${m.name}</td>
      <td style="padding:2.1mm 0"><span style="color:${EL[s.element]}">●</span> El Sol ilumina ${m.focus}.<br>${m.bits.join(' ')}</td></tr>`).join('')}
    </table>`);
});

divider('Parte 2', 'Tu año en papel', 'Escribe lo que quieres sembrar, y vuelve cada tres meses para ver cómo crece.');

page('light', `
  ${head('Tu año en papel', 'Mis intenciones para 2027', 'Escribe en presente, como si ya estuviera ocurriendo.')}
  ${['Amor y relaciones', 'Trabajo y dinero', 'Cuerpo y bienestar', 'Hogar y familia', 'Crecimiento personal'].map((a) => `<h3 style="margin:3mm 0 0">${a}</h3>${lines(3, 'tight')}`).join('')}
  <div class="box gold" style="margin-top:3mm"><b>Mi palabra para 2027:</b> ____________________________</div>`);

page('light', `
  ${head('Tu año en papel', 'Repaso de cada trimestre', 'Al final de marzo, junio, septiembre y diciembre, dedica diez minutos a mirar atrás.')}
  ${['Enero – marzo', 'Abril – junio', 'Julio – septiembre', 'Octubre – diciembre'].map((q) => `<h3 style="margin:3mm 0 0">${q}</h3><p class="muted" style="font-size:8.8pt;margin:0">Lo que agradezco · lo que aprendí · lo que suelto · mi paso siguiente</p>${lines(4, 'tight')}`).join('')}`);

B.closing('Tu año<br><em>empieza ahora</em>', 'Cada semana, tu horóscopo gratis; y cada día, tu horóscopo completo, en');
L.toPdf(L.doc('Horóscopo 2027', B.P), path.join(__dirname, 'out', 'horoscopo-2027.pdf')).then(() => console.log('horoscopo2027 pages', B.count()));
