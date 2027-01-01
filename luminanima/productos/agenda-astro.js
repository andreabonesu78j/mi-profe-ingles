// Producto de pago: «Agenda astrológica 2027» → out/agenda-astrologica-2027.pdf
// Fechas calculadas con efemérides (astro2027.json, generado con PyEphem). Horas de España peninsular y de Ciudad de México.
const path = require('path');
const L = require('./lib');
const { esc, lines } = L;
const { book, dots, steps } = require('./bookkit');
const { EL, g, wheel, byName } = require('./astrokit');
const D = require('./astro2027.json');

const MES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const DIA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const parse = (s) => { const [d, t] = s.split(' '); const [y, m, dd] = d.split('-').map(Number); return { y, m, d: dd, t, wd: new Date(Date.UTC(y, m - 1, dd)).getUTCDay() }; };
const fdate = (s) => { const p = parse(s); return `${DIA[p.wd]} ${p.d}`; };
const both = (es, mx) => { const a = parse(es); const b = parse(mx); return `${a.t} h España${b.d !== a.d ? ` · ${b.t} h (${b.d}) México` : ` · ${b.t} h México`}`; };
const sg = (n) => `<span style="color:${EL[byName[n].element]}">${g(byName[n].glyph)}</span> ${n}`;

const NEW = {
  Aries: 'empezar algo con valentía', Tauro: 'cuidar tu cuerpo, tu dinero y tu calma', 'Géminis': 'aprender, escribir, conversar',
  'Cáncer': 'tu hogar y tu familia', Leo: 'crear y mostrarte', Virgo: 'ordenar, cuidar tu salud y tus hábitos',
  Libra: 'tus relaciones y la belleza', Escorpio: 'transformar y profundizar', Sagitario: 'aprender, viajar, ampliar horizontes',
  Capricornio: 'tus metas a largo plazo', Acuario: 'tus amistades y tus sueños de futuro', Piscis: 'tu intuición, tu descanso y tu espiritualidad',
};
const FULL = {
  Aries: 'la prisa y el enfado', Tauro: 'el apego a lo que ya no te sirve', 'Géminis': 'el ruido mental y las conversaciones pendientes',
  'Cáncer': 'las viejas heridas familiares', Leo: 'la necesidad de aprobación', Virgo: 'el perfeccionismo',
  Libra: 'las relaciones desequilibradas', Escorpio: 'los celos y el rencor', Sagitario: 'las promesas que no puedes cumplir',
  Capricornio: 'la autoexigencia y el control', Acuario: 'la distancia emocional', Piscis: 'la confusión y la falta de límites',
};
const FULLNAME = { 1: 'Luna del Lobo', 2: 'Luna de Nieve', 3: 'Luna de Gusano', 4: 'Luna Rosa', 5: 'Luna de las Flores', 6: 'Luna de Fresa', 7: 'Luna del Ciervo', 8: 'Luna del Esturión', 9: 'Luna de la Cosecha', 10: 'Luna del Cazador', 11: 'Luna del Castor', 12: 'Luna Fría' };
const ECL = {
  '2027-02-06': 'Eclipse solar anular. Visible como «anillo de fuego» en una franja de Sudamérica y de África occidental; parcial en zonas cercanas.',
  '2027-02-21': 'Eclipse lunar penumbral: la Luna se oscurece muy levemente. Se nota poco a simple vista.',
  '2027-07-18': 'Eclipse lunar penumbral muy suave.',
  '2027-08-02': 'Gran eclipse solar total. Visible como total en el sur de España y el norte de África, y como parcial en el resto de España. ¡Uno de los grandes eventos de la década!',
  '2027-08-17': 'Eclipse lunar penumbral.',
};

