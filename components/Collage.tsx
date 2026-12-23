import type { CSSProperties } from 'react';
import type { BoardMarks, CollageItem } from '@/content/types';
import Board from './Board';
import Photo from './Photo';
import styles from './Collage.module.css';

const BOARD_W = 1280;
const pct = (n: number, of: number) => `${(n / of) * 100}%`;

type Props = { marks?: BoardMarks; height: number; items: CollageItem[]; id?: string };

/**
 * Pieces laid out freely, as on the canvas. Positions are px on a 1280-wide
 * board and scale with the screen; on phones the pieces stack in order.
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
