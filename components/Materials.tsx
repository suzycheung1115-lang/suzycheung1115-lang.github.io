import type { BoardMarks, Detail, Material, Photo as PhotoData, Swatch } from '@/content/types';
import Board, { BoardIntro } from './Board';
import Photo from './Photo';
import { onColour } from './tones';
import styles from './Materials.module.css';

type Head = { marks?: BoardMarks; heading: string; intro?: string; id?: string };

/** Row of square samples with a name under each (home page). */
export function SampleRow({ items, ...head }: Head & { items: Material[] }) {
  return (
    <Board marks={head.marks} id={head.id}>
      <BoardIntro heading={head.heading} intro={head.intro} />
      <div className={styles.samples}>
        {items.map((m) => (
          <figure key={m.name} className={styles.sample}>
            <Photo photo={m.photo} className={styles.square} />
            <figcaption className="t-label">{m.name}</figcaption>
          </figure>
        ))}
      </div>
    </Board>
  );
}

/** Two columns of sample strips, each with a name and a note (project page). */
export function MaterialList({ items, ...head }: Head & { items: Material[] }) {
  return (
    <Board marks={head.marks} id={head.id}>
      <BoardIntro heading={head.heading} intro={head.intro} />
      <div className={styles.list}>
        {items.map((m) => (
          <div key={m.name} className={styles.row}>
            <Photo photo={m.photo} className={styles.strip} />
            <div className={styles.rowText}>
              <span className="t-label">{m.name}</span>
              {m.note && <p className={`t-note ${styles.small}`}>{m.note}</p>}
            </div>
          </div>
        ))}
      </div>
    </Board>
  );
}

/** Colour chips beside a photo they were drawn from. */
export function Palette({ swatches, photo, ...head }: Head & { swatches: Swatch[]; photo: PhotoData }) {
  return (
    <Board marks={head.marks} id={head.id}>
      <BoardIntro heading={head.heading} intro={head.intro} />
      <div className={styles.palette}>
        <ul className={styles.chips}>
          {swatches.map((s) => (
            <li key={s.hex} className={styles.chip}>
              <div className={styles.chipColor} style={{ background: s.hex }} />
              <span className="t-label">{s.name}</span>
              <span className={`t-note ${styles.small}`}>{s.hex}</span>
            </li>
          ))}
        </ul>
        <div className={styles.palettePhoto}>
          <Photo photo={photo} />
          <div className={styles.accent} style={{ background: swatches[2]?.hex }} aria-hidden="true" />
        </div>
      </div>
    </Board>
  );
}

/** One large photo beside a grid of captioned details. */
export function DetailGrid({ feature, items, ...head }: Head & { feature: PhotoData; items: Detail[] }) {
  return (
    <Board marks={head.marks} id={head.id}>
      <BoardIntro heading={head.heading} intro={head.intro} />
      <div className={styles.details}>
        <Photo photo={feature} className={styles.feature} />
        <div className={styles.detailGrid}>
          {items.map((d) => (
            <figure key={d.caption} className={styles.sample}>
              <Photo photo={d.photo} className={styles.square} />
              <figcaption className={`t-note ${styles.small}`}>{d.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Board>
  );
}

/** A compact row of colour cards, widest first, numbered and named inside
 *  each card in ink or paper, whichever passes contrast (onColour). */
export function PaletteField({ swatches, ...head }: Head & { swatches: Swatch[] }) {
  const weights = [2.6, 1.8, 1.3, 1, 0.8];
  return (
    <Board marks={head.marks} id={head.id} variant="flush">
      <div className={styles.fieldHead}>
        <h2 className={styles.big}>{head.heading}</h2>
        {head.intro && <p className="t-note">{head.intro}</p>}
      </div>
      <ul className={styles.field}>
        {swatches.map((s, i) => (
          <li key={s.hex} style={{ background: s.hex, flexGrow: weights[i] ?? 1, color: onColour(s.hex).fg }}>
            <span className={styles.fieldNo}>{String(i + 1).padStart(2, '0')}</span>
            <span className={styles.fieldName}>
              <span className={styles.fieldLabel}>{s.name}</span>
              <span className={styles.fieldHex}>{s.hex}</span>
            </span>
          </li>
        ))}
      </ul>
    </Board>
  );
}

/* Where each sample sits on the collage, in % of the board area:
   [left, top, width, height]. The concept photo takes the first slot. */
const SLOTS: [number, number, number, number][] = [
  [0, 0, 33, 84],
  [39, 0, 31, 40],
  [75, 5, 25, 36],
  [49, 34, 17, 29],
  [61, 47, 39, 37],
  [37, 58, 15, 27],
  [86, 38, 12, 17],
];

/** Numbered samples overlapping beside a concept photo, with a legend.
 *  Samples beyond the collage's slots (six with a concept photo) follow in an
 *  even row of numbered squares under it, on the samples' side of the board,
 *  so every sample is shown. */
export function MaterialCollage({ items, concept, flip, ...head }: Head & { items: Material[]; concept?: PhotoData; flip?: boolean }) {
  const pieces = [...(concept ? [{ name: 'Concept', photo: concept }] : []), ...items];
  const fits = concept ? SLOTS.length : SLOTS.length - 1;
  const placed = pieces.slice(0, fits);
  const more = pieces.slice(fits);
  const no = (i: number) => (concept ? i : i + 1);
  const at = (i: number) => {
    const [x, y, w, h] = SLOTS[concept ? i : i + 1];
    return { left: `${flip ? 100 - x - w : x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` };
  };
  return (
    <Board marks={head.marks} id={head.id}>
      <div className={`${styles.collageHead} ${flip ? styles.collageHeadFlip : ''}`}>
        <h2 className={styles.big}>{head.heading}</h2>
        {head.intro && <p className="t-note">{head.intro}</p>}
      </div>
      <div className={styles.collage}>
        {placed.map((m, i) => (
          <figure key={m.name} className={styles.piece} style={at(i)}>
            <Photo photo={m.photo} />
            <figcaption className={styles.pieceNo}>{concept && i === 0 ? 'Concept' : `${no(i)}.`}</figcaption>
          </figure>
        ))}
      </div>
      {more.length > 0 && (
        <div className={styles.more}>
          {more.map((m, i) => (
            <figure key={m.name} className={styles.morePiece} style={!flip && i === 0 && more.length < 6 ? { gridColumnStart: 7 - more.length } : undefined}>
              <Photo photo={m.photo} />
              <figcaption className={styles.pieceNo}>{`${no(fits + i)}.`}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <ol className={styles.legend}>
        {items.map((m) => (
          <li key={m.name}>
            <span className="t-label">{m.name}</span>
            {m.note && <span className={`t-note ${styles.small}`}> / {m.note}</span>}
          </li>
        ))}
      </ol>
    </Board>
  );
}