// All events of a month, sorted.
function events(m) {
  const ev = [];
  D.moons.forEach((x) => { const p = parse(x.t); if (p.m === m) ev.push({ day: p.d, t: x.t, kind: x.kind, html: `<b>Luna ${x.kind}${x.kind === 'llena' ? ` · ${FULLNAME[p.m]}` : ''}</b> en ${sg(x.sign)} <span class="muted">(${both(x.t, x.mx)})</span>${ECL[x.t.slice(0, 10)] ? `<br><span style="color:#b0473a"><b>${ECL[x.t.slice(0, 10)].split('.')[0]}.</b></span>` : ''}` }); });
  D.ingress.forEach((x) => { const p = parse(x.t); if (p.m === m) ev.push({ day: p.d, t: x.t, kind: 'sol', html: `<b>El Sol entra en ${sg(x.sign)}</b> <span class="muted">(${both(x.t, x.mx)})</span>: empieza la temporada de ${x.sign}.` }); });
  D.retro.forEach((x) => {
    const a = parse(x.from); const b = parse(x.to);
    if (a.m === m && a.y === 2027) ev.push({ day: a.d, t: x.from, kind: 'rx', html: `<b>${x.p} se pone retrógrado</b> en ${sg(x.s1)} hasta el ${b.d} de ${MES[b.m - 1].toLowerCase()}${b.y !== 2027 ? ` de ${b.y}` : ''}.` });
    if (b.m === m && b.y === 2027) ev.push({ day: b.d, t: x.to, kind: 'dx', html: `<b>${x.p} vuelve a ir directo</b> en ${sg(x.s2)}.` });
  });
  return ev.sort((p, q) => p.t.localeCompare(q.t));
}

const MOONG = { nueva: '●', llena: '○', sol: '☉', rx: 'R', dx: 'D' };
function calendar(m, ev) {
  const first = new Date(Date.UTC(2027, m - 1, 1)).getUTCDay();
  const days = new Date(Date.UTC(2027, m, 0)).getUTCDate();
  const off = (first + 6) % 7; // lunes primero
  const cells = [];
  for (let i = 0; i < off; i++) cells.push('<div></div>');
  for (let d = 1; d <= days; d++) {
    const marks = ev.filter((e) => e.day === d).map((e) => `<span style="font-family:'DejaVu Sans';font-size:${e.kind === 'rx' || e.kind === 'dx' ? 7 : 10}pt;color:${e.kind === 'rx' ? '#b0473a' : '#8a6a2a'}">${MOONG[e.kind]}</span>`).join(' ');
    cells.push(`<div style="border:.2mm solid #e2d6b8;border-radius:1.5mm;height:13mm;padding:1mm 1.5mm;font-size:8.6pt;background:${marks ? '#fbf3df' : '#fffdf8'}">${d}<div style="text-align:right">${marks}</div></div>`);
  }
  return `<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:1.4mm;margin-top:2mm">${['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((x) => `<div class="kicker center" style="margin:0">${x}</div>`).join('')}${cells.join('')}</div>`;
}

const B = book('Agenda astrológica 2027 · Luminanima', wheel, 6100);
const { page, head, divider } = B;

page('dark', `
  <div class="center" style="margin-top:26mm">${wheel(230, true)}</div>
  <div class="center" style="margin-top:12mm">
    <div class="kicker">Agenda imprimible · Luminanima</div>
    <h1 style="font-size:46pt">Agenda astrológica <em style="font-style:italic">2027</em></h1>
    <p style="font-family:Literata;font-style:italic;font-size:17pt;color:#e2c47c;margin-top:2mm">Vive el año al ritmo del cielo</p>
    <p class="muted" style="font-size:12pt;margin-top:5mm">Lunas nuevas y llenas con su signo, eclipses, Mercurio retrógrado<br>y temporadas del zodiaco, con horas de España y de México</p>
  </div>`, 6101);

page('light', `
  <div class="kicker">Bienvenida</div>
  <h2>Un año con el cielo</h2>
  <p>Esta agenda reúne los momentos astrológicos más importantes de 2027, calculados con efemérides astronómicas: las 25 lunas nuevas y llenas con el signo en que ocurren, los cinco eclipses del año, los periodos retrógrados y los días en que el Sol cambia de signo.</p>
  <p>Para cada mes tienes un calendario, la lista de fechas clave y dos páginas para escribir: tus intenciones de luna nueva y lo que quieres soltar en luna llena.</p>
  <div class="orn">${wheel(16)}</div>
  ${steps([
    ['Las horas', 'Se dan en hora de España peninsular (con el cambio de horario de verano ya aplicado) y en hora del centro de México. Para Canarias, resta una hora a la de España.'],
    ['Luna nueva', 'Es un buen momento para sembrar intenciones. El signo de la luna te sugiere un tema.'],
    ['Luna llena', 'Momento de cosechar, agradecer y soltar. Su signo te sugiere qué dejar ir.'],
    ['Retrógrados', 'Cuando un planeta parece ir hacia atrás en el cielo, la tradición invita a revisar, repasar y terminar en lugar de empezar.'],
  ])}
  <div class="box gold" style="margin-top:4mm"><b>Seguridad:</b> nunca mires el Sol directamente, ni siquiera durante un eclipse parcial. Usa gafas homologadas (ISO 12312-2) o un proyector estenopeico. La astrología es para nosotros un lenguaje simbólico para reflexionar, no una forma de predecir el futuro.</div>`);

