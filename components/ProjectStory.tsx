import type { BoardMarks, Photo as PhotoData, ThemeName } from '@/content/types';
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
  layout: 'left' | 'right' | 'wide' | 'overlay';
}) {
  const [main, ...more] = photos;
  // "01 — Kitchen" prints as a large numeral over the room's name.
  const numbered = label.match(/^(\d+) — (.+)$/);
  const text = (
    <div className={styles.text}>
      {numbered ? (
        <>
          <span className={styles.numeral}>{numbered[1]}</span>
          <span className={styles.roomName}>{numbered[2]}</span>
        </>
      ) : (
        <span className="t-label">{label}</span>
      )}
      {caption && <p className="t-body">{caption}</p>}
    </div>
  );

  if (layout === 'overlay') {
    return (
      <Board marks={marks}>
        <div className={styles.overlay}>
          <Photo photo={main} className={styles.natural} />
          <div className={styles.card}>{text}</div>
        </div>
      </Board>
    );
  }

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

/** A single large sentence between rooms, on paper or another theme
 *  (usually the project's deep or accent tone); off paper it reads
 *  left-aligned and larger. */
export function Story({ marks, text, tone = 'paper' }: { marks?: BoardMarks; text: string; tone?: ThemeName }) {
  return (
    <Board marks={marks} tone={tone}>
      <p className={tone === 'paper' ? styles.story : styles.storyTone}>{text}</p>
    </Board>
  );
}

/* Scatter slots, in % of the board area: [left, top, width, height]. */
const SCATTER: [number, number, number, number][] = [
  [0, 22, 27, 33],
  [33, 0, 22, 30],
  [76, 12, 24, 34],
  [12, 62, 23, 37],
  [50, 56, 40, 44],
];

/** Several rooms scattered at different sizes, with a heading and a note. */
export function Scatter({
  marks,
  heading,
  sub,
  text,
  items,
}: {
  marks: BoardMarks;
  heading: string;
  sub?: string;
  text: string[];
  items: { label: string; photo: PhotoData }[];
}) {
  return (
    <Board marks={marks}>
      <div className={styles.scatter}>
        <div className={styles.scatterHead}>
          <h2 className={styles.scatterTitle}>{heading}</h2>
          {sub && <span className="t-label">{sub}</span>}
        </div>
        <div className={styles.scatterText}>
          {text.map((t) => (
            <p key={t} className="t-body">
              {t}
            </p>
          ))}
        </div>
        {items.slice(0, SCATTER.length).map((it, i) => {
          const [x, y, w, h] = SCATTER[i];
          return (
            <figure key={it.photo.src} className={styles.scatterItem} style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}>
              <Photo photo={it.photo} />
              <figcaption className="t-label">{it.label}</figcaption>
            </figure>
          );
        })}
      </div>
    </Board>
  );
}
