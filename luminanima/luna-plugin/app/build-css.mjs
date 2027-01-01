// app.css = design tokens + app styles (one request, no build tool needed for CSS).
import { readFileSync, writeFileSync } from 'node:fs';
const tokens = readFileSync('../../replica/design/tokens.css', 'utf8');
const app = readFileSync('src/app.css', 'utf8');
const min = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/\s*([{};,>])\s*/g, '$1');
writeFileSync('../luminanima-luna/assets/app.css', min(tokens) + '\n' + min(app) + '\n');
