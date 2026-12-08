import type { CSSProperties } from 'react';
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
  tone,
}: {
  marks: BoardMarks;
  tone?: ThemeName;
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
      <Board marks={marks} tone={tone}>
        <div className={styles.overlay}>
          <Photo photo={main} className={styles.natural} />
          <div className={styles.card}>{text}</div>
        </div>
      </Board>
    );
  }

  if (layout === 'wide') {
    return (
      <Board marks={marks} tone={tone}>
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
    <Board marks={marks} tone={tone}>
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

/** Several rooms on one board, side by side: each a column with its photos
 *  at their own proportions (never cropped), a numeral and a caption. The
 *  middle column is wider and set lower, so the row doesn't read as a grid. */
export function RoomGroup({
  marks,
  rooms,
  tone,
}: {
  marks: BoardMarks;
  rooms: { label: string; caption?: string; photos: PhotoData[] }[];
  tone?: ThemeName;
}) {
  return (
    <Board marks={marks} tone={tone}>
      <div className={`${styles.group} ${rooms.length === 2 ? styles.groupPair : ''}`}>
        {rooms.map((r) => {
          const [main, ...more] = r.photos;
          const numbered = r.label.match(/^(\d+) — (.+)$/);
          return (
            <div key={r.label} className={styles.groupRoom}>
              <div className={styles.groupPics}>
                <Photo photo={main} className={styles.natural} />
                {more.map((p) => (
                  <Photo key={p.src} photo={p} className={`${styles.natural} ${styles.groupSmall}`} />
                ))}
              </div>
              <div className={styles.text}>
                {numbered ? (
                  <>
                    <span className={styles.numeral}>{numbered[1]}</span>
                    <span className={styles.roomName}>{numbered[2]}</span>
                  </>
                ) : (
                  <span className="t-label">{r.label}</span>
                )}
                {r.caption && <p className="t-body">{r.caption}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </Board>
  );
}

/* Scatter layouts on a 12-column grid, one per number of photos, as
   [column, column span, row, row span]. The heading and the text have
   their own cells, so a photo can never cover them, and the last row of
   photos closes the board, so there is no empty band at the foot. Rows
   grow if the text needs more room. */
type Cell = [number, number, number, number];
const SCATTER: Record<number, { head: Cell; text: Cell; photos: Cell[] }> = {
  1: { head: [1, 5, 1, 2], text: [1, 4, 3, 3], photos: [[6, 7, 1, 6]] },
  2: { head: [1, 5, 1, 2], text: [1, 4, 3, 3], photos: [[6, 7, 1, 5], [2, 4, 6, 4]] },
  3: { head: [1, 5, 1, 2], text: [1, 4, 3, 3], photos: [[6, 7, 1, 5], [2, 4, 6, 5], [7, 6, 7, 4]] },
  4: { head: [1, 5, 1, 2], text: [1, 4, 3, 3], photos: [[7, 6, 1, 4], [1, 4, 6, 4], [5, 5, 5, 5], [10, 3, 6, 4]] },
  5: { head: [1, 5, 1, 2], text: [1, 4, 3, 3], photos: [[7, 3, 1, 3], [10, 3, 1, 5], [5, 4, 4, 4], [1, 4, 7, 4], [6, 7, 8, 3]] },
};
const MAX = 5;
const place = ([c, cs, r, rs]: Cell) => ({ '--c': c, '--cs': cs, '--r': r, '--rs': rs }) as CSSProperties;

/** Several rooms at different sizes on a clear grid, with a heading and a note. */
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
  const shown = items.slice(0, MAX);
  const layout = SCATTER[Math.max(1, shown.length)];
  return (
    <Board marks={marks}>
      <div className={styles.scatter}>
        <div className={styles.scatterHead} style={place(layout.head)}>
          <h2 className={styles.scatterTitle}>{heading}</h2>
          {sub && <span className="t-label">{sub}</span>}
        </div>
        <div className={styles.scatterText} style={place(layout.text)}>
          {text.map((t) => (
            <p key={t} className="t-body">
              {t}
            </p>
          ))}
        </div>
        {shown.map((it, i) => (
          <figure key={it.photo.src} className={styles.scatterItem} style={place(layout.photos[i])}>
            <div className={styles.scatterPic}>
              <Photo photo={it.photo} />
            </div>
            <figcaption className="t-label">{it.label}</figcaption>
          </figure>
        ))}
      </div>
    </Board>
  );
}
