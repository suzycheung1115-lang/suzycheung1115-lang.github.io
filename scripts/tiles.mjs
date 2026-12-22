// Small copies for the colour wall on the home cover (components/TileWall.tsx).
//
// content/tiles.json lists the tiles by hand: each has a face (a colour
// taken from the room, or one of the project's material samples as a
// texture) and a back (the room photo it turns over to). This script writes
// a small copy of every image the list names:
//
//   /img/sage-and-sky/materials/sage-green-tile.jpg -> /tiles/sage-and-sky--materials--sage-green-tile.jpg
//
// and removes copies no tile uses any more. Run after `npm run photos` and
// after editing the list: npm run tiles. Only size changes (no colour edits,
// no crop). Uses jimp (pure JavaScript), like scripts/photos.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { Jimp } from 'jimp';

const root = path.resolve(import.meta.dirname, '..');
const outDir = path.join(root, 'public', 'tiles');
const LONG_EDGE = 480;
const QUALITY = 80;

/** Where the small copy of /img/... lives; TileWall uses the same rule. */
const tileSrc = (src) => '/tiles/' + src.replace(/^\/img\//, '').replace(/\.jpg$/, '').split('/').join('--') + '.jpg';

const tiles = JSON.parse(fs.readFileSync(path.join(root, 'content', 'tiles.json'), 'utf8'));
const wanted = new Set();
for (const t of tiles) {
  for (const src of [t.back, t.face]) {
    if (!src.startsWith('/img/')) continue; // a colour
    const out = tileSrc(src);
    wanted.add(path.basename(out));
    const dest = path.join(root, 'public', out);
    if (fs.existsSync(dest)) continue;
    const from = path.join(root, 'public', src);
    if (!fs.existsSync(from)) { console.error(`missing: ${src}`); process.exitCode = 1; continue; }
    const image = await Jimp.read(from);
    const { width, height } = image.bitmap;
    if (Math.max(width, height) > LONG_EDGE) image.resize(width >= height ? { w: LONG_EDGE } : { h: LONG_EDGE });
    fs.mkdirSync(outDir, { recursive: true });
    await image.write(dest, { quality: QUALITY });
  }
}
// Room photos for the works index: hovering a project there steps through
// small copies of its rooms (components/WorksIndex.tsx reads the same folders).
const SKIP = /(plan|axo|elevation|section|page-)/;
for (const dir of fs.readdirSync(path.join(root, 'public', 'img'))) {
  const full = path.join(root, 'public', 'img', dir);
  if (!fs.statSync(full).isDirectory()) continue;
  for (const f of fs.readdirSync(full)) {
    if (!f.endsWith('.jpg') || SKIP.test(f)) continue;
    const src = `/img/${dir}/${f}`;
    const out = tileSrc(src);
    wanted.add(path.basename(out));
    const dest = path.join(root, 'public', out);
    if (fs.existsSync(dest)) continue;
    const image = await Jimp.read(path.join(full, f));
    const { width, height } = image.bitmap;
    if (Math.max(width, height) > LONG_EDGE) image.resize(width >= height ? { w: LONG_EDGE } : { h: LONG_EDGE });
    fs.mkdirSync(outDir, { recursive: true });
    await image.write(dest, { quality: QUALITY });
  }
}

let removed = 0;
for (const f of fs.existsSync(outDir) ? fs.readdirSync(outDir) : []) {
  if (!wanted.has(f)) { fs.unlinkSync(path.join(outDir, f)); removed++; }
}
console.log(`${tiles.length} tiles, ${wanted.size} small copies${removed ? `, ${removed} unused removed` : ''}.`);
