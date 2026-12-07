import type { CSSProperties, ReactNode } from 'react';
import type { BoardMarks, Material, PaletteDisplay, Photo as PhotoData, Swatch } from '@/content/types';
import Board, { BoardIntro } from './Board';
import { Palette, PaletteField } from './Materials';
import Photo from './Photo';
import { luminance, onColour, surfaceVars } from './tones';
import styles from './Palettes.module.css';

/**
 * Palette displays: one project's colours shown in different ways. Every
 * display takes the same data (swatches, a photo, the page's material
 * samples), so any project can use any of them. Words set on a colour take
 * ink or paper from `onColour` (tones.ts), so they always pass contrast.
 */
export type PaletteProps = {
  marks?: BoardMarks;
  id?: string;
  heading: string;
  intro?: string;
  swatches: Swatch[];
  photo?: PhotoData;
  /** The page's material samples (strips 'material' interleaves them). */
  materials?: Material[];
  /** A concept paragraph (strips). */
  text?: string;
};

const no = (i: number) => String(i + 1).padStart(2, '0');
const vars = (v: Record<string, string | number>) => v as CSSProperties;
/** Default weights when swatches carry no `share`: the first colour is the most used. */
const WEIGHTS = [2.6, 1.8, 1.3, 1, 0.8];
const weights = (swatches: Swatch[]) => swatches.map((s, i) => s.share ?? WEIGHTS[i] ?? 0.8);

/** A big heading with the intro beside it, over a flush board. */
function Head({ heading, intro, centre }: { heading: string; intro?: string; centre?: boolean }) {
  return (
    <div className={`${styles.head} ${centre ? styles.headCentre : ''}`}>
      <h2 className={styles.big}>{heading}</h2>
      {intro && <p className="t-note">{intro}</p>}
    </div>
  );
}

/** Name and hex set on the colour itself, in ink or paper. */
function OnColour({ swatch, className, grow, i, children }: { swatch: Swatch; className?: string; grow?: number; i?: number; children: ReactNode }) {
  return (
    <li className={className} style={vars({ ...surfaceVars(swatch.hex), background: swatch.hex, ...(grow ? { flexGrow: grow } : {}), ...(i != null ? { '--i': i } : {}) })}>
      {children}
    </li>
  );
}

/* ------------------------------------------------------------- overlay -- */

/** Colour cards over a full-bleed photo: a column on the left, right or
 *  centre, or a staggered cascade. */
export function PaletteOverlay({ swatches, photo, variant = 'left', ...head }: PaletteProps & { variant?: 'left' | 'right' | 'centre' | 'cascade' }) {
  return (
    <Board marks={head.marks} id={head.id} variant="flush">
      <Head heading={head.heading} intro={head.intro} />
      <div className={`${styles.ov} ${styles[`ov_${variant}`]}`}>
        {photo && <Photo photo={photo} className={styles.ovPhoto} />}
        <ul className={styles.ovCards}>
          {swatches.map((s, i) => (
            <OnColour key={s.hex} swatch={s} className={styles.ovCard} i={i}>
              <span className={styles.ovName}>{s.name}</span>
              <span className={styles.ovHex}>{s.hex}</span>
            </OnColour>
          ))}
        </ul>
      </div>
      {photo && <p className={`t-note ${styles.caption}`}>{photo.alt}</p>}
    </Board>
  );
}

/* ---------------------------------------------------------------- dots -- */

/* Cluster slots, % of a square box: [left, top, diameter]. Largest first. */
const DOTS: [number, number, number][] = [
  [8, 14, 46],
  [40, 4, 36],
  [46, 38, 44],
  [20, 56, 30],
  [6, 6, 18],
  [66, 8, 16],
];

/** Circles on a ground of one of the project's own colours: a row, or an
 *  overlapping cluster with a numbered legend. */
