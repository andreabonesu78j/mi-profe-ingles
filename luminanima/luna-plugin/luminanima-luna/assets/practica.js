/* Espiritualidad práctica: local times, stars, lunar cycle slider, scroll reveal and the guided ritual mode. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- times in the visitor's own time zone ---------- */
  (function () {
    var tz;
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { return; }
    if (!tz || /^Europe\/(Berlin|Madrid|Paris|Rome)$/.test(tz)) return;
    var opts = {
      date: { day: 'numeric', month: 'long' },
      datetime: { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' },
      short: { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' },
      weekday: { weekday: 'long', day: 'numeric', month: 'long' }
    };
    $$('time[data-ts]').forEach(function (el) {
      var d = new Date(Number(el.getAttribute('data-ts')) * 1000);
      var mode = el.getAttribute('data-mode') || 'datetime';
      try {
        var s = new Intl.DateTimeFormat('es', opts[mode] || opts.datetime).format(d);
        el.textContent = mode === 'short' ? s.replace(/,\s*/, ' · ').replace('.', '') : s;
      } catch (e) {}
    });
    var city = tz.split('/').pop().replace(/_/g, ' ');
    $$('[data-tz-note]').forEach(function (el) { el.textContent = 'Horas en tu zona horaria (' + city + ').'; });
  })();

  /* ---------- twinkling stars in the night boxes ---------- */
  function stars(box, n) {
    var frag = document.createDocumentFragment();
    for (var i = 0; i < n; i++) {
      var s = document.createElement('i');
      var size = Math.random() < 0.15 ? 3 : Math.random() < 0.5 ? 2 : 1;
      s.style.cssText = 'left:' + (Math.random() * 100).toFixed(2) + '%;top:' + (Math.random() * 100).toFixed(2) + '%;width:' + size + 'px;height:' + size + 'px;animation-delay:' + (Math.random() * 6).toFixed(2) + 's;animation-duration:' + (3 + Math.random() * 4).toFixed(2) + 's';
      frag.appendChild(s);
    }
    box.appendChild(frag);
  }
  $$('.lp-stars').forEach(function (box) {
    var area = box.parentNode.offsetWidth * box.parentNode.offsetHeight;
    stars(box, Math.max(14, Math.min(70, Math.round(area / 5000))));
  });

  /* ---------- moon drawing (same maths as the PHP version) ---------- */
  function moonPath(frac) {
    var c = Math.cos(2 * Math.PI * frac), rx = Math.abs(c) * 50, right = frac < 0.5;
    var outer = right ? 1 : 0, inner = (c > 0) === right ? 0 : 1;
    return 'M50,0 A50,50 0 0,' + outer + ' 50,100 A' + rx.toFixed(2) + ',50 0 0,' + inner + ' 50,0 Z';
  }
  function phaseOf(age) {
    var L = 29.53, f = age / L;
    if (age < 1 || age > L - 1) return { name: 'Luna nueva', slug: 'luna-nueva', hint: 'Momento de sembrar intenciones.' };
    if (Math.abs(age - L / 4) < 1) return { name: 'Cuarto creciente', slug: 'cuarto-creciente', hint: 'Momento de pasar a la acción.' };
    if (Math.abs(age - L / 2) < 1) return { name: 'Luna llena', slug: 'luna-llena', hint: 'Momento de agradecer y soltar.' };
    if (Math.abs(age - 3 * L / 4) < 1) return { name: 'Cuarto menguante', slug: 'cuarto-menguante', hint: 'Momento de ordenar y descansar.' };
    if (f < 0.25) return { name: 'Luna creciente', slug: 'luna-nueva', hint: 'Tus intenciones empiezan a tomar forma.' };
    if (f < 0.5) return { name: 'Gibosa creciente', slug: 'cuarto-creciente', hint: 'Sigue con constancia: la luz aumenta.' };
    if (f < 0.75) return { name: 'Gibosa menguante', slug: 'luna-llena', hint: 'Buen momento para compartir lo aprendido.' };
    return { name: 'Luna menguante', slug: 'cuarto-menguante', hint: 'Recoge, limpia y prepárate para empezar de nuevo.' };
  }

  /* ---------- lunar cycle slider ---------- */
  var cycle = $('[data-cycle]');
  if (cycle) {
    var range = $('input[type=range]', cycle), svg = $('.lp-cycle-moon svg', cycle);
    var today = Number(cycle.getAttribute('data-age')) || 0, base = cycle.getAttribute('data-base');
    var path = svg && svg.querySelector('path');
    if (svg && !path) { // new moon today: the SVG has no lit path yet
      path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      var grad = svg.querySelector('radialGradient');
      path.setAttribute('fill', grad ? 'url(#' + grad.id + ')' : '#f3e2b0');
      svg.insertBefore(path, svg.lastChild);
    }
    var nameEl = $('[data-cycle-name]', cycle), dayEl = $('[data-cycle-day]', cycle), hintEl = $('[data-cycle-hint]', cycle);
    var link = $('[data-cycle-link]', cycle), back = $('[data-cycle-today]', cycle);
    var draw = function (age, user) {
      var f = age / 29.53;
      if (path) path.setAttribute('d', f > 0.005 && f < 0.995 ? moonPath(f) : 'M0,0');
      var p = phaseOf(age);
      nameEl.textContent = p.name;
      dayEl.textContent = 'día ' + (Math.floor(age) + 1) + ' del ciclo';
      hintEl.textContent = p.hint;
      link.href = base + p.slug + '/';
      if (user) back.hidden = Math.abs(age - today) < 0.15;
    };
    $('.lp-cycle-controls', cycle).hidden = false;
    range.addEventListener('input', function () { draw(Number(range.value), true); });
    back.addEventListener('click', function () { range.value = today; draw(today, true); });
    draw(today, false);
    // On first view, play the cycle from new moon up to today.
    if (!reduce && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        var t0 = null, dur = 1800;
        var step = function (t) {
          if (t0 === null) t0 = t;
          var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3), a = today * e;
          range.value = a; draw(a, false);
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }, { threshold: 0.4 });
      io.observe(cycle);
    }
  }

  /* ---------- gentle reveal on scroll ---------- */
  if (!reduce && 'IntersectionObserver' in window) {
    var items = $$('.lp-card, .lp-steps li, .lp-month, .lp-phases li, .lp-steps3 > div, .lp-faq details');
    document.documentElement.classList.add('lp-anim');
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); ro.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; ro.observe(el); });
  }

  /* ---------- guided ritual: one step at a time, full screen ---------- */
  var openBtn = $('.lp-guided-open');
  if (openBtn) {
    var sec = openBtn.closest('[data-ritual-title]');
    var steps = $$('.lp-steps li', sec).map(function (li) {
      return { t: $('h3', li).textContent, p: $('p', li).textContent };
    });
    var candle = sec.getAttribute('data-candle') === '1';
    openBtn.hidden = false;
    var ov, idx = 0, lastFocus;
    var render = function () {
      var s = steps[idx];
      $('.lp-g-count', ov).textContent = 'Paso ' + (idx + 1) + ' de ' + steps.length;
      $('.lp-g-title', ov).textContent = s.t;
      $('.lp-g-text', ov).textContent = s.p;
      $('.lp-g-prev', ov).disabled = idx === 0;
      $('.lp-g-next', ov).textContent = idx === steps.length - 1 ? 'Terminar' : 'Siguiente';
      $$('.lp-g-dots i', ov).forEach(function (d, i) { d.className = i === idx ? 'on' : i < idx ? 'done' : ''; });
      var body = $('.lp-g-body', ov);
      body.classList.remove('lp-g-in'); void body.offsetWidth; body.classList.add('lp-g-in');
    };
    var close = function () {
      if (!ov) return;
      ov.remove(); ov = null;
      document.documentElement.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      if (lastFocus) lastFocus.focus();
    };
    var finish = function () {
      $('.lp-g-count', ov).textContent = '';
      $('.lp-g-title', ov).textContent = 'Has terminado';
      $('.lp-g-text', ov).textContent = 'Gracias por regalarte este momento. Respira hondo una vez más antes de volver a tu día.';
      $('.lp-g-nav', ov).innerHTML = '<button type="button" class="lp-btn lp-g-close2">Cerrar</button>';
      $('.lp-g-close2', ov).addEventListener('click', close);
      $('.lp-g-close2', ov).focus();
      $$('.lp-g-dots i', ov).forEach(function (d) { d.className = 'done'; });
      if (candle) $('.lp-g-candle', ov).classList.add('lp-g-out');
    };
    var onKey = function (e) {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') $('.lp-g-next', ov) && $('.lp-g-next', ov).click();
      else if (e.key === 'ArrowLeft') $('.lp-g-prev', ov) && !$('.lp-g-prev', ov).disabled && $('.lp-g-prev', ov).click();
      else if (e.key === 'Tab') { // keep focus inside
        var f = $$('button', ov).filter(function (b) { return !b.disabled; });
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    openBtn.addEventListener('click', function () {
      lastFocus = openBtn; idx = 0;
      ov = document.createElement('div');
      ov.className = 'lp-guided';
      ov.setAttribute('role', 'dialog');
      ov.setAttribute('aria-modal', 'true');
      ov.setAttribute('aria-label', sec.getAttribute('data-ritual-title'));
      ov.innerHTML = '<span class="lp-stars" aria-hidden="true"></span>'
        + '<button type="button" class="lp-g-x" aria-label="Cerrar">×</button>'
        + '<div class="lp-g-inner">'
        + (candle ? '<div class="lp-g-candle" aria-hidden="true"><span class="lp-g-glow"></span><span class="lp-g-flame"></span><span class="lp-g-wick"></span><span class="lp-g-wax"></span></div>'
                  : '<div class="lp-g-breath" aria-hidden="true"><span></span></div>')
        + '<p class="lp-g-ritual"></p>'
        + '<div class="lp-g-body" aria-live="polite"><p class="lp-g-count"></p><h2 class="lp-g-title"></h2><p class="lp-g-text"></p></div>'
        + '<div class="lp-g-dots" aria-hidden="true">' + steps.map(function () { return '<i></i>'; }).join('') + '</div>'
        + '<div class="lp-g-nav"><button type="button" class="lp-btn lp-btn--ghost lp-g-prev">Anterior</button><button type="button" class="lp-btn lp-g-next">Siguiente</button></div>'
        + '<p class="lp-g-tip">Lee el paso, hazlo sin prisa y pasa al siguiente cuando estés lista o listo.</p>'
        + '</div>';
      $('.lp-g-ritual', ov).textContent = sec.getAttribute('data-ritual-title');
      document.body.appendChild(ov);
      stars($('.lp-stars', ov), 90);
      document.documentElement.style.overflow = 'hidden';
      $('.lp-g-x', ov).addEventListener('click', close);
      $('.lp-g-prev', ov).addEventListener('click', function () { if (idx > 0) { idx--; render(); } });
      $('.lp-g-next', ov).addEventListener('click', function () { if (idx < steps.length - 1) { idx++; render(); } else finish(); });
      document.addEventListener('keydown', onKey);
      render();
      $('.lp-g-next', ov).focus();
    });
  }

  /* ---------- breathing guide: the orb grows on the inhale, rests on the holds, shrinks on the exhale.
     A session timer shows time left, time done and breaths; Parar pauses, Empezar resumes. ---------- */
  $$('[data-breath]').forEach(function (box) {
    var orb = $('.lb-breath-orb', box), cue = $('[data-breath-cue]', box), cnt = $('[data-breath-count]', box);
    var help = $('[data-breath-help]', box), go = $('[data-breath-go]', box), minSel = $('[data-breath-min]', box);
    var resetBtn = $('[data-breath-reset]', box), bar = $('[data-breath-bar]', box);
    var leftEl = $('[data-breath-left]', box), elEl = $('[data-breath-elapsed]', box), cyEl = $('[data-breath-cycles]', box);
    var modes = $$('.lb-breath-modes button', box);
    var t = modes[0].getAttribute('data-t').split(',').map(Number);
    var labels = ['Toma aire', 'Mantén', 'Suelta el aire', 'Pausa'];
    var timer = null, tick = null, clock = null, running = false;
    var total = 0, done = 0, startAt = 0, cycles = 0, i = 0;
    var mmss = function (ms) { var s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); };
    var paint = function () {
      var d = done + (running && startAt ? Date.now() - startAt : 0);
      leftEl.textContent = mmss(total - d); elEl.textContent = mmss(Math.floor(d / 1000) * 1000); cyEl.textContent = cycles;
      if (bar) bar.style.strokeDashoffset = String(100 - Math.min(100, d / total * 100));
      return d;
    };
    var setTotal = function () { total = Number(minSel.value) * 60000; paint(); };
    var halt = function () {
      clearTimeout(timer); clearInterval(tick); clearInterval(clock);
      if (startAt) { done += Date.now() - startAt; startAt = 0; }
      running = false; box.classList.remove('is-running');
    };
    var reset = function (msg) {
      halt(); done = 0; cycles = 0; i = 0; setTotal();
      orb.style.transition = 'transform 1.2s ease'; orb.style.transform = 'scale(.62)'; orb.setAttribute('data-phase', '');
      cue.textContent = msg || 'Pulsa empezar'; cnt.textContent = ''; go.textContent = 'Empezar'; resetBtn.hidden = true;
    };
    var phase = function () {
      if (!running) return;
      var k = i % 4;
      if (k === 0 && i > 0) cycles++;
      if (k === 0 && paint() >= total) {
        halt(); paint(); go.textContent = 'Empezar'; resetBtn.hidden = false;
        orb.style.transition = 'transform 1.2s ease'; orb.style.transform = 'scale(.62)'; orb.setAttribute('data-phase', '');
        cue.textContent = 'Hecho. Respira normal y vuelve poco a poco.'; cnt.textContent = '';
        done = 0; i = 0; // the breath count stays on screen until the next start
        box.setAttribute('data-finished', '1');
        return;
      }
      var sec = t[k];
      i++;
      if (!sec) { phase(); return; }
      cue.textContent = labels[k];
      orb.setAttribute('data-phase', k);
      orb.style.transition = 'transform ' + sec + 's ' + (k === 0 || k === 2 ? 'cubic-bezier(.45,.05,.55,.95)' : 'linear');
      if (k === 0) orb.style.transform = 'scale(1)';
      if (k === 2) orb.style.transform = 'scale(.62)';
      var left = sec; cnt.textContent = left;
      clearInterval(tick);
      tick = setInterval(function () { left--; cnt.textContent = left > 0 ? left : ''; }, 1000);
      timer = setTimeout(phase, sec * 1000);
    };
    modes.forEach(function (b) {
      b.addEventListener('click', function () {
        modes.forEach(function (o) { o.setAttribute('aria-checked', o === b ? 'true' : 'false'); });
        t = b.getAttribute('data-t').split(',').map(Number);
        help.textContent = b.getAttribute('data-help');
        if (running || done) reset('Ritmo cambiado. Pulsa empezar.');
      });
    });
    minSel.addEventListener('change', function () { if (!running && !done) setTotal(); else reset('Duración cambiada. Pulsa empezar.'); });
    resetBtn.addEventListener('click', function () { reset(); });
    go.addEventListener('click', function () {
      if (running) { // pause
        halt(); paint(); clearTimeout(timer);
        orb.style.transition = 'transform .8s ease'; orb.style.transform = 'scale(.62)'; orb.setAttribute('data-phase', '');
        cue.textContent = 'En pausa'; cnt.textContent = ''; go.textContent = 'Seguir'; resetBtn.hidden = false;
        i = 0; // resume from a fresh inhale
        return;
      }
      if (box.getAttribute('data-finished')) { box.removeAttribute('data-finished'); cycles = 0; done = 0; setTotal(); }
      running = true; box.classList.add('is-running'); go.textContent = 'Parar'; resetBtn.hidden = false;
      cue.textContent = 'Prepárate…'; cnt.textContent = '';
      orb.style.transition = 'transform .6s ease'; orb.style.transform = 'scale(.62)';
      timer = setTimeout(function () { startAt = Date.now(); clock = setInterval(paint, 250); phase(); }, 1500);
    });
    orb.style.transform = 'scale(.62)';
    setTotal();
  });

  /* ---------- meditation timer: a soft bowl-like bell made with Web Audio, no sound files ---------- */
  var actx = null;
  var bell = function (times) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
    } catch (e) { return; }
    for (var n = 0; n < times; n++) {
      var t0 = actx.currentTime + 0.05 + n * 2.6;
      [[392, 0.32, 7], [392 * 2.76, 0.11, 4], [392 * 5.4, 0.05, 2.2], [394.5, 0.12, 7]].forEach(function (p) {
        var o = actx.createOscillator(), g = actx.createGain();
        o.type = 'sine'; o.frequency.value = p[0];
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(p[1], t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + p[2]);
        o.connect(g); g.connect(actx.destination); o.start(t0); o.stop(t0 + p[2] + 0.1);
      });
    }
  };
  $$('[data-medtimer]').forEach(function (box) {
    var big = $('[data-med-big]', box), cue = $('[data-med-cue]', box), bar = $('[data-med-bar]', box);
    var leftEl = $('[data-med-left]', box), elEl = $('[data-med-elapsed]', box), bellEl = $('[data-med-bells]', box);
    var minSel = $('[data-med-min]', box), everySel = $('[data-med-every]', box), endSel = $('[data-med-end]', box);
    var go = $('[data-med-go]', box), resetBtn = $('[data-med-reset]', box), test = $('[data-med-test]', box);
    var total = 0, done = 0, startAt = 0, clock = null, running = false, rung = 0, lock = null, last = 0;
    var mmss = function (ms) { var s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); };
    var elapsed = function () { return done + (running && startAt ? Date.now() - startAt : 0); };
    var wake = function (on) {
      try {
        if (on && navigator.wakeLock && !lock) navigator.wakeLock.request('screen').then(function (l) { lock = l; }).catch(function () {});
        if (!on && lock) { lock.release(); lock = null; }
      } catch (e) {}
    };
    var paint = function () {
      var d = Math.min(elapsed(), total);
      big.textContent = mmss(total - d); leftEl.textContent = mmss(total - d); elEl.textContent = mmss(d);
      bellEl.textContent = rung;
      if (bar) bar.style.strokeDashoffset = String(100 - Math.min(100, d / total * 100));
      return d;
    };
    var setTotal = function () { total = Number(minSel.value) * 60000; paint(); };
    var stop = function () {
      clearInterval(clock);
      if (startAt) { done += Date.now() - startAt; startAt = 0; }
      running = false; box.classList.remove('is-running', 'is-med-running'); wake(false);
    };
    var ring = function (n) { if (n > 0) { bell(n); rung += n; } };
    var tickFn = function () {
      var d = paint(), every = Number(everySel.value) * 60000;
      if (d >= total) {
        stop(); ring(Number(endSel.value)); paint();
        cue.textContent = 'Hecho. Quédate un momento y vuelve despacio.'; go.textContent = 'Empezar'; resetBtn.hidden = false;
        box.setAttribute('data-finished', '1');
        return;
      }
      if (every && Math.floor(d / every) > Math.floor(last / every)) {
        ring(1); cue.textContent = 'Vuelve a tu ancla';
        setTimeout(function () { if (running) cue.textContent = 'Meditando…'; }, 6000);
      }
      last = d;
    };
    var reset = function () {
      stop(); done = 0; rung = 0; last = 0; box.removeAttribute('data-finished'); setTotal();
      cue.textContent = 'Pulsa empezar'; go.textContent = 'Empezar'; resetBtn.hidden = true;
    };
    minSel.addEventListener('change', reset);
    resetBtn.addEventListener('click', reset);
    test.addEventListener('click', function () { bell(1); });
    go.addEventListener('click', function () {
      if (running) { stop(); paint(); cue.textContent = 'En pausa'; go.textContent = 'Seguir'; resetBtn.hidden = false; return; }
      if (box.getAttribute('data-finished')) reset();
      var fresh = !done;
      running = true; box.classList.add('is-running', 'is-med-running'); go.textContent = 'Pausar'; resetBtn.hidden = false; wake(true);
      if (fresh) ring(1);
      cue.textContent = 'Meditando…';
      startAt = Date.now(); clock = setInterval(tickFn, 250);
    });
    document.addEventListener('visibilitychange', function () { if (!document.hidden && running) { tickFn(); wake(true); } });
    setTotal();
  });

  /* ---------- writing question: today's is server-rendered; offer another on request ---------- */
  $$('[data-questions]').forEach(function (box) {
    var list; try { list = JSON.parse(box.getAttribute('data-questions')); } catch (e) { return; }
    var el = $('[data-question]', box), btn = $('[data-question-next]', box);
    btn.hidden = false;
    btn.addEventListener('click', function () {
      var cur = el.textContent, q = cur;
      while (q === cur && list.length > 1) q = list[Math.floor(Math.random() * list.length)];
      el.classList.remove('is-new'); void el.offsetWidth; el.textContent = q; el.classList.add('is-new');
    });
  });
})();
