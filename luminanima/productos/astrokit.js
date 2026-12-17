// Shared pieces for the astrology guides: icon, sign data, glyphs, element colours.
const SD = require('./astro-signos.json');

const ORDER = ['aries', 'tauro', 'geminis', 'cancer', 'leo', 'virgo', 'libra', 'escorpio', 'sagitario', 'capricornio', 'acuario', 'piscis'];
const SIGNS = ORDER.map((k) => ({ slug: k, ...SD.signs[k] }));
const BODIES = SD.bodies;
const EL = { Fuego: '#d9774f', Tierra: '#7f9a5c', Aire: '#c9a347', Agua: '#5f84b5' };
const g = (s) => `<span style="font-family:'DejaVu Sans',sans-serif">${s}\uFE0E</span>`;
const byName = Object.fromEntries(SIGNS.map((s) => [s.name, s]));

// A zodiac wheel with a star in the middle. Outline version when size >= 400 (watermark).
function wheel(size = 60, halo = false) {
  const big = size >= 400;
  const R = 44;
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 * Math.PI) / 180;
    return `<line x1="${50 + 34 * Math.cos(a)}" y1="${50 + 34 * Math.sin(a)}" x2="${50 + R * Math.cos(a)}" y2="${50 + R * Math.sin(a)}" stroke="#d6af5b" stroke-width="${big ? 0.8 : 1.2}"/>`;
  }).join('');
  const star = 'M50 34L54 46L66 50L54 54L50 66L46 54L34 50L46 46Z';
  return `<svg width="${size}" height="${size}" viewBox="-10 -10 120 120" style="display:inline-block">
  <defs><radialGradient id="az" r="60%"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e2c47c"/></radialGradient>
  <radialGradient id="azh" r="50%"><stop offset="0" stop-color="#f3e2b0" stop-opacity=".45"/><stop offset="1" stop-color="#f3e2b0" stop-opacity="0"/></radialGradient></defs>
  ${halo ? '<circle cx="50" cy="50" r="62" fill="url(#azh)"/>' : ''}
  <circle cx="50" cy="50" r="${R}" fill="none" stroke="#d6af5b" stroke-width="${big ? 1.5 : 2}"/>
  <circle cx="50" cy="50" r="34" fill="none" stroke="#d6af5b" stroke-width="${big ? 1 : 1.4}" stroke-dasharray="2 3"/>
  ${ticks}
  <path d="${star}" ${big ? 'fill="none" stroke="#d6af5b" stroke-width="1.5"' : 'fill="url(#az)"'}/></svg>`;
}

// Empty chart wheel to fill in by hand (12 sectors, sign glyphs outside).
function blankChart(size = 150, withSigns = true) {
  const parts = [];
  for (let i = 0; i < 12; i++) {
    const a = ((180 - i * 30) * Math.PI) / 180;
    parts.push(`<line x1="${100 + 30 * Math.cos(a)}" y1="${100 - 30 * Math.sin(a)}" x2="${100 + 92 * Math.cos(a)}" y2="${100 - 92 * Math.sin(a)}" stroke="#c9b48a" stroke-width=".5"/>`);
    if (withSigns) {
      const m = ((180 - i * 30 - 15) * Math.PI) / 180;
      parts.push(`<text x="${100 + 84 * Math.cos(m)}" y="${100 - 84 * Math.sin(m) + 3.5}" text-anchor="middle" font-size="9" fill="${EL[SIGNS[i].element]}" font-family="DejaVu Sans">${SIGNS[i].glyph}\uFE0E</text>`);
    }
  }
  return `<svg width="${size}mm" height="${size}mm" viewBox="0 0 200 200">
    <circle cx="100" cy="100" r="92" fill="none" stroke="#d6af5b" stroke-width="1"/>
    <circle cx="100" cy="100" r="76" fill="none" stroke="#d6af5b" stroke-width=".7"/>
    <circle cx="100" cy="100" r="30" fill="none" stroke="#d6af5b" stroke-width=".7"/>${parts.join('')}</svg>`;
}

module.exports = { SIGNS, BODIES, EL, g, wheel, blankChart, byName };