export function PaletteDots({ swatches, variant = 'row', ground, ...head }: PaletteProps & { variant?: 'row' | 'cluster'; ground?: number }) {
  const g = ground ?? swatches.reduce((d, s, i) => (luminance(s.hex) < luminance(swatches[d].hex) ? i : d), 0);
  const base = swatches[g];
  const dots = swatches.filter((_, i) => i !== g);
  const groundLine = (
    <p className={`t-label ${styles.ground}`}>
      Ground · {base.name} <span className={styles.hexInline}>{base.hex}</span>
    </p>
  );
  return (
    <Board marks={head.marks} id={head.id} style={vars(surfaceVars(base.hex))}>
      {variant === 'row' ? (
        <>
          <Head heading={head.heading} intro={head.intro} centre />
          <ul className={styles.dotRow}>
            {dots.map((s) => (
              <li key={s.hex}>
                <span className={styles.dot} style={{ background: s.hex }} />
                <span className={styles.dotHex}>{s.hex}</span>
                <span className="t-label">{s.name}</span>
              </li>
            ))}
          </ul>
          {groundLine}
        </>
      ) : (
        <div className={styles.cluster}>
          <div className={styles.clusterBox}>
            {dots.slice(0, DOTS.length).map((s, i) => {
              const [x, y, d] = DOTS[i];
              return (
                <span key={s.hex} className={styles.clusterDot} style={{ left: `${x}%`, top: `${y}%`, width: `${d}%`, background: s.hex, color: onColour(s.hex).fg }}>
                  {no(i)}
                </span>
              );
            })}
          </div>
          <div className={styles.clusterText}>
            <h2 className={styles.big}>{head.heading}</h2>
            {head.intro && <p className="t-note">{head.intro}</p>}
            <ol className={styles.clusterLegend}>
              {dots.map((s, i) => (
                <li key={s.hex}>
                  <span className={styles.legendNo}>{no(i)}</span>
                  <span className="t-label">{s.name}</span>
                  <span className={styles.hexInline}>{s.hex}</span>
                </li>
              ))}
            </ol>
            {groundLine}
          </div>
        </div>
      )}
    </Board>
  );
}

/* -------------------------------------------------------------- strips -- */

/** Tall strips side by side above a concept paragraph: flat colours, or
 *  the page's material samples alternating with its colours. */
export function PaletteStrips({ swatches, materials = [], text, variant = 'flat', ...head }: PaletteProps & { variant?: 'flat' | 'material' }) {
  type Piece = { key: string; name: string; sub: string; swatch?: Swatch; photo?: PhotoData };
  const colours: Piece[] = swatches.map((s) => ({ key: s.hex, name: s.name, sub: s.hex, swatch: s }));
  const pieces: Piece[] =
    variant === 'material' && materials.length
      ? colours.flatMap((c, i) => (materials[i] ? [{ key: materials[i].name, name: materials[i].name, sub: 'Material', photo: materials[i].photo }, c] : [c]))
      : colours;
  const body = text ?? head.intro;
  return (
    <Board marks={head.marks} id={head.id}>
      <div className={styles.stripsHead}>
        <h2 className="t-title">{head.heading}</h2>
        {head.intro && text && <p className="t-note">{head.intro}</p>}
      </div>
      <ul className={`${styles.strips} ${variant === 'material' ? styles.stripsMat : ''}`}>
        {pieces.map((p, i) =>
          p.swatch ? (
            <OnColour key={p.key} swatch={p.swatch} className={styles.strip}>
              <span className={styles.stripNo}>{no(i)}</span>
            </OnColour>
          ) : (
            <li key={p.key} className={styles.strip}>
              <Photo photo={p.photo!} alt="" />
              <span className={`${styles.stripNo} ${styles.stripTag}`}>{no(i)}</span>
            </li>
          ),
        )}
      </ul>
      <div className={styles.stripsFoot}>
        {body && (
          <p className={styles.concept}>
            {body.length > 140 ? (
              <>
                <span className={styles.dropCap}>{body.charAt(0)}</span>
                {body.slice(1)}
              </>
            ) : (
              <span className={styles.conceptShort}>{body}</span>
            )}
          </p>
        )}
        <ol className={styles.stripsLegend}>
          {pieces.map((p, i) => (
            <li key={p.key}>
              <span className={styles.legendNo}>{no(i)}</span>
              <span className="t-label">{p.name}</span>
              <span className={styles.hexInline}>{p.sub}</span>
            </li>
          ))}
        </ol>
      </div>
    </Board>
  );
}

/* ---------------------------------------------------------------- tags -- */

