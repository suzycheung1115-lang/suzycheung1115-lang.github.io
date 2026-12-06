import type { BoardMarks, Detail, Material, Photo as PhotoData, Swatch } from '@/content/types';
import Board, { BoardIntro } from './Board';
import Photo from './Photo';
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
