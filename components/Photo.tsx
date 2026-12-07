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
      alt={label}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