/* Scattered tags over the photo: [left %, top %, tilt deg] */
const TAGS: [number, number, number][] = [
  [48, 6, -6],
  [62, 2, 4],
  [77, 9, -3],
  [55, 50, 5],
  [70, 49, -4],
  [84, 53, 3],
];

function Tag({ swatch, i, style }: { swatch: Swatch; i: number; style?: CSSProperties }) {
  return (
    <li className={`theme-paper ${styles.tag}`} style={style}>
      <span className={styles.hole} aria-hidden="true" />
      <span className={styles.tagNo}>No. {no(i)}</span>
      <span className={styles.tagChip} style={{ background: swatch.hex }} />
      <span className={`t-label ${styles.tagName}`}>{swatch.name}</span>
      <span className={styles.hexInline}>{swatch.hex}</span>
    </li>
  );
}

/** Paint-chip hang tags with a punched hole: a row on the ground, or tilted
 *  and scattered over the photo. */
export function PaletteTags({ swatches, photo, variant = 'grid', ...head }: PaletteProps & { variant?: 'grid' | 'scatter' }) {
  if (variant === 'scatter' && photo)
    return (
      <Board marks={head.marks} id={head.id} variant="flush">
        <Head heading={head.heading} intro={head.intro} />
        <div className={styles.tagScatter}>
          <Photo photo={photo} className={styles.tagPhoto} />
          <ul className={styles.tagsOver}>
            {swatches.slice(0, TAGS.length).map((s, i) => (
              <Tag key={s.hex} swatch={s} i={i} style={vars({ left: `${TAGS[i][0]}%`, top: `${TAGS[i][1]}%`, '--tilt': `${TAGS[i][2]}deg` })} />
            ))}
          </ul>
        </div>
        <p className={`t-note ${styles.caption}`}>{photo.alt}</p>
      </Board>
    );
  return (
    <Board marks={head.marks} id={head.id} tone="ground">
      <BoardIntro heading={head.heading} intro={head.intro} />
      <ul className={styles.tagGrid} style={vars({ '--n': swatches.length })}>
        {swatches.map((s, i) => (
          <Tag key={s.hex} swatch={s} i={i} />
        ))}
      </ul>
    </Board>
  );
}

/* ----------------------------------------------------------------- fan -- */

