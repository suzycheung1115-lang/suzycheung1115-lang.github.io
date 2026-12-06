// Resize originals from photos-src/ into public/img/ for the web, then list
// any photo the site uses that still has no file.
//
//   photos-src/sage-and-sky/hero.HEIC  ->  public/img/sage-and-sky/hero.jpg
//
// Originals can be .jpg, .jpeg, .png, .bmp, .tif or .tiff (export HEIC from
// Photos as JPEG first). Only size and compression change: no colour or crop
// edits are made here. Uses jimp, which is pure JavaScript, because Windows
// Application Control on this PC blocks native image libraries such as sharp.
import fs from 'node:fs';
import path from 'node:path';
import { Jimp } from 'jimp';

const root = path.resolve(import.meta.dirname, '..');
const srcDir = path.join(root, 'photos-src');
const outDir = path.join(root, 'public', 'img');
const LONG_EDGE = 2000;
const QUALITY = 82;
const exts = new Set(['.jpg', '.jpeg', '.png', '.bmp', '.tif', '.tiff']);

function* walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (exts.has(path.extname(entry.name).toLowerCase())) yield full;
  }
}

let made = 0;
for (const file of walk(srcDir)) {
  const rel = path.relative(srcDir, file).replace(/\.[^.]+$/, '.jpg');
  const out = path.join(outDir, rel);
  if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(file).mtimeMs) continue;
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const image = await Jimp.read(file); // applies camera (EXIF) orientation
  if (Math.max(image.width, image.height) > LONG_EDGE) image.scaleToFit({ w: LONG_EDGE, h: LONG_EDGE });
  await image.write(out, { quality: QUALITY });
  made++;
  console.log(`✓ ${rel}  ${image.width}×${image.height}  ${Math.round(fs.statSync(out).size / 1024)} KB`);
}
console.log(made ? `\nResized ${made} photo(s).` : 'No new originals in photos-src/.');

// Report photos still missing, read from content/photos.ts.
const registry = fs.readFileSync(path.join(root, 'content', 'photos.ts'), 'utf8');
const wanted = [...registry.matchAll(/'(\/img\/[^']+)'/g)].map((m) => m[1]);
const missing = wanted.filter((src) => !fs.existsSync(path.join(root, 'public', src)));
if (missing.length) {
  console.log(`\nStill missing ${missing.length} of ${wanted.length} (shown as placeholders):`);
  for (const m of missing) console.log(`  photos-src${m.replace(/^\/img/, '').replace(/\.jpg$/, '.*')}`);
} else {
  console.log(`\nAll ${wanted.length} photos are in place.`);
}
