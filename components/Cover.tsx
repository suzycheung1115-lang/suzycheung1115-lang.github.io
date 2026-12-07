import type { CSSProperties } from 'react';
import type { Photo as PhotoData } from '@/content/types';
import Board from './Board';
import Photo from './Photo';
import styles from './Cover.module.css';

type Props = {
  name: string;
  photo: PhotoData;
  variant: 'over' | 'behind' | 'split';
  meta: string;
  year: string;
  category: string;
  tagline?: string;
};

/** Font size that lets `text` fill about `width` px of the 1280 board on
 *  one line, capped at `max`, and shrinking with the window below that. */
const fit = (text: string, width: number, max: number, perChar = 0.56): CSSProperties => {
  const px = Math.min(max, width / (text.length * perChar));
  return { fontSize: `min(${px.toFixed(0)}px, ${(px / 13.6).toFixed(2)}vw)` };
};

/** The opening of a project page: its name set large against the hero photo. */
export default function Cover({ name, photo, variant, meta, year, category, tagline }: Props) {
  if (variant === 'split') {
    const words = name.split(' ');
    const longest = words.reduce((a, w) => (w.length > a.length ? w : a), '');
    return (
      <Board variant="flush" reveal={false}>
        <div className={styles.split}>
          <div className={styles.splitText}>
            <span className="t-label">{category}</span>
            <h1 className={styles.stack} style={fit(longest, 440, 132, 0.5)}>
              {words.map((w) => (
                <span key={w}>{w}</span>
              ))}
            </h1>
            <div className={styles.splitFoot}>
              <span className={styles.year}>{year}</span>
              <span className="t-label">{meta}</span>
              {tagline && <p className={styles.tag}>{tagline}</p>}
            </div>
          </div>
          <Photo photo={photo} eager className={styles.splitPhoto} />
        </div>
      </Board>
    );
  }

  if (variant === 'behind') {
    return (
      <Board variant="flush" reveal={false}>
        <div className={styles.behind}>
          <div className={styles.behindTop}>
            <span className="t-label">{category}</span>
            <span className="t-label">{meta}</span>
          </div>
          <h1 className={styles.behindName} style={fit(name.toUpperCase(), 1180, 230, 0.62)}>
            {name.toUpperCase()}
          </h1>
          <div className={styles.behindPhoto}>
            <Photo photo={photo} eager />
          </div>
          {tagline && <p className={styles.tag}>{tagline}</p>}
        </div>
      </Board>
    );
  }

  return (
    <Board variant="frame" reveal={false}>
      <div className={styles.over}>
        <Photo photo={photo} eager />
        <div className={styles.shade} aria-hidden="true" />
        <span className={`t-label text-light ${styles.overTop}`}>{category} · {year}</span>
        <div className={styles.overFoot}>
          <h1 className={styles.overName} style={fit(name, 1100, 168, 0.48)}>
            {name}
          </h1>
          <span className="t-label text-light">{meta}</span>
        </div>
      </div>
    </Board>
  );
}
