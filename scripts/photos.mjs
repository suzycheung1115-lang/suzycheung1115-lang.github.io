// Resize originals from photos-src/ into public/img/ for the web, then list
// any photo the site uses that still has no file.
//
//   photos-src/sage-and-sky/hero.HEIC  ->  public/img/sage-and-sky/hero.jpg
//
// Originals can be .jpg, .jpeg, .png, .bmp, .tif or .tiff (export HEIC from
// Photos as JPEG first). Only size and compression change: no colour edits
// are made here, and photos are never cropped.
//
// Material samples (Suzy's own sample images) go in photos-src/<slug>/materials/
// and come out at a 1600 px long edge and higher quality:
//
//   photos-src/soft-light/materials/sculptural-brass-pendant.png
//     -> public/img/soft-light/materials/sculptural-brass-pendant.jpg  (whole frame: product shots)
//   photos-src/soft-light/materials/trim/light-oak-flooring.png
//     -> public/img/soft-light/materials/light-oak-flooring.jpg  (trimmed to the sample's face)
//
// Flat samples photographed as a board on a white background go in a `trim/`
// folder: the white surround, the board's edge and its shadow are cut away so
// the texture fills the frame (no white border on the page). Nothing else in
// the picture changes. Uses jimp, which is pure JavaScript, because Windows
// Application Control on this PC blocks native image libraries such as sharp.
import fs from 'node:fs';
import path from 'node:path';
import { Jimp } from 'jimp';

const root = path.resolve(import.meta.dirname, '..');
const srcDir = path.join(root, 'photos-src');
const outDir = path.join(root, 'public', 'img');
const LONG_EDGE = 2000;
const QUALITY = 82;
const SAMPLE_LONG_EDGE = 1600;
const SAMPLE_QUALITY = 90;

/** Fixed crops ([x, y, w, h] in the original's pixels) for samples the trim
 *  can't measure: product shots photographed on a grey card inside a white
 *  frame (crop to the inside of the card), full-bleed samples with a hairline
 *  white edge, and patterned tiles whose light grout fools the trim. Either would read as a white border on the page.
 *  Keyed by the path under photos-src/, without the extension. */
const CARD_CROPS = {
  'stone-and-water/materials/brass-rain-shower': [24, 42, 268, 274],
  'stone-and-water/materials/alabaster-pendant': [12, 42, 265, 274],
  'sage-and-sky/materials/beige-marble': [2, 3, 233, 471],
  'sunny-side/materials/rounded-square-floor-tile': [32, 24, 302, 298],
};
const exts = new Set(['.jpg', '.jpeg', '.png', '.bmp', '.tif', '.tiff']);

function* walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (exts.has(path.extname(entry.name).toLowerCase())) yield full;
  }
}

/** The colour of the background a sample was photographed on: the median of
 *  small patches at the sides and bottom corners. */
function backgroundOf({ width: w, height: h, data }) {
  const k = Math.max(4, Math.round(w * 0.02));
  const px = [];
  for (const [cx, cy] of [[0, h - k], [w - k, h - k], [0, h >> 1], [w - k, h >> 1]])
    for (let y = cy; y < cy + k; y++) for (let x = cx; x < cx + k; x++) {
      const i = (y * w + x) * 4;
      px.push([data[i], data[i + 1], data[i + 2]]);
    }
  return [0, 1, 2].map((c) => px.map((p) => p[c]).sort((a, b) => a - b)[px.length >> 1]);
}

/** The face of a flat sample board shot on a plain background, as a crop box:
 *  find the board (rows and columns mostly unlike the background), walk each
 *  edge in past the bevel and shadow, then inset a little more at the bottom
 *  and right, where the shadow falls. */
