import type { BoardMarks, Photo as PhotoData } from '@/content/types';
import Board from './Board';
import Photo from './Photo';
import styles from './ProjectStory.module.css';

/** Opening board of a project page: lede and description beside the facts. */
export function Overview({
  marks,
  lede,
  body,
  facts,
}: {
  marks: BoardMarks;
  lede: string;
  body: string[];
  facts: { label: string; value: string }[];
}) {
  return (
    <Board marks={marks}>
      <div className={styles.overview}>
        <dl className={styles.facts}>
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="t-label">{f.label}</dt>
              <dd className="t-note">{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.copy}>
          <p className={styles.lede}>{lede}</p>
          {body.map((b) => (
            <p key={b} className="t-body">
              {b}
            </p>
          ))}
        </div>
      </div>
    </Board>
  );
}

/** One room: a numbered label and caption beside (or under) its photos. */
export function Room({
  marks,
  label,
  caption,
  photos,
  layout,
}: {
  marks: BoardMarks;
  label: string;
  caption?: string;
  photos: PhotoData[];
  layout: 'left' | 'right' | 'wide';
}) {
  const [main, ...more] = photos;
  const text = (
    <div className={styles.text}>
      <span className="t-label">{label}</span>
      {caption && <p className="t-body">{caption}</p>}
    </div>
  );

  if (layout === 'wide') {
    return (
      <Board marks={marks}>
        <div className={styles.wide}>
          {photos.map((p) => (
            <Photo key={p.src} photo={p} className={styles.natural} />
          ))}
          {text}
        </div>
      </Board>
    );
  }

  return (
    <Board marks={marks}>
      <div className={`${styles.room} ${layout === 'right' ? styles.flip : ''}`}>
        <div className={styles.main}>
          <Photo photo={main} className={styles.natural} />
        </div>
        <div className={styles.side}>
          {more.map((p) => (
            <Photo key={p.src} photo={p} className={styles.natural} />
          ))}
          {text}
        </div>
      </div>
    </Board>
  );
}

/** A single large sentence between rooms. */
export function Story({ marks, text }: { marks?: BoardMarks; text: string }) {
  return (
    <Board marks={marks}>
      <p className={styles.story}>{text}</p>
    </Board>
  );
}
