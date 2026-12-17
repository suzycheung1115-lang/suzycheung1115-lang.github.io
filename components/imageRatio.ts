import fs from 'node:fs';
import path from 'node:path';

/** Width ÷ height of a JPEG or PNG under public/, read at build time
 *  (the site is a static export). Returns 1 if the file can't be read. */
export function imageRatio(src: string): number {
  try {
    const buf = fs.readFileSync(path.join(process.cwd(), 'public', src));
    if (buf[0] === 0x89 && buf[1] === 0x50) return buf.readUInt32BE(16) / buf.readUInt32BE(20);
    let i = 2;
    while (i < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const marker = buf[i + 1];
      const len = buf.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return buf.readUInt16BE(i + 7) / buf.readUInt16BE(i + 5);
      }
      i += 2 + len;
    }
  } catch {}
  return 1;
}

/** Flex values for columns of stacked photos so every column ends at the
 *  same height, each photo whole and full column width. A column of photos
 *  r1, r2… stacks to width÷height 1/(1/r1+1/r2…); the flex-basis pays back
 *  the gaps of columns with fewer photos. `gap` is the vertical gap in px. */
export function stackFlex(columns: string[][], gap: number): string[] {
  const most = Math.max(...columns.map((c) => c.length));
  return columns.map((srcs) => {
    const r = 1 / srcs.reduce((sum, src) => sum + 1 / imageRatio(src), 0);
    return `${r.toFixed(4)} 0 ${((most - srcs.length) * gap * r).toFixed(1)}px`;
  });
}