B.toc([
  ['Parte 1 · El año de un vistazo', ''], ['Eclipses y retrógrados 2027', ''], ['Las temporadas del Sol', ''], ['Temas de cada luna por signo', ''],
  ['Parte 2 · Mes a mes', ''], ...MES.map((m) => [m, '3 páginas']), ['Mi año en el cielo', 'cierre'],
]);

divider('Parte 1', 'El año de un vistazo', 'Las fechas que conviene marcar antes de empezar.');

page('light', `
  ${head('2027', 'Eclipses y retrógrados', 'Las grandes fechas del año.')}
  <h3>Los cinco eclipses</h3>
  ${D.eclipses.map((e) => { const p = parse(e.t); return `<div style="display:flex;gap:4mm;padding:2mm 0;border-bottom:.2mm solid #e8dfc8;font-size:9.6pt"><b style="flex:0 0 30mm">${p.d} de ${MES[p.m - 1].toLowerCase()}</b><span>${ECL[e.t.slice(0, 10)]} En ${sg(e.sign)}.</span></div>`; }).join('')}
  <h3>Periodos retrógrados</h3>
  ${D.retro.map((x) => { const a = parse(x.from); const b = parse(x.to); return `<div style="display:flex;gap:4mm;padding:2mm 0;border-bottom:.2mm solid #e8dfc8;font-size:9.6pt"><b style="flex:0 0 30mm">${x.p}</b><span>del ${a.d} de ${MES[a.m - 1].toLowerCase()}${a.y !== 2027 ? ` de ${a.y}` : ''} al ${b.d} de ${MES[b.m - 1].toLowerCase()}${b.y !== 2027 ? ` de ${b.y}` : ''} · ${sg(x.s1)}${x.s1 !== x.s2 ? ` → ${sg(x.s2)}` : ''}</span></div>`; }).join('')}
  <p class="muted" style="font-size:8.8pt;margin-top:2mm">En 2027 Venus no tiene periodo retrógrado. Las fechas de los retrógrados son aproximadas a medio día.</p>
  <div class="box" style="margin-top:3mm;font-size:9.6pt"><b>Mercurio retrógrado, sin miedo:</b> son unas tres semanas, tres veces al año, que la tradición dedica a repasar. Revisa los mensajes antes de enviarlos, haz copias de seguridad, retoma proyectos pendientes y deja margen en los viajes. No hace falta paralizar tu vida.</div>`);

page('light', `
  ${head('2027', 'Las temporadas del Sol', 'Cada mes, aproximadamente, el Sol cambia de signo.')}
  <table style="width:100%;border-collapse:collapse;font-size:10pt;margin-top:2mm">
  <tr style="color:#8a6a2a;font-size:8.2pt;text-transform:uppercase;letter-spacing:.08em"><td>Temporada</td><td>Empieza</td><td>Hora España</td><td>Hora México</td></tr>
  ${D.ingress.map((x) => { const a = parse(x.t); const b = parse(x.mx); return `<tr style="border-top:.2mm solid #e8dfc8"><td style="padding:2.3mm 0">${sg(x.sign)}</td><td>${fdate(x.t)} de ${MES[a.m - 1].toLowerCase()}</td><td>${a.t} h</td><td>${b.t} h${b.d !== a.d ? ` (día ${b.d})` : ''}</td></tr>`; }).join('')}</table>
  <p style="font-size:9.6pt;margin-top:3mm">El paso a Aries es el equinoccio de primavera en el hemisferio norte; a Cáncer, el solsticio de verano; a Libra, el equinoccio de otoño; y a Capricornio, el solsticio de invierno.</p>`);

