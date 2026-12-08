import type { CSSProperties } from 'react';
import type { Photo as PhotoData } from '@/content/types';
import Board from './Board';
import Photo from './Photo';
import styles from './Cover.module.css';

type Props = {
  name: string;
  photo: PhotoData;
  variant: 'over' | 'behind' | 'split' | 'tall';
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
  if (variant === 'split' || variant === 'tall') {
    // The whole photo, uncropped, beside a narrow column with the name set
    // vertically (reading upward). 'split' is for landscape photos, with the
    // details along the foot; 'tall' is for portrait photos, held to the
    // window's height, with the details in a column on the right.
    const words = name.split(' ');
    return (
      <Board variant="flush" reveal={false}>
        <div className={`${styles.split} ${variant === 'tall' ? styles.tall : ''}`}>
          <div className={styles.splitText}>
            <div className={styles.splitName} style={{ '--n': name.length } as CSSProperties}>
              <h1 className={styles.vertical}>
                {words.map((w, i) => (
                  <span key={i}>{w}</span>
                ))}
              </h1>
            </div>
          </div>
          <Photo photo={{ ...photo, position: undefined }} eager className={styles.splitPhoto} />
          <div className={styles.splitFoot}>
            <span className="t-label">{category}</span>
            <span className={styles.year}>{year}</span>
            <span className="t-label">{meta}</span>
            {tagline && <p className={styles.tag}>{tagline}</p>}
          </div>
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
    <Board variant="flush" reveal={false}>
      <div className={`theme-photo ${styles.over}`}>
        <Photo photo={photo} eager />
        <div className={styles.shade} aria-hidden="true" />
        <span className={`t-label ${styles.overTop}`}>{category} · {year}</span>
        <div className={styles.overFoot}>
          <h1 className={styles.overName} style={fit(name, 1100, 168, 0.48)}>
            {name}
          </h1>
          <span className="t-label">{meta}</span>
        </div>
      </div>
    </Board>
  );
}
