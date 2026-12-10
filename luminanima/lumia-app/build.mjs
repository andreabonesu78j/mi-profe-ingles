// Builds www/ for the app: the same Lumia Tarot screens as the website, with the cards and pictures inside the app.
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const PLUGIN = path.resolve('../luna-plugin');
const ASSETS = path.join(PLUGIN, 'luminanima-luna/assets');
const WWW = path.resolve('www');
const SITE = 'https://luminanima.com/';
const VERSION = JSON.parse(fs.readFileSync('package.json', 'utf8')).version;

fs.rmSync(WWW, { recursive: true, force: true });
fs.mkdirSync(path.join(WWW, 'assets'), { recursive: true });
for (const d of ['cards', 'thumbs', 'fonts', 'icons']) fs.cpSync(path.join(ASSETS, d), path.join(WWW, 'assets', d), { recursive: true });
fs.copyFileSync(path.join(ASSETS, 'app.css'), path.join(WWW, 'assets/app.css'));

// the 78 cards (names and meanings) ship inside the app, pictures point to the local copies
const cards = JSON.parse(fs.readFileSync('data/cards-live.json', 'utf8')).map((c) => ({
  ...c,
  img: '/assets/cards/' + path.basename(c.img),
  thumb: '/assets/thumbs/' + path.basename(c.thumb),
}));
if (cards.length !== 78) throw new Error('expected 78 cards');
const config = {
  base: '/', rest: SITE + 'wp-json/luna/v1/', nonce: '', assets: '/assets/', user: null,
  hub: SITE + 'espiritualidad-practica/', site: SITE,
  login: SITE + 'espiritualidad/preguntar/', register: SITE + 'mi-cuenta/', logout: SITE,
  privacy: SITE + 'privacidad/', version: 'app-' + VERSION, ai_ready: true, app: true,
};
fs.writeFileSync(path.join(WWW, 'config.js'),
  'window.LUNA=' + JSON.stringify(config) + ';\n' +
  'try{localStorage.setItem("luna_cards_" + window.LUNA.version,' + JSON.stringify(JSON.stringify(cards)) + ')}catch(e){}\n');

await build({
  entryPoints: [path.join(PLUGIN, 'app/src/main.jsx')], bundle: true, minify: true, format: 'iife', target: 'es2019',
  jsxFactory: 'h', jsxFragment: 'Fragment', outfile: path.join(WWW, 'app.js'),
  nodePaths: [path.resolve('node_modules')],
});
await build({ entryPoints: ['src/native.js'], bundle: true, minify: true, format: 'iife', target: 'es2019', outfile: path.join(WWW, 'native.js') });

fs.writeFileSync(path.join(WWW, 'index.html'), `<!doctype html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0d1210"><title>Lumia Tarot</title>
<meta name="description" content="Tu carta del día y el significado de las 78 cartas del tarot.">
<link rel="stylesheet" href="/assets/app.css">
<style>.back-site{display:none}body{-webkit-tap-highlight-color:transparent;overscroll-behavior:none}</style>
</head><body class="luna-app">
<div id="luna-app"></div>
<script src="/config.js"></script><script src="/native.js"></script><script src="/app.js" defer></script>
</body></html>
`);
console.log('www ready:', fs.readdirSync(WWW).join(', '));
