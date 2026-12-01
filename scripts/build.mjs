// Builds the ImmaniVerse site into dist/.
//   dist/                        the hub (index.html, play.html, ...)
//   dist/games/super-city/       Super City (its own `npm run build` output)
//   dist/games/immanicraft/      ImmaniCraft (plain static files)
//   dist/games/<id>/             every other game, kept in this repo's games/ folder
// Game checkouts are found via SUPER_CITY_DIR and IMMANICRAFT_DIR
// (default: ../super-city and ../ImmaniCraft next to this repository).
// Super City must already be built (its dist/ folder must exist).
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const out = resolve(root, 'dist');
const superCity = resolve(root, process.env.SUPER_CITY_DIR || '../super-city');
const craft = resolve(root, process.env.IMMANICRAFT_DIR || '../ImmaniCraft');

function need(path, hint) {
  if (!existsSync(path)) { console.error(`Missing ${path}. ${hint}`); process.exit(1); }
}
need(resolve(superCity, 'dist/index.html'), 'Run `npm ci && npm run build` in Super City, or set SUPER_CITY_DIR.');
need(resolve(craft, 'index.html'), 'Clone ImmaniCraft, or set IMMANICRAFT_DIR.');

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const f of ['index.html', 'play.html', 'style.css', 'games.js', 'img', 'games', 'vendor']) {
  cpSync(resolve(root, f), resolve(out, f), { recursive: true });
}
cpSync(resolve(superCity, 'dist'), resolve(out, 'games/super-city'), { recursive: true });
// Only the files the browser game needs (not ImmaniCraft's optional Node room server).
for (const f of ['index.html', 'style.css', 'script.js', 'assets']) {
  if (existsSync(resolve(craft, f))) cpSync(resolve(craft, f), resolve(out, 'games/immanicraft', f), { recursive: true });
}
console.log('ImmaniVerse built into dist/');
