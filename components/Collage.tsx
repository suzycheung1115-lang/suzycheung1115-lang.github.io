import type { CSSProperties } from 'react';
import type { BoardMarks, CollageItem } from '@/content/types';
import Board from './Board';
import Photo, { jpegSize } from './Photo';
import styles from './Collage.module.css';

const BOARD_W = 1280;
const pct = (n: number, of: number) => `${(n / of) * 100}%`;

type Props = { marks?: BoardMarks; height: number; items: CollageItem[]; id?: string };
type PhotoItem = Extract<CollageItem, { kind: 'photo' }>;

/** For phones: the photos split into a left and a right half by where their
 *  middle falls, each half framed tightly around its own photos. Shown one
 *  above the other, each half fills the screen width, so the board reads at
 *  about twice the size of the whole board scaled down, and no photo is cut. */
function halves(items: CollageItem[]) {
  const photos = items.filter((i): i is PhotoItem => i.kind === 'photo').map((it) => {
    const d = jpegSize(it.photo.src);
    const h = it.h ?? (d ? (it.w * d.height) / d.width : it.w);
    return { it, x: it.x, y: it.y, w: it.w, h };
  });
  return [0, 1]
    .map((side) => photos.filter((p) => (p.x + p.w / 2 < BOARD_W / 2 ? 0 : 1) === side))
    .filter((group) => group.length > 0)
    .map((group) => {
      const x0 = Math.min(...group.map((p) => p.x)), x1 = Math.max(...group.map((p) => p.x + p.w));
      const y0 = Math.min(...group.map((p) => p.y)), y1 = Math.max(...group.map((p) => p.y + p.h));
      return { w: x1 - x0, h: y1 - y0, pieces: group.map((p) => ({ ...p, x: p.x - x0, y: p.y - y0 })) };
    });
}

/**
 * Pieces laid out freely, as on the canvas. Positions are px on a 1280-wide
 * board and scale with the screen. On phones the photos show as two
 * halves of the board, one above the other, with the words below.
 */
export default function Collage({ marks, height, items, id }: Props) {
  return (
    <Board marks={marks} variant="flush" id={id}>
      <div className={styles.stage} style={{ aspectRatio: `${BOARD_W} / ${height}` }}>
        {items.map((item, i) => {
          const place: CSSProperties = {
            left: pct(item.x, BOARD_W),
            top: pct(item.y, height),
            width: pct(item.w, BOARD_W),
            height: item.h ? pct(item.h, height) : undefined,
          };
          return (
            <div key={i} className={`${styles.piece} ${styles[item.kind]} ${item.kind === 'photo' ? '' : styles.words}`} style={place}>
              <Piece item={item} />
            </div>
          );
        })}
      </div>
      {halves(items).map((half, k) => (
        <div key={k} className={styles.half} style={{ aspectRatio: `${half.w} / ${half.h}` }}>
          {half.pieces.map((p, i) => (
            <div
              key={i}
              className={`${styles.piece} ${styles.photo}`}
              style={{ left: pct(p.x, half.w), top: pct(p.y, half.h), width: pct(p.w, half.w), height: pct(p.h, half.h) }}
            >
              <Piece item={p.it} />
            </div>
          ))}
        </div>
      ))}
      {/* Phones: the board above is the desktop layout scaled down whole, so
          its words would be too small to read; they are set here instead. */}
      <div className={styles.phoneText}>
        {items.filter((item) => item.kind !== 'photo').map((item, i) => (
          <div key={i} className={styles[item.kind]}>
            <Piece item={item} />
          </div>
        ))}
      </div>
    </Board>
  );
}

function Piece({ item }: { item: CollageItem }) {
  switch (item.kind) {
    case 'photo':
      return (
        <>
          <Photo photo={item.photo} />
          {item.overlay && (
            <span className={`theme-photo ${styles.overlay}`} aria-hidden="true">
              {item.overlay}
            </span>
          )}
        </>
      );
    case 'text':
      return (
        <div className={item.size === 'small' ? styles.textSmall : styles.textBlock}>
          {item.heading && <h2 className="t-title">{item.heading}</h2>}
          {item.body.map((b) => (
            <p key={b} className="t-body">
              {b}
            </p>
          ))}
        </div>
      );
    case 'panel':
      return (
        <div className={`theme-walnut ${styles.panelBox}`} style={item.color ? { background: item.color } : undefined}>
          <h2 className="t-title">{item.heading}</h2>
          <p className={styles.panelText}>{item.body}</p>
        </div>
      );
    case 'facts':
      return (
        <dl className={styles.facts}>
          {item.facts.map((f) => (
            <div key={f.label}>
              <dt className="t-label">{f.label}</dt>
              <dd className="t-note">{f.value}</dd>
            </div>
          ))}
        </dl>
      );
  }
}
