// Builds the ImmaniVerse site into dist/.
//   dist/                        the hub (index.html, play.html, ...)
//   dist/games/super-city/       Super City (its own `npm run build` output)
//   dist/games/immanicraft/      ImmaniCraft (plain static files)
//   dist/games/<id>/             every other game, kept in this repo's games/ folder
// Game checkouts are found via SUPER_CITY_DIR and IMMANICRAFT_DIR
// (default: ../super-city and ../ImmaniCraft next to this repository).
// Super City must already be built (its dist/ folder must exist).
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative, resolve } from 'node:path';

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
for (const f of ['index.html', 'play.html', 'style.css', 'games.js', 'img', 'games', 'vendor', 'offline.js', 'manifest.webmanifest']) {
  cpSync(resolve(root, f), resolve(out, f), { recursive: true });
}
cpSync(resolve(superCity, 'dist'), resolve(out, 'games/super-city'), { recursive: true });
// Only the files the browser game needs (not ImmaniCraft's optional Node room server).
for (const f of ['index.html', 'style.css', 'script.js', 'assets']) {
  if (existsSync(resolve(craft, f))) cpSync(resolve(craft, f), resolve(out, 'games/immanicraft', f), { recursive: true });
}
// Saving: ImmaniCraft gets a small script that keeps its world in the browser for the Save button.
cpSync(resolve(root, 'adapters/immanicraft-save.js'), resolve(out, 'games/immanicraft/immaniverse-save.js'));
const craftPage = resolve(out, 'games/immanicraft/index.html');
const craftHtml = readFileSync(craftPage, 'utf8');
if (!craftHtml.includes('<script src="script.js"></script>')) { console.error('ImmaniCraft page changed: cannot add saving.'); process.exit(1); }
writeFileSync(craftPage, craftHtml.replace('<script src="script.js"></script>', '<script src="script.js"></script>\n    <script src="immaniverse-save.js"></script>'));

// Super City's own offline worker would compete with ImmaniVerse's, which already covers it.
rmSync(resolve(out, 'games/super-city/sw.js'), { force: true });

// Offline worker: list every file in dist/ and stamp a version from their contents.
const files = [];
const hash = createHash('sha256');
(function walk(dir) {
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else { const rel = relative(out, p).split('\\').join('/'); files.push(rel); hash.update(rel).update(readFileSync(p)); }
  }
})(out);
const sw = readFileSync(resolve(root, 'sw.js'), 'utf8')
  .replace('__VERSION__', hash.digest('hex').slice(0, 12))
  .replace('__FILES__', JSON.stringify(['./', ...files]));
writeFileSync(resolve(out, 'sw.js'), sw);
console.log(`ImmaniVerse built into dist/ (${files.length} files saved for offline play)`);
