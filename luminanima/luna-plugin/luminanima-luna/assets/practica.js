/* Espiritualidad práctica: show moon times in the visitor's own time zone. */
(function () {
  var tz;
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { return; }
  if (!tz || tz === 'Europe/Berlin' || tz === 'Europe/Madrid' || tz === 'Europe/Paris' || tz === 'Europe/Rome') return;
  var opts = {
    date: { day: 'numeric', month: 'long' },
    datetime: { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' },
    short: { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }
  };
  document.querySelectorAll('time[data-ts]').forEach(function (el) {
    var d = new Date(Number(el.getAttribute('data-ts')) * 1000);
    var mode = el.getAttribute('data-mode') || 'datetime';
    try {
      var s = new Intl.DateTimeFormat('es', opts[mode] || opts.datetime).format(d);
      el.textContent = mode === 'short' ? s.replace(/,\s*/, ' · ').replace('.', '') : s;
    } catch (e) {}
  });
  var city = tz.split('/').pop().replace(/_/g, ' ');
  document.querySelectorAll('[data-tz-note]').forEach(function (el) {
    el.textContent = 'Horas en tu zona horaria (' + city + ').';
  });
})();
