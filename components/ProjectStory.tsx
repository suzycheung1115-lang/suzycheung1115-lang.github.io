import type { CSSProperties } from 'react';
import type { BoardMarks, Photo as PhotoData, ThemeName } from '@/content/types';
import Board from './Board';
import Photo from './Photo';
import { imageRatio, stackFlex } from './imageRatio';
import styles from './ProjectStory.module.css';

/** Opening board of a project page: lede and description beside the facts. */
export function Overview({
  marks,
  lede,
  body,
  facts,
  plan,
}: {
  marks: BoardMarks;
  lede: string;
  body: string[];
  facts: { label: string; value: string }[];
  /** The floor plan, set whole beside the facts and text. */
  plan?: PhotoData;
}) {
  if (plan) {
    return (
      <Board marks={marks}>
        <div className={styles.overviewPlan}>
          <div className={styles.overviewText}>
            <div className={styles.copy}>
              <p className={styles.lede}>{lede}</p>
              {body.map((b) => (
                <p key={b} className="t-body">{b}</p>
              ))}
            </div>
            <dl className={styles.facts}>
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="t-label">{f.label}</dt>
                  <dd className="t-note">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className={styles.plan}>
            <Photo photo={plan} className={styles.natural} />
            <figcaption className="t-label">Floor plan</figcaption>
          </figure>
        </div>
      </Board>
    );
  }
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
  axo,
  intro,
}: {
  marks: BoardMarks;
  tone?: ThemeName;
  label: string;
  caption?: string;
  photos: PhotoData[];
  layout: 'left' | 'right' | 'wide' | 'overlay';
  /** A small axonometric drawing of the space, set beside the render. */
  axo?: PhotoData;
  /** The project's opening words and facts, when this board opens the story. */
  intro?: { lede: string; body: string[]; facts: { label: string; value: string }[] };
}) {
  const [main, ...more] = photos;
  const opening = intro && (
    <div className={styles.opening}>
      <p className={styles.openingLede}>{intro.lede}</p>
      {intro.body.map((b) => (
        <p key={b} className="t-body">{b}</p>
      ))}
      <dl className={styles.facts}>
        {intro.facts.map((f) => (
          <div key={f.label}>
            <dt className="t-label">{f.label}</dt>
            <dd className="t-note">{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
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

  if (layout === 'overlay' && !intro) {
    return (
      <Board marks={marks} tone={tone}>
        <div className={styles.overlay}>
          <Photo photo={main} className={styles.natural} />
          <div className={`theme-paper ${styles.card}`}>{text}</div>
        </div>
      </Board>
    );
  }

  if (layout === 'wide') {
    const stacked = photos.length > 1 && photos.every((p) => imageRatio(p.src) > 1.8);
    return (
      <Board marks={marks} tone={tone}>
        <div className={`${styles.wide} ${stacked ? styles.wideSide : ''}`}>
          {/* Drawings whole, at one height side by side; wide ones (plan and
              elevation) stacked instead. Either way the block is kept to
              about 720px tall. */}
          {stacked ? (
            <div className={`${styles.wideRow} ${styles.wideStack}`} style={{ maxWidth: `${Math.round((880 - (photos.length - 1) * 28) / photos.reduce((t, p) => t + 1 / imageRatio(p.src), 0))}px` }}>
              {photos.map((p) => (
                <Photo key={p.src} photo={p} className={styles.natural} />
              ))}
            </div>
          ) : (
            <div className={styles.wideRow} style={{ maxWidth: `calc(${photos.reduce((t, p) => t + imageRatio(p.src), 0).toFixed(3)} * 720px + ${(photos.length - 1) * 32}px)` }}>
              {photos.map((p) => (
                <div key={p.src} className={styles.wideBox} style={{ flexGrow: imageRatio(p.src) * 100 }}>
                  <Photo photo={p} className={styles.natural} />
                </div>
              ))}
            </div>
          )}
          {opening ? (
            <div className={styles.openingRow}>
              {opening}
              {text}
            </div>
          ) : (
            text
          )}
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
          {opening}
          {more.map((p) => (
            <Photo key={p.src} photo={p} className={styles.natural} />
          ))}
          {axo && (
            <figure className={styles.axo}>
              <Photo photo={axo} className={styles.natural} />
              <figcaption className="t-label">Axonometric</figcaption>
            </figure>
          )}
          {text}
        </div>
      </div>
    </Board>
  );
}

/** Several rooms on one board, side by side: each a column with its photos
 *  at their own proportions (never cropped), a numeral and a caption. The
 *  middle column is wider and set lower, so the row doesn't read as a grid. */
const GROUP_GAP = 24;

export function RoomGroup({
  marks,
  rooms,
  tone,
}: {
  marks: BoardMarks;
  rooms: { label: string; caption?: string; photos: PhotoData[] }[];
  tone?: ThemeName;
}) {
  // Columns sized by their photos' proportions: every column of photos ends
  // at the same height, so the numerals and captions start on one line.
  const flex = stackFlex(rooms.map((r) => r.photos.map((p) => p.src)), GROUP_GAP);
  return (
    <Board marks={marks} tone={tone}>
      <div className={styles.group}>
        {rooms.map((r, i) => {
          const numbered = r.label.match(/^(\d+) — (.+)$/);
          return (
            <div key={r.label} className={styles.groupRoom} style={{ flex: flex[i] }}>
              <div className={styles.groupPics}>
                {r.photos.map((p) => (
                  <Photo key={p.src} photo={p} className={styles.natural} />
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

const MAX = 5;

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
  // First photo large beside the heading; the rest in one row below, all at
  // one height (each box grows by its photo's width÷height), never cropped.
  const [first, ...rest] = items.slice(0, MAX);
  const fig = (it: { label: string; photo: PhotoData }) => (
    <figure key={it.photo.src} className={styles.scatterItem} style={{ flexGrow: imageRatio(it.photo.src) * 100 }}>
      <Photo photo={it.photo} className={styles.natural} />
      <figcaption className="t-label">{it.label}</figcaption>
    </figure>
  );
  return (
    <Board marks={marks}>
      <div className={styles.scatter}>
        <div className={styles.scatterTop}>
          <div className={styles.scatterLead}>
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
          </div>
          {first && <div className={styles.scatterFirst}>{fig(first)}</div>}
        </div>
        {rest.length > 0 && <div className={styles.scatterRow}>{rest.map(fig)}</div>}
      </div>
    </Board>
  );
}

/** One presentation sheet from the portfolio, whole and centred on the board. */
export function Sheet({ marks, photo }: { marks?: BoardMarks; photo: PhotoData }) {
  return (
    <Board marks={marks}>
      <div className={styles.sheet}>
        <Photo photo={photo} className={styles.sheetImage} />
      </div>
    </Board>
  );
}

/** Opening board that is also the overview: name, words and facts in a
 *  column, the hero photo and the floor plan beside them at one height. */
export function OpeningOverview({
  name,
  label,
  hero,
  lede,
  body,
  facts,
  plan,
}: {
  name: string;
  label: string;
  hero: PhotoData;
  lede: string;
  body: string[];
  facts: { label: string; value: string }[];
  plan?: PhotoData;
}) {
  const figures = plan ? [hero, plan] : [hero];
  return (
    <Board marks={{ topLeft: label, signature: name }} reveal={false}>
      <div className={styles.openingBoard}>
        <div className={styles.openingColumn}>
          <h1 className={styles.openingName}>{name}</h1>
          <p className={styles.lede}>{lede}</p>
          {body.map((b) => (
            <p key={b} className="t-body">{b}</p>
          ))}
          <dl className={styles.facts}>
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="t-label">{f.label}</dt>
                <dd className="t-note">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={styles.openingFigures}>
          {figures.map((p, i) => (
            <figure key={p.src} className={styles.openingFigure} style={{ flexGrow: imageRatio(p.src) * 100 }}>
              <Photo photo={{ ...p, position: undefined }} eager className={styles.natural} />
              {i === 1 && <figcaption className="t-label">Floor plan</figcaption>}
            </figure>
          ))}
        </div>
      </div>
    </Board>
  );
}
