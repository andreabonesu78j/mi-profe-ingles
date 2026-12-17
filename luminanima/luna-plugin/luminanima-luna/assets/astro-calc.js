/*
 * Luminanima natal chart maths, in the browser. Positions from the orbital elements and perturbation
 * terms published by Paul Schlyter ("How to compute planetary positions"); tropical zodiac, equinox of
 * date, geocentric. Accuracy: about a minute of arc for the Sun, a few for the Moon and the planets,
 * which is plenty to name signs and degrees.
 */
(function (root) {
  'use strict';
  var R = Math.PI / 180;
  function norm(x) { x %= 360; return x < 0 ? x + 360 : x; }
  function sin(d) { return Math.sin(d * R); }
  function cos(d) { return Math.cos(d * R); }
  function atan2d(y, x) { return Math.atan2(y, x) / R; }

  /** Julian day for a Date (UTC). */
  function jd(date) { return date.getTime() / 86400000 + 2440587.5; }

  function elements(name, d) {
    switch (name) {
      case 'sun': return { N: 0, i: 0, w: 282.9404 + 4.70935e-5 * d, a: 1, e: 0.016709 - 1.151e-9 * d, M: 356.0470 + 0.9856002585 * d };
      case 'moon': return { N: 125.1228 - 0.0529538083 * d, i: 5.1454, w: 318.0634 + 0.1643573223 * d, a: 60.2666, e: 0.0549, M: 115.3654 + 13.0649929509 * d };
      case 'mercury': return { N: 48.3313 + 3.24587e-5 * d, i: 7.0047 + 5e-8 * d, w: 29.1241 + 1.01444e-5 * d, a: 0.387098, e: 0.205635 + 5.59e-10 * d, M: 168.6562 + 4.0923344368 * d };
      case 'venus': return { N: 76.6799 + 2.4659e-5 * d, i: 3.3946 + 2.75e-8 * d, w: 54.891 + 1.38374e-5 * d, a: 0.72333, e: 0.006773 - 1.302e-9 * d, M: 48.0052 + 1.6021302244 * d };
      case 'mars': return { N: 49.5574 + 2.11081e-5 * d, i: 1.8497 - 1.78e-8 * d, w: 286.5016 + 2.92961e-5 * d, a: 1.523688, e: 0.093405 + 2.516e-9 * d, M: 18.6021 + 0.5240207766 * d };
      case 'jupiter': return { N: 100.4542 + 2.76854e-5 * d, i: 1.303 - 1.557e-7 * d, w: 273.8777 + 1.64505e-5 * d, a: 5.20256, e: 0.048498 + 4.469e-9 * d, M: 19.895 + 0.0830853001 * d };
      case 'saturn': return { N: 113.6634 + 2.3898e-5 * d, i: 2.4886 - 1.081e-7 * d, w: 339.3939 + 2.97661e-5 * d, a: 9.55475, e: 0.055546 - 9.499e-9 * d, M: 316.967 + 0.0334442282 * d };
    }
  }

  /** Position in the orbital plane turned into ecliptic rectangular coordinates. */
  function orbit(el) {
    var M = norm(el.M), e = el.e, E = M + (e / R) * sin(M) * (1 + e * cos(M));
    for (var k = 0; k < 8; k++) { E = E - (E - (e / R) * sin(E) - M) / (1 - e * cos(E)); }
    var xv = el.a * (cos(E) - e), yv = el.a * Math.sqrt(1 - e * e) * sin(E);
    var v = atan2d(yv, xv), r = Math.sqrt(xv * xv + yv * yv), vw = v + el.w;
    return {
      x: r * (cos(el.N) * cos(vw) - sin(el.N) * sin(vw) * cos(el.i)),
      y: r * (sin(el.N) * cos(vw) + cos(el.N) * sin(vw) * cos(el.i)),
      z: r * sin(vw) * sin(el.i), v: v, r: r,
    };
  }

  /** Ecliptic longitudes (degrees, 0 = 0° Aries) of the Sun, Moon and planets for a Date in UTC. */
  function positions(date) {
    var d = jd(date) - 2451543.5;
    var s = elements('sun', d), so = orbit(s);
    var sunLon = norm(so.v + s.w), xs = so.r * cos(sunLon), ys = so.r * sin(sunLon);
    var out = { sun: sunLon };

    var m = elements('moon', d), mo = orbit(m);
    var Ms = norm(s.M), Mm = norm(m.M), Ls = norm(Ms + s.w), Lm = norm(Mm + m.w + m.N), D = Lm - Ls, F = Lm - m.N;
    out.moon = norm(atan2d(mo.y, mo.x)
      - 1.274 * sin(Mm - 2 * D) + 0.658 * sin(2 * D) - 0.186 * sin(Ms) - 0.059 * sin(2 * Mm - 2 * D)
      - 0.057 * sin(Mm - 2 * D + Ms) + 0.053 * sin(Mm + 2 * D) + 0.046 * sin(2 * D - Ms) + 0.041 * sin(Mm - Ms)
      - 0.035 * sin(D) - 0.031 * sin(Mm + Ms) - 0.015 * sin(2 * F - 2 * D) + 0.011 * sin(Mm - 4 * D));

    var Mj = norm(elements('jupiter', d).M), Msa = norm(elements('saturn', d).M);
    ['mercury', 'venus', 'mars', 'jupiter', 'saturn'].forEach(function (p) {
      var o = orbit(elements(p, d)), lon = atan2d(o.y + ys, o.x + xs);
      if (p === 'jupiter') {
        lon += -0.332 * sin(2 * Mj - 5 * Msa - 67.6) - 0.056 * sin(2 * Mj - 2 * Msa + 21) + 0.042 * sin(3 * Mj - 5 * Msa + 21)
          - 0.036 * sin(Mj - 2 * Msa) + 0.022 * cos(Mj - Msa) + 0.023 * sin(2 * Mj - 3 * Msa + 52) - 0.016 * sin(Mj - 5 * Msa - 69);
      }
      if (p === 'saturn') {
        lon += 0.812 * sin(2 * Mj - 5 * Msa - 67.6) - 0.229 * cos(2 * Mj - 4 * Msa - 2) + 0.119 * sin(Mj - 2 * Msa - 3)
          + 0.046 * sin(2 * Mj - 6 * Msa - 69) + 0.014 * sin(Mj - 3 * Msa + 32);
      }
      out[p] = norm(lon);
    });
    return out;
  }

  /** Ascendant and Midheaven for a Date (UTC), latitude and east longitude in degrees. */
  function angles(date, lat, lon) {
    var J = jd(date), T = (J - 2451545) / 36525;
    var gmst = 280.46061837 + 360.98564736629 * (J - 2451545) + 0.000387933 * T * T;
    var ramc = norm(gmst + lon), eps = 23.4392911 - 0.0130042 * T;
    var asc = norm(atan2d(cos(ramc), -(sin(ramc) * cos(eps) + Math.tan(lat * R) * sin(eps))));
    var mc = norm(atan2d(sin(ramc), cos(ramc) * cos(eps)));
    return { asc: asc, mc: mc };
  }

  /** Minutes east of UTC that the IANA zone used at the given UTC instant. */
  function zoneOffset(utcMs, zone) {
    var f = new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    var p = {};
    f.formatToParts(new Date(utcMs)).forEach(function (x) { p[x.type] = x.value; });
    var asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second);
    return Math.round((asUtc - utcMs) / 60000);
  }

  /** Local wall time in a zone (or a fixed offset in minutes) to a UTC Date. */
  function toUtc(y, mo, dd, h, mi, zone, fixedOffset) {
    var wall = Date.UTC(y, mo - 1, dd, h, mi);
    if (typeof fixedOffset === 'number') { return { date: new Date(wall - fixedOffset * 60000), offset: fixedOffset }; }
    var off = zoneOffset(wall, zone);
    off = zoneOffset(wall - off * 60000, zone);
    return { date: new Date(wall - off * 60000), offset: off };
  }

  function sign(lon) { return Math.floor(norm(lon) / 30); }
  function degIn(lon) { var x = norm(lon) % 30; return { d: Math.floor(x), m: Math.floor((x % 1) * 60) }; }

  root.LunaAstro = { positions: positions, angles: angles, toUtc: toUtc, zoneOffset: zoneOffset, sign: sign, degIn: degIn, norm: norm };
})(typeof window !== 'undefined' ? window : globalThis);