function sampleFace(bitmap) {
  const { width: w, height: h, data } = bitmap;
  const bg = backgroundOf(bitmap);
  const on = (x, y) => {
    const i = (y * w + x) * 4;
    return Math.max(Math.abs(data[i] - bg[0]), Math.abs(data[i + 1] - bg[1]), Math.abs(data[i + 2] - bg[2])) > 5;
  };
  const longestRun = (profile) => {
    let best = [0, profile.length - 1], start = -1, len = -1;
    profile.forEach((v, i) => {
      if (v > 0.6) { if (start < 0) start = i; if (i - start > len) (len = i - start), (best = [start, i]); } else start = -1;
    });
    return best;
  };
  const rows = Array.from({ length: h }, (_, y) => { let n = 0; for (let x = 0; x < w; x++) n += on(x, y); return n / w; });
  const [y0, y1] = longestRun(rows);
  const cols = Array.from({ length: w }, (_, x) => { let n = 0; for (let y = y0; y <= y1; y++) n += on(x, y); return n / (y1 - y0 + 1); });
  const [x0, x1] = longestRun(cols);

  const mean = (ax, ay, bx, by) => {
    let r = 0, g = 0, b = 0, n = 0;
    for (let y = ay; y <= by; y++) for (let x = ax; x <= bx; x++) { const i = (y * w + x) * 4; r += data[i]; g += data[i + 1]; b += data[i + 2]; n++; }
    return [r / n, g / n, b / n];
  };
  const cw = x1 - x0, ch = y1 - y0;
  const cx0 = x0 + Math.round(cw * 0.2), cx1 = x1 - Math.round(cw * 0.2), cy0 = y0 + Math.round(ch * 0.2), cy1 = y1 - Math.round(ch * 0.2);
  const face = mean(cx0, cy0, cx1, cy1);
  const dist = (c) => Math.max(...c.map((v, i) => Math.abs(v - face[i])));
  const p98 = (a) => [...a].sort((p, q) => p - q)[Math.floor(a.length * 0.98)];
  const rowD = [], colD = [];
  for (let y = cy0; y <= cy1; y++) rowD.push(dist(mean(cx0, y, cx1, y)));
  for (let x = cx0; x <= cx1; x++) colD.push(dist(mean(x, cy0, x, cy1)));
  const limit = Math.max(10, p98(rowD) * 1.6, p98(colD) * 1.6);
  let top = y0, bottom = y1, left = x0, right = x1;
  while (top < y0 + ch * 0.15 && dist(mean(cx0, top, cx1, top)) > limit) top++;
  while (bottom > y1 - ch * 0.15 && dist(mean(cx0, bottom, cx1, bottom)) > limit) bottom--;
  while (left < x0 + cw * 0.15 && dist(mean(left, cy0, left, cy1)) > limit) left++;
  while (right > x1 - cw * 0.15 && dist(mean(right, cy0, right, cy1)) > limit) right--;
  const bw = right - left + 1, bh = bottom - top + 1;
  const ix = Math.round(bw * 0.04), iy = Math.round(bh * 0.04);
  return { x: left + ix, y: top + iy, w: bw - 3 * ix, h: bh - 3 * iy };
}

const hex = (rgb) => '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();

let made = 0;
for (const file of walk(srcDir)) {
  const parts = path.relative(srcDir, file).split(path.sep);
  const sample = parts.includes('materials');
  const trim = sample && parts.at(-2) === 'trim';
  const rel = parts.filter((p, i) => !(trim && i === parts.length - 2)).join(path.sep).replace(/\.[^.]+$/, '.jpg');
  const out = path.join(outDir, rel);
  if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(file).mtimeMs) continue;
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const image = await Jimp.read(file); // applies camera (EXIF) orientation
  let note = '';
  const card = CARD_CROPS[parts.join('/').replace(/\.[^.]+$/, '')];
  if (trim) image.crop(sampleFace(image.bitmap));
  else if (card) image.crop({ x: card[0], y: card[1], w: card[2], h: card[3] });
  if (sample && !trim) note = `  background ${hex(backgroundOf(image.bitmap))}`;
  const edge = sample ? SAMPLE_LONG_EDGE : LONG_EDGE;
  if (Math.max(image.width, image.height) > edge) image.scaleToFit({ w: edge, h: edge });
  await image.write(out, { quality: sample ? SAMPLE_QUALITY : QUALITY });
  made++;
  console.log(`✓ ${rel}  ${image.width}×${image.height}  ${Math.round(fs.statSync(out).size / 1024)} KB${note}`);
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
