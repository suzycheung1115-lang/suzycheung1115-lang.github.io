import Link from 'next/link';
import tiles from '@/content/tiles.json';
import styles from './TileWall.module.css';

type Props = { title: string; kicker: string; line: string };

const ROWS = 8;
/** The title block takes this many columns and rows, in the bottom-left corner. */
const BLOCK = { cols: 5, rows: 3 };

/** A fixed shuffle (same order on every build), so neighbouring tiles come
 *  from different projects and the colours mix. */
function shuffled<T>(items: T[]): T[] {
  const out = [...items];
  let seed = 7;
  for (let i = out.length - 1; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** The home cover: a wall of colour tiles, one per room photo of the built
 *  work, each in that room's main tone (content/tiles.json, made by
 *  `npm run tiles`). A tile turns over on hover or focus to show the room
 *  and links to its project. */
export default function TileWall({ title, kicker, line }: Props) {
  const cols = Math.ceil((tiles.length + BLOCK.cols * BLOCK.rows) / ROWS);
  const cells = cols * ROWS - BLOCK.cols * BLOCK.rows;
  const order = shuffled(tiles);
  // Fill any spare cells by starting the list again.
  const wall = Array.from({ length: cells }, (_, i) => order[i % order.length]);

  return (
    <div className={styles.wall} style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      <div
        className={styles.block}
        style={{ gridColumn: `1 / span ${BLOCK.cols}`, gridRow: `${ROWS - BLOCK.rows + 1} / span ${BLOCK.rows}` }}
      >
        <span className="t-label">{kicker}</span>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.line}>{line}</p>
      </div>
      {wall.map((t, i) => (
        <Link key={i} href={`/works/${t.project}/`} className={styles.tile} aria-label={t.name}>
          <span className={styles.inner}>
            <span className={styles.front} style={{ backgroundColor: t.color }} />
            <span className={styles.back}>
              <img src={t.src} alt="" loading="lazy" decoding="async" className={styles.img} />
              <span className={styles.name}>{t.name}</span>
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
