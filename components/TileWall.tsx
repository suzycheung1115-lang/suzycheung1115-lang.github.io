import Link from 'next/link';
import tiles from '@/content/tiles.json';
import { projects } from '@/content/projects';
import { site } from '@/content/site';
import styles from './TileWall.module.css';

type Props = { title: string; kicker: string; line: string; label?: 'corner' | 'centre' };
type Tile = (typeof tiles)[number];

const COLS = 7;
const ROWS = 6;
/** The title patch: three columns by two rows. */
const BLOCK = { cols: 3, rows: 2 };

/** The small copy `npm run tiles` writes for an /img/... file. */
const small = (src: string) => '/tiles/' + src.replace(/^\/img\//, '').replace(/\.jpg$/, '').split('/').join('--') + '.jpg';
const names = new Map(projects.map((p) => [p.slug, p.name]));

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const distance = (a: string, b: string) => {
  const [x, y] = [rgb(a), rgb(b)];
  return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);
};

/** Lays the tiles into the free cells so the wall reads as a patchwork:
 *  starting from a fixed shuffle, swap pairs of tiles whenever that makes
 *  neighbours less alike (close colours, or the same project, side by side
 *  or one above the other). Same result on every build. */
function arrange(list: Tile[], free: boolean[]): (Tile | null)[] {
  let seed = 11;
  const rand = (n: number) => { seed = (seed * 16807) % 2147483647; return seed % n; };
  const order = [...list];
  for (let i = order.length - 1; i > 0; i--) { const j = rand(i + 1); [order[i], order[j]] = [order[j], order[i]]; }
  const slots = free.flatMap((f, i) => (f ? [i] : []));
  const grid: (Tile | null)[] = free.map(() => null);
  slots.forEach((cell, k) => { grid[cell] = order[k] ?? null; });

  const clash = (a: Tile | null, b: Tile | null) =>
    a && b ? Math.max(0, 140 - distance(a.tone, b.tone)) + (a.project === b.project ? 160 : 0) : 0;
  const around = (i: number) => {
    const t = grid[i];
    const c = i % COLS;
    return (c > 0 ? clash(t, grid[i - 1]) : 0) + (c < COLS - 1 ? clash(t, grid[i + 1]) : 0)
      + (i >= COLS ? clash(t, grid[i - COLS]) : 0) + (i + COLS < grid.length ? clash(t, grid[i + COLS]) : 0);
  };
  for (let step = 0; step < 20000; step++) {
    const a = slots[rand(slots.length)], b = slots[rand(slots.length)];
    if (a === b) continue;
    const before = around(a) + around(b);
    [grid[a], grid[b]] = [grid[b], grid[a]];
    if (around(a) + around(b) > before) [grid[a], grid[b]] = [grid[b], grid[a]];
  }
  return grid;
}

/** The home cover: a patchwork of colour and material tiles from the work
 *  (content/tiles.json). A tile turns over on hover or focus to show the
 *  room it came from and links to its project. */
export default function TileWall({ title, kicker, line, label = 'corner' }: Props) {
  const col0 = label === 'centre' ? Math.floor((COLS - BLOCK.cols) / 2) : 0;
  const row0 = label === 'centre' ? Math.floor((ROWS - BLOCK.rows) / 2) : ROWS - BLOCK.rows;
  const free = Array.from({ length: COLS * ROWS }, (_, i) => {
    const c = i % COLS, r = Math.floor(i / COLS);
    return !(c >= col0 && c < col0 + BLOCK.cols && r >= row0 && r < row0 + BLOCK.rows);
  });
  const cells = arrange(tiles, free);

  return (
    <div className={styles.wall} style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${ROWS}, minmax(0, 1fr))` }}>
      <div className={styles.block} style={{ gridColumn: `${col0 + 1} / span ${BLOCK.cols}`, gridRow: `${row0 + 1} / span ${BLOCK.rows}` }}>
        <h1 className={styles.title}>{title}</h1>
        <span className="t-label">{kicker}</span>
        <p className={styles.line}>{line}</p>
        <p className={styles.social}>
          {site.social.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="t-label">{s.label === '小红书' ? 'RedNote' : s.label} ↗</a>
          ))}
        </p>
      </div>
      {cells.map((t, i) => {
        if (!t) return null;
        const name = names.get(t.project) ?? '';
        const texture = !t.face.startsWith('#');
        return (
          <Link
            key={i}
            href={`/works/${t.project}/`}
            className={styles.tile}
            style={{ gridColumn: (i % COLS) + 1, gridRow: Math.floor(i / COLS) + 1 }}
            aria-label={`${name}: ${t.note}`}
          >
            <span className={styles.inner}>
              <span className={styles.front} style={texture ? undefined : { backgroundColor: t.face }}>
                {texture && <img src={small(t.face)} alt="" loading="lazy" decoding="async" className={styles.img} />}
              </span>
              <span className={styles.back}>
                <img src={small(t.back)} alt="" loading="lazy" decoding="async" className={styles.img} />
                <span className={styles.name}>{name}</span>
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
