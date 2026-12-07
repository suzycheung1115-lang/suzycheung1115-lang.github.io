import type { Project, Swatch } from '@/content/types';

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const lum = (hex: string) => {
  const [r, g, b] = rgb(hex);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const chroma = (hex: string) => Math.max(...rgb(hex)) - Math.min(...rgb(hex));
const mix = (a: string, b: string, t: number) =>
  '#' + rgb(a).map((x, i) => Math.round((x * (1 - t) + rgb(b)[i] * t) * 255).toString(16).padStart(2, '0')).join('');

const INK = '#2e2a26';

/** The project's deep and accent tones, from `page.tones` or its palette:
 *  deep is the darkest swatch, darkened toward ink when the palette is
 *  pale; accent is the most colourful swatch. Returned as CSS variables. */
export function toneVars(project: Project): Record<string, string> {
  const swatches: Swatch[] =
    project.page?.sections.find((s) => s.type === 'palette')?.swatches ?? [];
  const byLum = [...swatches].sort((a, b) => lum(a.hex) - lum(b.hex));
  const darkest = byLum[0]?.hex ?? INK;
  const deep = project.page?.tones?.deep ?? (lum(darkest) > 0.12 ? mix(darkest, INK, 0.6) : darkest);
  const accent =
    project.page?.tones?.accent ?? [...swatches].sort((a, b) => chroma(b.hex) - chroma(a.hex))[0]?.hex ?? '#7e4a2e';
  return {
    '--deep': deep,
    '--accent': accent,
    '--on-accent': lum(accent) > 0.45 ? INK : '#f5f3ef',
  };
}

/* ---- Text on a colour ----
   WCAG contrast, used wherever words sit on a palette colour (field bands,
   overlay cards, dots grounds, tags, column blocks). */

const PAPER = '#f5f3ef';
const BLACK = '#000000';
const WHITE = '#ffffff';

/** WCAG relative luminance (linearised sRGB). */
export const luminance = (hex: string) => {
  const [r, g, b] = rgb(hex).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** WCAG contrast ratio between two colours, 1 to 21. */
export const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

/**
 * The text colour for words set on `hex`: ink or paper, whichever contrasts
 * more. `size` is the text it carries: 'small' (body, captions, hex codes,
 * 11px caps) needs 4.5:1; 'large' (24px+ display type) needs 3:1. When
 * neither ink nor paper reaches that on a mid-tone, the winner is deepened
 * toward black (or lifted to white) just far enough to pass.
 */
export function onColour(hex: string, size: 'small' | 'large' = 'small') {
  const need = size === 'large' ? 3 : 4.5;
  const inkFirst = contrast(hex, INK) >= contrast(hex, PAPER);
  const sides = inkFirst ? [[INK, BLACK], [PAPER, WHITE]] : [[PAPER, WHITE], [INK, BLACK]];
  // Step both ends outward together; the first colour that passes wins
  for (let t = 0; t <= 1.0001; t += 0.05)
    for (const [from, to] of sides) {
      const fg = mix(from, to, t);
      if (contrast(hex, fg) >= need) return { fg, ratio: contrast(hex, fg), dark: from === INK };
    }
  return { fg: BLACK, ratio: contrast(hex, BLACK), dark: true };
}

/** CSS variables that make a block of `hex` a theme: its surface and the
 *  ink or paper text on it (see .theme-* in globals.css). */
export function surfaceVars(hex: string): Record<string, string> {
  const { fg, dark } = onColour(hex);
  return {
    '--surface': hex,
    '--on-surface': fg,
    '--on-surface-soft': fg,
    '--on-surface-mute': fg,
    '--rule': dark ? 'rgba(46, 42, 38, 0.24)' : 'rgba(245, 243, 239, 0.28)',
  };
}

/** Perceived brightness 0-1 (exported for ordering swatches light to dark). */
export const brightness = lum;