/** A fan deck: long chips fanned from one rivet, with a legend beside. */
export function PaletteFan({ swatches, ...head }: PaletteProps) {
  const n = swatches.length;
  const step = n > 1 ? 72 / (n - 1) : 0;
  return (
    <Board marks={head.marks} id={head.id}>
      <div className={styles.fanWrap}>
        <div className={styles.fan} aria-hidden="true">
          {swatches.map((s, i) => {
            const { fg } = onColour(s.hex);
            return (
              <span key={s.hex} className={styles.blade} style={vars({ '--a': -36 + step * i, background: s.hex, color: fg })}>
                <span className={styles.bladeText}>
                  {s.name}
                  <span className={styles.bladeHex}> · {s.hex}</span>
                </span>
                <span className={styles.bladeNo}>{no(i)}</span>
              </span>
            );
          })}
          <span className={styles.rivet} />
        </div>
        <div className={styles.fanText}>
          <h2 className={styles.big}>{head.heading}</h2>
          {head.intro && <p className="t-note">{head.intro}</p>}
          <ol className={styles.fanLegend}>
            {swatches.map((s, i) => (
              <li key={s.hex}>
                <span className={styles.fanChip} style={{ background: s.hex }} />
                <span className={styles.legendNo}>{no(i)}</span>
                <span className="t-label">{s.name}</span>
                <span className={styles.hexInline}>{s.hex}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Board>
  );
}

/* ---------------------------------------------------------- proportion -- */

/** One bar, each colour as wide as its share of the rooms, with the names
 *  in step beneath. Shares come from `swatch.share`, else most-used first. */
export function PaletteProportion({ swatches, ...head }: PaletteProps) {
  const w = weights(swatches);
  const total = w.reduce((a, b) => a + b, 0);
  const shown = swatches.some((s) => s.share != null);
  return (
    <Board marks={head.marks} id={head.id}>
      <div className={styles.propHead}>
        <h2 className={styles.big}>{head.heading}</h2>
        {head.intro && <p className="t-note">{head.intro}</p>}
      </div>
      <p className={`t-label ${styles.propAxis}`}>
        <span>Most of the room</span>
        <span>Least</span>
      </p>
      <ul className={styles.bar}>
        {swatches.map((s, i) => (
          <OnColour key={s.hex} swatch={s} className={styles.barPart} grow={w[i]}>
            <span className={styles.barNo}>{no(i)}</span>
          </OnColour>
        ))}
      </ul>
      <ol className={styles.propLegend}>
        {swatches.map((s, i) => (
          <li key={s.hex} style={{ flexGrow: w[i] }}>
            <span className={styles.propMark} style={{ background: s.hex }} />
            <span className="t-label">{s.name}</span>
            <span className={styles.hexInline}>
              {s.hex}
              {shown && ` · ${Math.round((w[i] / total) * 100)}%`}
            </span>
          </li>
        ))}
      </ol>
    </Board>
  );
}

/* --------------------------------------------------------------- index -- */

/** A numbered colour index: large numerals, a colour bar, name, hex and note. */
export function PaletteIndex({ swatches, ...head }: PaletteProps) {
  return (
    <Board marks={head.marks} id={head.id}>
      <div className={styles.indexHead}>
        <h2 className="t-title">{head.heading}</h2>
        {head.intro && <p className="t-note">{head.intro}</p>}
      </div>
      <ol className={styles.index}>
        {swatches.map((s, i) => (
          <li key={s.hex}>
            <span className={styles.indexNo}>{no(i)}</span>
            <span className={styles.indexBar} style={{ background: s.hex }} />
            <span className={styles.indexText}>
              <span className={styles.indexName}>{s.name}</span>
              <span className={styles.hexInline}>{s.hex}</span>
              {s.note && <span className={`t-body ${styles.indexNote}`}>{s.note}</span>}
            </span>
          </li>
        ))}
      </ol>
    </Board>
  );
}

/* -------------------------------------------------------------- column -- */

/** A column of colour blocks, sized by share, beside a tall photo. */
export function PaletteColumn({ swatches, photo, flip, ...head }: PaletteProps & { flip?: boolean }) {
  const w = weights(swatches);
  return (
    <Board marks={head.marks} id={head.id} variant="flush">
      <Head heading={head.heading} intro={head.intro} />
      <div className={`${styles.col} ${flip ? styles.colFlip : ''}`}>
        {photo && <Photo photo={photo} className={styles.colPhoto} />}
        <ul className={styles.colBlocks}>
          {swatches.map((s, i) => (
            <OnColour key={s.hex} swatch={s} className={styles.colBlock} grow={w[i]}>
              <span className={styles.colNo}>{no(i)}</span>
              <span className={styles.colName}>
                <span className="t-label">{s.name}</span>
                <span className={styles.ovHex}>{s.hex}</span>
              </span>
            </OnColour>
          ))}
        </ul>
      </div>
      {photo && <p className={`t-note ${styles.caption}`}>{photo.alt}</p>}
    </Board>
  );
}

/* ------------------------------------------------------------ dispatch -- */

/** Draws a palette section in its chosen display. */
export function PaletteSection({ display, ...p }: PaletteProps & { display: PaletteDisplay }) {
  switch (display.style) {
    case 'field':
      return <PaletteField marks={p.marks} id={p.id} heading={p.heading} intro={p.intro} swatches={p.swatches} />;
    case 'overlay':
      return <PaletteOverlay {...p} variant={display.variant} />;
    case 'dots':
      return <PaletteDots {...p} variant={display.variant} ground={display.ground} />;
    case 'strips':
      return <PaletteStrips {...p} variant={display.variant} text={display.text ?? p.text} />;
    case 'tags':
      return <PaletteTags {...p} variant={display.variant} />;
    case 'fan':
      return <PaletteFan {...p} />;
    case 'proportion':
      return <PaletteProportion {...p} />;
    case 'index':
      return <PaletteIndex {...p} />;
    case 'column':
      return <PaletteColumn {...p} flip={display.flip} />;
    default:
      return p.photo ? <Palette marks={p.marks} id={p.id} heading={p.heading} intro={p.intro} swatches={p.swatches} photo={p.photo} /> : <PaletteIndex {...p} />;
  }
}
