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
