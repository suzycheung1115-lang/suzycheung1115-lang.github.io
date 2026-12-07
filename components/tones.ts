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
