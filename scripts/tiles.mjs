// Builds the colour wall on the home cover: one tile per room photo of the
// built work, coloured by the photo's main tone.
//
//   public/img/<slug>/<room>.jpg  ->  public/tiles/<slug>--<room>.jpg (small copy)
//                                  +  an entry in content/tiles.json
//
// Run after `npm run photos`: npm run tiles. Only size changes in the small
// copies (no colour edits, no crop). Drawings (plans, elevations, axos),
// material samples and the Design Studies sheets are left out.
// Uses jimp (pure JavaScript), like scripts/photos.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { Jimp } from 'jimp';

const root = path.resolve(import.meta.dirname, '..');
const imgDir = path.join(root, 'public', 'img');
const outDir = path.join(root, 'public', 'tiles');
const LONG_EDGE = 480;
const QUALITY = 78;

/** Folders whose name differs from their project's slug. */
const ALIAS = { 'charcoal-brass': 'charcoal-and-brass', materials: 'sage-and-sky' };
const SKIP = /plan|axo|elevation|section|^page-/i;

// Built work only: the projects that aren't Design Studies.
const src = fs.readFileSync(path.join(root, 'content', 'projects.ts'), 'utf8');
const built = new Map();
const blocks = src.split(/\n  \{\n    slug: /).slice(1);
for (const block of blocks) {
  const slug = block.match(/^'([^']+)'/)[1];
  const name = block.match(/name: '([^']+)'/)[1];
  if (block.match(/category: '([^']+)'/)[1] === 'Design Studies') continue;
  built.set(slug, name);
}

/** The photo's main tone: its colours grouped into broad bins, and the bin
 *  that covers a real part of the picture with the most colour wins, so a
 *  yolk-yellow arch beats a white wall and blue tile beats grey grout. White,
 *  grey and near-black count for little. */
function mainTone(bitmap) {
  const bins = new Map();
  const { data, width, height } = bitmap;
  const total = width * height;
  for (let i = 0; i < total * 4; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const key = ((r >> 5) << 6) | ((g >> 5) << 3) | (b >> 5);
    const bin = bins.get(key) ?? { n: 0, r: 0, g: 0, b: 0 };
    bin.n++; bin.r += r; bin.g += g; bin.b += b;
    bins.set(key, bin);
  }
  let best, bestScore = -1;
  for (const bin of bins.values()) {
    if (bin.n < total * 0.015) continue;
    const c = [bin.r / bin.n, bin.g / bin.n, bin.b / bin.n];
    const max = Math.max(...c), min = Math.min(...c);
    const sat = max === 0 ? 0 : (max - min) / max;
    const light = (max + min) / 510;
    const score = Math.sqrt(bin.n) * (0.04 + sat ** 2) * (light > 0.9 || light < 0.08 ? 0.3 : 1);
    if (score > bestScore) { bestScore = score; best = c; }
  }
  return '#' + best.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
}

fs.mkdirSync(outDir, { recursive: true });
const tiles = [];
for (const folder of fs.readdirSync(imgDir).sort()) {
  const slug = ALIAS[folder] ?? folder;
  if (!built.has(slug)) continue;
  const dir = path.join(imgDir, folder);
  for (const file of fs.readdirSync(dir).sort()) {
    if (!file.endsWith('.jpg') || SKIP.test(file)) continue;
    const image = await Jimp.read(path.join(dir, file));
    const small = image.clone().resize({ w: 48 });
    const color = mainTone(small.bitmap);
    const name = `${folder}--${file}`;
    const out = path.join(outDir, name);
    if (!fs.existsSync(out)) {
      const { width, height } = image.bitmap;
      if (Math.max(width, height) > LONG_EDGE) {
        image.resize(width >= height ? { w: LONG_EDGE } : { h: LONG_EDGE });
      }
      await image.write(out, { quality: QUALITY });
    }
    tiles.push({ project: slug, name: built.get(slug), src: `/tiles/${name}`, color });
  }
}
fs.writeFileSync(path.join(root, 'content', 'tiles.json'), JSON.stringify(tiles, null, 2) + '\n');
console.log(`${tiles.length} tiles from ${new Set(tiles.map((t) => t.project)).size} projects.`);
