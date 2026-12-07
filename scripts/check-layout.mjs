// Guards two of Suzy's layout rules (December 2026) in the stylesheets:
//
// 1. Nothing tilted. No rotate()/rotateZ()/skew transforms (or the `rotate`
//    property), except rotate(180deg), which turns vertical writing-mode
//    text to read bottom to top.
// 2. No white or paper borders on photos. No border/outline (or a box-shadow
//    ring with no blur) in white, #fff or var(--paper) on a rule whose
//    selector looks like an image or a photo wrapper.
//
// Offline and fast: reads components/**/*.css and app/**/*.css, plus the
// .ts/.tsx sources for inline rotate()/skew().
// Run with `npm run check:layout`; exits 1 and lists every hit.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = process.env.CHECK_LAYOUT_ROOT ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : e.name.endsWith('.css') ? [p] : [];
  });
}

// Selectors that style a photo, the box a photo fills, or a colour chip.
const PHOTO = /\bimg\b|photo|pic\b|print|inset|thumb|frame|framed|mat\b|tile|piece|hero|cover|feature|scatterItem|figure|chip|swatch|dot\b/i;

// White cards that are not borders, kept by design. Each entry is a
// "file:selector" pair and the reason.
const ALLOW = new Map([
  // Palette `tags`: paint-chip hang tags are white cards by design (Suzy
  // keeps them); the card itself is paper, it does not frame a photo.
  ['components/Palettes.module.css:.tag', 'paint-chip hang tag card'],
]);

const WHITE = /#fff\b|#ffffff\b|\bwhite\b|var\(--paper\)|rgba?\(\s*255\s*,\s*255\s*,\s*255/i;

const problems = [];
for (const file of [...walk(path.join(root, 'components')), ...walk(path.join(root, 'app'))]) {
  const rel = path.relative(root, file).split(path.sep).join('/');
  const css = fs.readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '));
  const lineOf = (i) => css.slice(0, i).split('\n').length;

  // Rules: "selector { declarations }" (one level; @media blocks are walked
  // into because their inner rules match the same pattern).
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = m[1].trim().replace(/\s+/g, ' ');
    const body = m[2];
    const at = m.index + m[1].length;

    for (const d of body.matchAll(/(^|;)\s*(transform|rotate)\s*:\s*([^;]+)/g)) {
      const [prop, value] = [d[2], d[3].trim()];
      const turns = [...value.matchAll(/\b(rotate|rotateZ|skew|skewX|skewY)\s*\(([^)]*)\)/gi)];
      const bad = turns.filter((t) => !(t[1].toLowerCase() === 'rotate' && /^\s*180deg\s*$/i.test(t[2])));
      if (prop === 'rotate' && !/^(none|0|0deg)$/i.test(value)) bad.push([value]);
      if (bad.length) problems.push(`${rel}:${lineOf(at + d.index)}  ${selector} { ${prop}: ${value} }  tilts the element`);
    }

    if (!PHOTO.test(selector)) continue;
    const allowed = selector.split(',').every((s) => ALLOW.has(`${rel}:${s.trim()}`));
    if (allowed) continue;
    for (const d of body.matchAll(/(^|;)\s*(border(?:-[a-z]+)*|outline(?:-[a-z]+)*|box-shadow)\s*:\s*([^;]+)/g)) {
      const [prop, value] = [d[2], d[3].trim()];
      if (!WHITE.test(value)) continue;
      // A box-shadow only counts when it is a hard ring (no blur), i.e. a border.
      if (prop === 'box-shadow' && !value.split(/,(?![^(]*\))/).some((part) => WHITE.test(part) && /^\s*(inset\s+)?0(px)?\s+0(px)?\s+0(px)?\s+[\d.]+px/.test(part))) continue;
      problems.push(`${rel}:${lineOf(at + d.index)}  ${selector} { ${prop}: ${value} }  white/paper border on a photo`);
    }
  }
}

// Inline styles in components and content: the same tilt rule.
const walkSrc = (dir) =>
  !fs.existsSync(dir) ? [] : fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walkSrc(p) : /\.(tsx?|mjs)$/.test(e.name) ? [p] : [];
  });
for (const file of ['components', 'content', 'app'].flatMap((d) => walkSrc(path.join(root, d)))) {
  const rel = path.relative(root, file).split(path.sep).join('/');
  fs.readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    for (const t of line.matchAll(/\b(rotate|rotateZ|skew|skewX|skewY)\(([^)]*)\)/g))
      if (!(t[1] === 'rotate' && /^\s*180deg\s*$/.test(t[2]))) problems.push(`${rel}:${i + 1}  ${t[0]}  tilts the element`);
  });
}

if (problems.length) {
  console.error(`check-layout: ${problems.length} problem(s). Nothing tilted, no white borders on photos (see docs/themes.md, Rules):`);
  for (const p of problems) console.error('  ' + p);
  process.exit(1);
}
console.log('check-layout: no tilted elements and no white or paper borders on photos.');
