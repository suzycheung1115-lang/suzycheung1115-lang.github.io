import fs from 'node:fs';
import path from 'node:path';
import type { CSSProperties } from 'react';
import type { Photo as PhotoData } from '@/content/types';
import styles from './Photo.module.css';

type Props = {
  photo: PhotoData;
  className?: string;
  style?: CSSProperties;
  /** Load straight away (use for the first screen only). */
  eager?: boolean;
  /** Override the photo's alt text, or '' for decoration. */
  alt?: string;
};

// Checked at build time: the site is a static export, so a missing file is
// known before anything ships. Missing photos render as a labelled tile.
const exists = (src: string) => fs.existsSync(path.join(process.cwd(), 'public', src));

/** Width and height read from the JPEG's frame header at build time, so the
 *  browser knows each photo's shape before it loads. Without them a lazy
 *  image is 0 px tall until it arrives, and Safari may never start loading it. */
export function jpegSize(src: string): { width: number; height: number } | undefined {
  try {
    const b = fs.readFileSync(path.join(process.cwd(), 'public', src));
    let i = 2;
    while (i < b.length) {
      if (b[i] !== 0xff) return undefined;
      const marker = b[i + 1];
      const len = b.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
      }
      i += 2 + len;
    }
  } catch {}
  return undefined;
}

export default function Photo({ photo, className, style, eager, alt }: Props) {
  const label = alt ?? photo.alt;
  const cls = [styles.photo, className].filter(Boolean).join(' ');

  if (!exists(photo.src)) {
    return (
      <div className={`${cls} ${styles.missing}`} style={style} role="img" aria-label={label}>
        <span className={styles.missingText}>{photo.alt}</span>
      </div>
    );
  }

  return (
    <img
      className={cls}
      style={{
        objectPosition: photo.position,
        ...(photo.fit === 'contain' ? { objectFit: 'contain', backgroundColor: photo.ground } : {}),
        ...style,
      }}
      src={photo.src}
      {...jpegSize(photo.src)}
      alt={label}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
