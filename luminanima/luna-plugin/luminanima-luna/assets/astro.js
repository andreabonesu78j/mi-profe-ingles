/* Luminanima natal chart: city search, calculation (astro-calc.js) and the explained result. */
(function () {
  'use strict';
  var box = document.querySelector('[data-astro]');
  var dataEl = document.getElementById('luna-astro-data');
  if (!box || !dataEl || !window.LunaAstro) { return; }
  var A = window.LunaAstro, DATA = JSON.parse(dataEl.textContent);
  var form = box.querySelector('[data-astro-form]'), out = document.querySelector('[data-astro-result]');
  var cityIn = form.elements.city, list = box.querySelector('.la-cities'), placeEl = box.querySelector('[data-astro-place]');
  var errEl = box.querySelector('[data-astro-error]');
  var place = null, timer = null, seq = 0, active = -1;
  var VS = '\uFE0E';
  var EL = { Fuego: 'fuego', Tierra: 'tierra', Aire: 'aire', Agua: 'agua' };

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---- City search (Open-Meteo geocoding: free, no key, CORS) ---- */
  function search(q) {
    var my = ++seq;
    fetch('https://geocoding-api.open-meteo.com/v1/search?count=6&language=es&format=json&name=' + encodeURIComponent(q))
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (my !== seq) { return; }
        var res = (j && j.results) || [];
        active = -1;
        if (!res.length) { list.innerHTML = '<li class="la-none">No encontramos esa ciudad. Prueba con otra cercana o usa «introducir a mano».</li>'; list.hidden = false; return; }
        list.innerHTML = res.map(function (c, i) {
          var sub = [c.admin1, c.country].filter(Boolean).join(', ');
          return '<li role="option" id="la-c' + i + '" data-i="' + i + '"><strong>' + esc(c.name) + '</strong> <span>' + esc(sub) + '</span></li>';
        }).join('');
        list._res = res; list.hidden = false;
      })
      .catch(function () { if (my === seq) { list.innerHTML = '<li class="la-none">No hemos podido buscar ahora. Usa «introducir a mano».</li>'; list.hidden = false; } });
  }
  function choose(i) {
    var c = list._res && list._res[i];
    if (!c) { return; }
    place = { name: c.name, sub: [c.admin1, c.country].filter(Boolean).join(', '), lat: c.latitude, lon: c.longitude, tz: c.timezone };
    cityIn.value = c.name + (c.country ? ', ' + c.country : '');
    list.hidden = true;
    placeEl.textContent = 'Lat. ' + c.latitude.toFixed(2) + ', long. ' + c.longitude.toFixed(2) + ' · zona horaria ' + (c.timezone || '?');
  }
  cityIn.addEventListener('input', function () {
    place = null; placeEl.textContent = '';
    clearTimeout(timer);
    var q = cityIn.value.trim();
    if (q.length < 2) { list.hidden = true; return; }
    timer = setTimeout(function () { search(q); }, 280);
  });
  cityIn.addEventListener('keydown', function (e) {
    var items = list.querySelectorAll('[data-i]');
    if (list.hidden || !items.length) { return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      active = (active + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items.forEach(function (li, k) { li.classList.toggle('is-active', k === active); li.setAttribute('aria-selected', k === active ? 'true' : 'false'); });
      cityIn.setAttribute('aria-activedescendant', 'la-c' + active);
    } else if (e.key === 'Enter' && active >= 0) { e.preventDefault(); choose(active); }
    else if (e.key === 'Escape') { list.hidden = true; }
  });
  list.addEventListener('mousedown', function (e) { var li = e.target.closest('[data-i]'); if (li) { e.preventDefault(); choose(+li.dataset.i); } });
  document.addEventListener('click', function (e) { if (!box.contains(e.target)) { list.hidden = true; } });
  form.elements.notime.addEventListener('change', function () { form.elements.t.disabled = this.checked; });

  /* ---- Calculation ---- */
  function fail(msg) { errEl.textContent = msg; errEl.hidden = false; }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    errEl.hidden = true;
    var f = form.elements, d = +f.d.value, m = +f.m.value, y = +f.y.value;
    if (!d || !y || d < 1 || d > 31 || y < 1900 || y > 2100) { return fail('Revisa la fecha: día del 1 al 31 y año entre 1900 y 2100.'); }
    var check = new Date(Date.UTC(y, m - 1, d));
    if (check.getUTCDate() !== d) { return fail('Esa fecha no existe. Revisa el día y el mes.'); }
    var notime = f.notime.checked, hm = (f.t.value || '12:00').split(':'), h = notime ? 12 : +hm[0], mi = notime ? 0 : +hm[1];
    var lat, lon, utc;
    var manual = f.lat.value !== '' && f.lon.value !== '';
    if (manual) {
      lat = +f.lat.value; lon = +f.lon.value;
      if (Math.abs(lat) > 90 || Math.abs(lon) > 180) { return fail('Revisa la latitud y la longitud.'); }
      if (f.utc.value === '') { return fail('Indica la diferencia con UTC, por ejemplo 1 para España en invierno.'); }
      utc = A.toUtc(y, m, d, h, mi, null, Math.round(+f.utc.value * 60));
    } else {
      if (!place) { return fail('Escribe tu ciudad y elígela de la lista.'); }
      lat = place.lat; lon = place.lon;
      try { utc = A.toUtc(y, m, d, h, mi, place.tz || 'UTC'); } catch (err) { return fail('No hemos podido leer la zona horaria. Usa «introducir a mano».'); }
    }
    render({ name: f.name.value.trim(), y: y, m: m, d: d, h: h, mi: mi, notime: notime, lat: lat, lon: lon, utc: utc, place: manual ? null : place });
  });

  function signOf(lon) { return DATA.signs[A.sign(lon)]; }
  function deg(lon) { var x = A.degIn(lon); return x.d + '°' + (x.m < 10 ? '0' : '') + x.m + '′'; }
  var MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

  function wheel(pos, ang) {
    var rot = ang ? ang.asc : 0;
    function xy(lon, r) { var a = (180 + (lon - rot)) * Math.PI / 180; return [(r * Math.cos(a)).toFixed(2), (-r * Math.sin(a)).toFixed(2)]; }
    var s = '<svg class="la-wheel" viewBox="-160 -160 320 320" role="img" aria-label="Rueda de tu carta natal">';
    s += '<circle r="150" class="la-w-out"/><circle r="118" class="la-w-in"/><circle r="62" class="la-w-core"/>';
    for (var i = 0; i < 12; i++) {
      var p1 = xy(i * 30, 118), p2 = xy(i * 30, 150), g = xy(i * 30 + 15, 134), sg = DATA.signs[i];
      s += '<path class="la-seg la-el-' + EL[sg.element] + '" d="M' + xy(i * 30, 118).join(' ') + ' A118 118 0 0 0 ' + xy(i * 30 + 30, 118).join(' ') + ' L' + xy(i * 30 + 30, 150).join(' ') + ' A150 150 0 0 1 ' + xy(i * 30, 150).join(' ') + 'Z" style="--rot:' + i + '"/>';
      s += '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '"/>';
      s += '<text class="la-w-sign" x="' + g[0] + '" y="' + g[1] + '">' + sg.glyph + VS + '</text>';
    }
    // Planets, spread apart when close.
    var keys = Object.keys(DATA.bodies).sort(function (a, b) { return pos[a] - pos[b]; }), placed = [];
    keys.forEach(function (k) {
      var lon = pos[k], r = 100;
      placed.forEach(function (q) { var dd = Math.abs(((lon - q.lon + 540) % 360) - 180); if (dd < 9 && Math.abs(q.r - r) < 1) { r -= 18; } });
      placed.push({ lon: lon, r: r });
      var t = xy(lon, r), tick1 = xy(lon, 118), tick2 = xy(lon, 111);
      s += '<line class="la-w-tick" x1="' + tick1[0] + '" y1="' + tick1[1] + '" x2="' + tick2[0] + '" y2="' + tick2[1] + '"/>';
      s += '<g class="la-w-planet la-p-' + k + '" style="--d:' + (placed.length * 0.12).toFixed(2) + 's"><circle cx="' + t[0] + '" cy="' + t[1] + '" r="10"/><text x="' + t[0] + '" y="' + t[1] + '">' + DATA.bodies[k][1] + VS + '</text></g>';
    });
    if (ang) {
      var a1 = xy(ang.asc, 62), a2 = xy(ang.asc + 180, 62), m1 = xy(ang.mc, 62), m2 = xy(ang.mc + 180, 62), al = xy(ang.asc, 160), ml = xy(ang.mc, 160);
      s += '<line class="la-w-axis" x1="' + a1[0] + '" y1="' + a1[1] + '" x2="' + a2[0] + '" y2="' + a2[1] + '"/>';
      s += '<line class="la-w-axis la-w-mc" x1="' + m1[0] + '" y1="' + m1[1] + '" x2="' + m2[0] + '" y2="' + m2[1] + '"/>';
      s += '<text class="la-w-lab" x="' + (al[0] - 0 - 2) + '" y="' + al[1] + '">AC</text><text class="la-w-lab" x="' + ml[0] + '" y="' + ml[1] + '">MC</text>';
    }
    return s + '</svg>';
  }

  function render(o) {
    var pos = A.positions(o.utc.date), ang = o.notime ? null : A.angles(o.utc.date, o.lat, o.lon);
    var sun = signOf(pos.sun), moon = signOf(pos.moon), asc = ang ? signOf(ang.asc) : null;
    // Did the Moon change sign that day? Then without the hour it is uncertain.
    var moonNote = '';
    if (o.notime) {
      var m0 = A.sign(A.positions(new Date(o.utc.date.getTime() - 12 * 3600000)).moon), m1 = A.sign(A.positions(new Date(o.utc.date.getTime() + 12 * 3600000)).moon);
      if (m0 !== m1) { moonNote = '<p class="lp-note">Ese día la Luna cambió de signo, de ' + DATA.signs[m0].name + ' a ' + DATA.signs[m1].name + '. Sin la hora no podemos saber cuál es la tuya: lee las dos.</p>'; }
    }
    var off = o.utc.offset, offTxt = 'UTC' + (off >= 0 ? '+' : '−') + Math.floor(Math.abs(off) / 60) + (Math.abs(off) % 60 ? ':' + ('0' + Math.abs(off) % 60).slice(-2) : '');
    var when = o.d + ' de ' + MONTHS[o.m - 1] + ' de ' + o.y + (o.notime ? ' (sin hora)' : ', ' + ('0' + o.h).slice(-2) + ':' + ('0' + o.mi).slice(-2) + ' (' + offTxt + ')');
    var where = o.place ? o.place.name + (o.place.sub ? ', ' + o.place.sub : '') : 'lat. ' + o.lat.toFixed(2) + ', long. ' + o.lon.toFixed(2);

    // Element balance across the seven bodies and the ascendant.
    var count = { Fuego: 0, Tierra: 0, Aire: 0, Agua: 0 }, tot = 0;
    Object.keys(DATA.bodies).forEach(function (k) { count[signOf(pos[k]).element] += k === 'sun' || k === 'moon' ? 2 : 1; tot += k === 'sun' || k === 'moon' ? 2 : 1; });
    if (asc) { count[asc.element] += 2; tot += 2; }
    var top = Object.keys(count).sort(function (a, b) { return count[b] - count[a]; }), low = top[3];
    var elText = { Fuego: 'entusiasmo, valentía y ganas de actuar', Tierra: 'constancia, sentido práctico y calma', Aire: 'ideas, palabras y relaciones', Agua: 'emoción, intuición y sensibilidad' };

    function pillar(kind, title, sg, lon, text) {
      return '<article class="la-pillar la-el-' + EL[sg.element] + '"><span class="la-pillar-g" aria-hidden="true">' + sg.glyph + VS + '</span><div><p class="lp-kicker">' + title + '</p>'
        + '<h3>' + kind + ' en ' + esc(sg.name) + (lon !== null ? ' <small>' + deg(lon) + '</small>' : '') + '</h3><p>' + esc(text) + '</p>'
        + '<p><a href="' + esc(DATA.base + sg.slug + '/') + '">Más sobre ' + esc(sg.name) + ' →</a></p></div></article>';
    }
    var h = '<section class="lp-section la-card"><span class="lp-stars" aria-hidden="true"></span>'
      + '<div class="la-card-head"><div><p class="lp-kicker">Carta natal' + (o.name ? ' de ' + esc(o.name) : '') + '</p><h2>☉' + VS + ' ' + esc(sun.name) + ' · ☽' + VS + ' ' + esc(moon.name) + (asc ? ' · ↑ ' + esc(asc.name) : '') + '</h2>'
      + '<p class="lp-muted">' + esc(when) + '<br>' + esc(where) + '</p></div>'
      + '<div class="la-card-btns"><button type="button" class="lp-chip" data-astro-print>Imprimir o guardar en PDF</button><button type="button" class="lp-chip" data-astro-again>Otra carta</button></div></div>'
      + '<div class="la-card-body">' + wheel(pos, ang) + '<table class="la-table"><thead><tr><th></th><th>Signo</th><th>Grado</th></tr></thead><tbody>'
      + Object.keys(DATA.bodies).map(function (k) { var sg = signOf(pos[k]); return '<tr><th><span aria-hidden="true">' + DATA.bodies[k][1] + VS + '</span> ' + DATA.bodies[k][0] + '</th><td>' + sg.glyph + VS + ' ' + esc(sg.name) + '</td><td>' + deg(pos[k]) + '</td></tr>'; }).join('')
      + (ang ? '<tr><th>↑ Ascendente</th><td>' + asc.glyph + VS + ' ' + esc(asc.name) + '</td><td>' + deg(ang.asc) + '</td></tr><tr><th>MC Medio cielo</th><td>' + signOf(ang.mc).glyph + VS + ' ' + esc(signOf(ang.mc).name) + '</td><td>' + deg(ang.mc) + '</td></tr>' : '')
      + '</tbody></table></div></section>';

    h += '<section class="lp-section"><h2>Tus tres pilares</h2><div class="la-pillars">'
      + pillar('Sol', 'Tu esencia', sun, pos.sun, sun.sol)
      + pillar('Luna', 'Tus emociones', moon, o.notime ? null : pos.moon, moon.luna)
      + (asc ? pillar('Ascendente', 'Cómo te ven', asc, ang.asc, asc.asc) : '<article class="la-pillar la-pillar--off"><div><p class="lp-kicker">Cómo te ven</p><h3>Ascendente</h3><p>Para calcular tu ascendente necesitamos tu hora de nacimiento: cambia de signo cada dos horas aproximadamente. Si la consigues, vuelve a calcular tu carta.</p></div></article>')
      + '</div>' + moonNote + '</section>';

    h += '<section class="lp-section"><h2>Tus planetas personales</h2><div class="la-planets">'
      + ['mercury', 'venus', 'mars'].map(function (k) { var sg = signOf(pos[k]), key = { mercury: 'mercurio', venus: 'venus', mars: 'marte' }[k]; return '<div><h3><span aria-hidden="true">' + DATA.bodies[k][1] + VS + '</span> ' + DATA.bodies[k][0] + ' en ' + esc(sg.name) + '</h3><p class="lp-muted">' + esc(DATA.bodies[k][2]) + '</p><p>' + esc(sg[key]) + '</p></div>'; }).join('')
      + '</div><p class="lp-muted">Júpiter en ' + esc(signOf(pos.jupiter).name) + ' y Saturno en ' + esc(signOf(pos.saturn).name) + ': como se mueven despacio, los compartes con las personas nacidas en tu misma época.</p></section>';

    h += '<section class="lp-section lp-box"><span class="lp-stars" aria-hidden="true"></span><h2>Tu equilibrio de elementos</h2><div class="la-bars">'
      + ['Fuego', 'Tierra', 'Aire', 'Agua'].map(function (e) { var pc = Math.round(count[e] / tot * 100); return '<div class="la-bar la-el-' + EL[e] + '"><span>' + e + '</span><i style="--w:' + pc + '%"></i><b>' + pc + ' %</b></div>'; }).join('')
      + '</div><p>Predomina el <strong>' + top[0].toLowerCase() + '</strong>: ' + elText[top[0]] + '. ' + (count[low] === 0 ? 'No tienes planetas en ' + low.toLowerCase() + ': puede que te cueste más conectar con ' + elText[low] + ', y quizá lo busques en otras personas.' : 'El elemento más bajo es el ' + low.toLowerCase() + ' (' + elText[low] + '): cultivarlo puede darte equilibrio.') + '</p></section>';

    h += '<p class="lp-note">La carta natal es, para nosotros, un lenguaje simbólico para conocerte y reflexionar, no una predicción. Posiciones tropicales y geocéntricas calculadas en tu navegador; no guardamos tus datos.</p>';
    out.innerHTML = h;
    out.hidden = false;
    out.querySelector('[data-astro-print]').addEventListener('click', function () { window.print(); });
    out.querySelector('[data-astro-again]').addEventListener('click', function () { out.hidden = true; form.reset(); place = null; placeEl.textContent = ''; form.elements.t.disabled = false; box.scrollIntoView({ behavior: 'smooth', block: 'start' }); form.elements.d.focus({ preventScroll: true }); });
    requestAnimationFrame(function () { out.classList.add('is-in'); out.focus({ preventScroll: true }); out.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  }
})();