page('light', `
  ${head('2027', 'Temas de cada luna', 'Una guía rápida para elegir tus intenciones y lo que quieres soltar.')}
  <table style="width:100%;border-collapse:collapse;font-size:9.4pt;margin-top:2mm">
  <tr style="color:#8a6a2a;font-size:8pt;text-transform:uppercase;letter-spacing:.08em"><td style="width:22%">Signo</td><td>Luna nueva: siembra…</td><td>Luna llena: suelta…</td></tr>
  ${Object.keys(NEW).map((s) => `<tr style="border-top:.2mm solid #e8dfc8"><td style="padding:2.4mm 0">${sg(s)}</td><td>${NEW[s]}</td><td>${FULL[s]}</td></tr>`).join('')}</table>`);

divider('Parte 2', 'Mes a mes', 'Calendario, fechas clave y espacio para tus intenciones.');

MES.forEach((mname, i) => {
  const m = i + 1;
  const ev = events(m);
  page('light', `
    ${head(`${mname} 2027`, mname, 'Fechas clave del mes')}
    ${calendar(m, ev)}
    <p class="muted" style="font-size:7.8pt;margin:1.5mm 0 0;font-family:'DejaVu Sans'">● luna nueva · ○ luna llena · ☉ el Sol cambia de signo · R retrógrado · D directo</p>
    <div style="margin-top:2mm">${ev.map((e) => `<div style="display:flex;gap:3mm;padding:1.8mm 0;border-bottom:.2mm solid #e8dfc8;font-size:9.2pt"><b style="flex:0 0 22mm">${fdate(e.t)}</b><span>${e.html}</span></div>`).join('')}</div>
    <h3>Mis fechas importantes del mes</h3>${lines(Math.max(3, 9 - ev.length), 'tight')}`);
  const nm = D.moons.filter((x) => x.kind === 'nueva' && parse(x.t).m === m);
  const fm = D.moons.filter((x) => x.kind === 'llena' && parse(x.t).m === m);
  page('light', `
    <div class="kicker">${mname} · Luna nueva</div>
    ${nm.map((x) => `<h2 style="margin:1mm 0">Luna nueva en ${sg(x.sign)}</h2><p class="muted" style="margin:0 0 2mm">${fdate(x.t)} · ${both(x.t, x.mx)}. Tema: ${NEW[x.sign]}.</p>${ECL[x.t.slice(0, 10)] ? `<div class="box gold" style="font-size:9.4pt">${ECL[x.t.slice(0, 10)]}</div>` : ''}`).join('')}
    <h3>Mis intenciones</h3>${lines(nm.length > 1 ? 7 : 10, 'tight')}
    <h3>Un primer paso pequeño</h3>${lines(3, 'tight')}
    <h3>Cómo me siento al empezar el mes</h3>${lines(nm.length > 1 ? 3 : 5, 'tight')}`);
  page('light', `
    <div class="kicker">${mname} · Luna llena</div>
    ${fm.map((x) => `<h2 style="margin:1mm 0">${FULLNAME[m]} en ${sg(x.sign)}</h2><p class="muted" style="margin:0 0 2mm">${fdate(x.t)} · ${both(x.t, x.mx)}. Suelta: ${FULL[x.sign]}.</p>${ECL[x.t.slice(0, 10)] ? `<div class="box gold" style="font-size:9.4pt">${ECL[x.t.slice(0, 10)]}</div>` : ''}`).join('')}
    <h3>Lo que agradezco este mes</h3>${lines(6, 'tight')}
    <h3>Lo que suelto</h3>${lines(7, 'tight')}
    <h3>Repaso del mes: ¿qué he aprendido?</h3>${lines(7, 'tight')}`);
});

page('light', `
  ${head('Cierre', 'Mi año en el cielo', 'Para escribir en diciembre, con calma.')}
  ${['La intención de 2027 que más ha crecido', 'Lo que solté y no echo de menos', 'El eclipse o la luna que más recuerdo, y por qué', 'Lo que quiero sembrar en 2028'].map((t) => `<h3>${t}</h3>${lines(5, 'tight')}`).join('')}`);

B.closing('Que el cielo<br><em>te acompañe</em>', 'Calendario lunar, rituales y tu carta natal gratis en');
L.toPdf(L.doc('Agenda astrológica 2027', B.P), path.join(__dirname, 'out', 'agenda-astrologica-2027.pdf')).then(() => console.log('agenda pages', B.count()));
