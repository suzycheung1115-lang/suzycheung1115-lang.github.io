// Checks that every photo under public/img/ is shown on its own project's
// page in the built site. Run after `npm run build`: npm run check:photos
//
// public/img/<folder>/... belongs to /works/<slug>/, where the slug is the
// folder name, except for the aliases below. Fast, offline, no dependencies.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const imgDir = path.join(root, 'public', 'img');
const outDir = path.join(root, 'out', 'works');

/** Folders whose name differs from their project's slug. */
const ALIAS = {
  'charcoal-brass': 'charcoal-and-brass',
  materials: 'sage-and-sky',
};
const IMAGE = /\.(jpe?g|png|webp|avif|gif)$/i;

if (!fs.existsSync(outDir)) {
  console.error('check-photos: out/works/ not found. Run `npm run build` first.');
  process.exit(1);
}

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : IMAGE.test(e.name) ? [p] : [];
  });

/** Every /img/... path a built page refers to. */
const pageCache = new Map();
function refsOf(slug) {
  if (pageCache.has(slug)) return pageCache.get(slug);
  const file = path.join(outDir, slug, 'index.html');
  let refs = null;
  if (fs.existsSync(file)) {
    const html = fs.readFileSync(file, 'utf8').replace(/&amp;/g, '&');
    refs = new Set();
    for (const m of html.matchAll(/\/img\/[^"'\s,)\\]+/g)) {
      let ref = m[0];
      try { ref = decodeURI(ref); } catch {}
      refs.add(ref);
    }
  }
  pageCache.set(slug, refs);
  return refs;
}

/** Renders taken from a portfolio sheet (public/img/<slug>/renders/) may be
 *  shown on the home page instead: their project page shows the whole sheet. */
function onHome(rel) {
  if (!rel.includes('/renders/')) return false;
  const home = path.join(root, 'out', 'index.html');
  return fs.existsSync(home) && fs.readFileSync(home, 'utf8').replace(/&amp;/g, '&').includes(rel);
}

const missing = [];
const noPage = new Set();
let total = 0;
for (const file of walk(imgDir)) {
  const rel = '/img/' + path.relative(imgDir, file).split(path.sep).join('/');
  const folder = rel.split('/')[2];
  const slug = ALIAS[folder] ?? folder;
  total++;
  const refs = refsOf(slug);
  if (!refs) noPage.add(slug), missing.push({ rel, slug });
  else if (!refs.has(rel) && !onHome(rel)) missing.push({ rel, slug });
}

if (missing.length) {
  console.error(`check-photos: ${missing.length} of ${total} photos are not on their project's page:`);
  for (const { rel, slug } of missing) console.error(`  ${rel}  (expected on /works/${slug}/${noPage.has(slug) ? ', which was not built' : ''})`);
  process.exit(1);
}
console.log(`check-photos: all ${total} photos under public/img/ appear on their own project's page (${pageCache.size} pages).`);
