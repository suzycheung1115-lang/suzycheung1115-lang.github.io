import type { CSSProperties } from 'react';
import type { BoardMarks, Fact, Photo as PhotoData, ThemeName } from '@/content/types';
import Board from './Board';
import Photo from './Photo';
import { imageRatio } from './imageRatio';
import boardStyles from './Board.module.css';
import styles from './Editorial.module.css';

/*
 * Editorial text-and-image boards, after the studio-website references Suzy
 * shared (December 2026): giant type cropped by the edge or set behind a
 * photo, a photo band over a headline and a ruled details table, a split
 * page with a loose gallery of smaller photos, a numbered index, a stacked name beside a tall photo.
 * Every one takes plain data (words, photos, facts) so any project can use
 * it; the type is Cormorant / EB Garamond, colours come from the board's
 * theme and the project's --deep tone.
 */

export type { Fact };

type Base = {
  marks?: BoardMarks;
  /** The board's theme (docs/themes.md). Paper by default. */
  tone?: ThemeName;
};

/** Giant type takes the project's deep tone on light boards, and the
 *  theme's own text colour on coloured ones. */
const display = (tone: ThemeName = 'paper') => (tone === 'paper' || tone === 'ground' ? styles.deep : styles.onSurface);

/** Font size that fills about `width` px of the 1280 board with `text` on
 *  one line, capped at `max` and shrinking with the window below that
 *  (the same rule as the cover names). Also sets `--phone`: on phones the
 *  words may wrap, so it sizes the longest word to the screen's width,
 *  capped at `phoneMax` vw. */
const fit = (text: string, width: number, max: number, perChar: number, phoneMax = 20): CSSProperties => {
  const px = Math.min(max, width / (Math.max(text.length, 1) * perChar));
  const word = Math.max(...text.split(' ').map((w) => w.length), 1);
  const phone = Math.min(phoneMax, 84 / (word * perChar));
  return { fontSize: `min(${px.toFixed(0)}px, ${(px / 13.6).toFixed(2)}vw)`, '--phone': `${phone.toFixed(2)}vw` } as CSSProperties;
};

const paras = (t: string | string[]) => (Array.isArray(t) ? t : [t]);

const two = (n: number) => String(n).padStart(2, '0');

/** A board's corner marks drawn inside one part of it (the paper half of a
 *  split), so they never land on a photo or a colour block. The part needs
 *  `position: relative`. */
function Corners({ marks }: { marks?: BoardMarks }) {
  if (!marks) return null;
  return (
    <>
      {marks.topLeft && <span className={`t-label ${boardStyles.topLeft}`}>{marks.topLeft}</span>}
      {marks.topRight && <span className={`t-label ${boardStyles.topRight}`}>{marks.topRight}</span>}
      {marks.signature && <span className={`t-note ${boardStyles.signature}`}>{marks.signature}</span>}
    </>
  );
}

/* ------------------------------------------------------------------ 1 -- */

export type StudioIntroProps = Base & {
  /** Set large along the foot, e.g. the project name. */
  name: string;
  /** The short intro paragraph(s). */
  text: string | string[];
  /** Two small photos, top right of the pale field. */
  photos: PhotoData[];
  /** Small line at the foot, right, e.g. "Los Altos · Addition · 2026". */
  meta?: string;
  /** Thin row of labels along the top, e.g. the rooms. */
  index?: string[];
  /** A short italic line set in the field's lower left, e.g. the lede. */
  note?: string;
};

/** A studio's opening page: a thin index row, a pale field with two small
 *  photos in its upper right and an italic line in its lower left, a short intro, and the name large at the foot
 *  with a small meta line beside it. */
export function StudioIntro({ marks, tone = 'paper', name, text, photos, meta, index, note }: StudioIntroProps) {
  return (
    <Board variant="flush" marks={marks} tone={tone}>
      <div className={styles.intro}>
        {index && index.length > 0 && (
          <ul className={styles.introIndex}>
            {index.map((it) => (
              <li key={it} className="t-label">
                {it}
              </li>
            ))}
          </ul>
        )}
        <div className={styles.introField}>
          <div className={styles.introPhotos}>
            {photos.slice(0, 2).map((p) => (
              <div key={p.src} className={styles.introBox} style={{ flexGrow: imageRatio(p.src) * 100 }}>
                <Photo photo={p} className={styles.introPhoto} />
              </div>
            ))}
          </div>
        </div>
        <div className={styles.introCopy}>
          {note && <p className={styles.introNote}>{note}</p>}
          {paras(text).map((t) => (
            <p key={t} className="t-body">
              {t}
            </p>
          ))}
        </div>
        <div className={styles.introFoot}>
          <h2 className={`${styles.introName} ${display(tone)}`} style={fit(name, 820, 150, 0.46, 18)}>
            {name}
          </h2>
          {meta && <span className={`t-label ${styles.introMeta}`}>{meta}</span>}
        </div>
      </div>
    </Board>
  );
}

/* ------------------------------------------------------------------ 2 -- */

export type CroppedTitleProps = Base & {
  /** One word or short name, set giant and cropped by the board's foot. */
  word: string;
  /** Portrait photo, top right. */
  photo: PhotoData;
  /** Small ruled columns beside the photo (location, scope, year…). */
  facts: Fact[];
  /** Short paragraph under the facts. */
  text?: string;
  /** Small spaced label over the facts column. */
  kicker?: string;
  /** Tiny labels at the right, just above the word (e.g. room names). */
  aside?: string[];
};

/** A giant word cropped by the bottom edge, a portrait photo top right and
 *  small columns of facts beside it. */
export function CroppedTitle({ marks, tone = 'paper', word, photo, facts, text, kicker, aside }: CroppedTitleProps) {
  const upper = word.toUpperCase();
  return (
    <Board variant="flush" marks={marks && { topLeft: marks.topLeft, topRight: marks.topRight }} tone={tone}>
      <div className={styles.crop}>
        <div className={styles.cropTop}>
          <div className={styles.cropInfo}>
            {kicker && <span className={`t-label ${styles.kicker}`}>{kicker}</span>}
            <dl className={styles.cropFacts}>
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="t-label">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            {text && <p className={`t-body ${styles.cropText}`}>{text}</p>}
          </div>
          <Photo photo={photo} className={styles.cropPhoto} />
        </div>
        <div className={styles.cropAside}>
          {aside && aside.length > 0 && (
            <ul>
              {aside.map((a) => (
                <li key={a} className="t-label">
                  {a}
                </li>
              ))}
            </ul>
          )}
          {marks?.signature && <span className="t-note">{marks.signature}</span>}
        </div>
        <div className={styles.cropWordBox} style={fit(upper, 1200, 300, 0.64)}>
          <h2 className={`${styles.cropWord} ${display(tone)}`}>
            {upper}
          </h2>
        </div>
      </div>
    </Board>
  );
}

/* ------------------------------------------------------------------ 3 -- */

export type IndexItem = { label: string; note?: string; photo: PhotoData };

export type IndexGridProps = Base & {
  /** Giant title, top left. */
  title: string;
  /** Italic line under the title. */
  sub?: string;
  /** Short paragraph, top right. */
  text?: string;
  /** Photos placed in the numbered cells (up to 7). */
  items: IndexItem[];
};

/* Which numbered cells hold a photo, in order: one row of 6 cells for up
   to four photos, two rows of 6 for more. The rest show their number only,
   like days in a calendar. */
const SLOTS = [0, 2, 3, 5, 7, 10, 8];

/** A numbered index like a calendar page: a giant title, then a ruled grid
 *  of numbered cells, some holding a photo with a tiny caption. */
export function IndexGrid({ marks, tone = 'paper', title, sub, text, items }: IndexGridProps) {
  const upper = title.toUpperCase();
  const placed = items.slice(0, SLOTS.length);
  const cells = Array.from({ length: placed.length <= 4 ? 6 : 12 }, (_, i) => {
    const at = SLOTS.indexOf(i);
    return at >= 0 && at < placed.length ? placed[at] : undefined;
  });
  return (
    <Board variant="flush" marks={marks} tone={tone}>
      <div className={styles.index}>
        <header className={styles.indexHead}>
          <div>
            <h2 className={`${styles.indexTitle} ${display(tone)}`} style={fit(upper, 700, 168, 0.66, 19)}>
              {upper}
            </h2>
            {sub && <p className={styles.indexSub}>{sub}</p>}
          </div>
          {text && <p className={`t-body ${styles.indexText}`}>{text}</p>}
        </header>
        <ol className={styles.indexGrid}>
          {cells.map((it, i) => (
            <li key={i} className={it ? styles.cellFull : styles.cellEmpty}>
              <span className={`t-label ${styles.cellNo}`}>
                {two(i + 1)}
                {it && <span className={styles.dot} aria-hidden="true" />}
              </span>
              {it && (
                <>
                  <Photo photo={it.photo} className={styles.cellPhoto} />
                  <span className={styles.cellLabel}>{it.label}</span>
                  {it.note && <span className={styles.cellNote}>{it.note}</span>}
                </>
              )}
            </li>
          ))}
        </ol>
      </div>
    </Board>
  );
}

/* ------------------------------------------------------------------ 4 -- */

export type BandDetailsProps = Base & {
  /** Wide photo, shown as a cinematic band across the top. */
  photo: PhotoData;
  /** Two-line headline; each array entry is one line. */
  headline: string[];
  /** The ruled "project details" table. */
  facts: Fact[];
  /** Short paragraph under the table. */
  text?: string;
  /** Small label over the headline, e.g. the year. */
  kicker?: string;
  /** Labels in the thin row above the band. */
  index?: string[];
};

/** A wide photo band across the top, then a large two-line headline at left
 *  and a hairline project-details table at right. */
export function BandDetails({ marks, tone = 'paper', photo, headline, facts, text, kicker, index }: BandDetailsProps) {
  return (
    <Board variant="flush" marks={marks} tone={tone}>
      <div className={styles.band}>
        {index && index.length > 0 && (
          <ul className={styles.bandIndex}>
            {index.map((it) => (
              <li key={it} className="t-label">
                {it}
              </li>
            ))}
          </ul>
        )}
        <Photo photo={photo} className={styles.bandPhoto} />
        <div className={styles.bandBody}>
          <div>
            {kicker && <span className={`t-label ${styles.kicker}`}>{kicker}</span>}
            <h2 className={`${styles.bandHead} ${display(tone)}`}>
              {headline.map((l, i) => (
                <span key={l} className={i % 2 ? styles.italic : undefined}>
                  {l}
                </span>
              ))}
            </h2>
          </div>
          <div className={styles.bandTable}>
            <span className="t-label">Project details</span>
            <dl>
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="t-label">{f.label}</dt>
                  <dd className="t-body">{f.value}</dd>
                </div>
              ))}
            </dl>
            {text && <p className={`t-body ${styles.bandText}`}>{text}</p>}
          </div>
        </div>
      </div>
    </Board>
  );
}

/* ------------------------------------------------------------------ 5 -- */

export type SplitThumbsProps = Base & {
  /** Tall photo filling one half. */
  photo: PhotoData;
  /** More photos, set below the split on their own at varied sizes (up to 5). */
  thumbs?: PhotoData[];
  /** Two-line serif title; each entry is one line. */
  title: string[];
  /** One small photo on the text side. */
  inset?: PhotoData;
  /** Short caption under the small photo. */
  text: string;
  /** Spaced label set upright beside the small photo. */
  kicker?: string;
  /** Put the tall photo on the right (the photos below mirror it). */
  flip?: boolean;
  /** Two photos (from inset or thumbs) to show large on the second board,
   *  staggered on alternate sides, with the others small beside them. */
  big?: PhotoData[];
};

/** Two letter boards. The first: the two-line serif title and a short
 *  caption over the main photo, whole and full width. The second: the small
 *  photo and the extra photos, in rows of whole photos, each row at one
 *  height (Suzy, December 2026: no cropped panoramas, no crowded boards). */
export function SplitThumbs({ marks, tone = 'paper', photo, thumbs = [], title, inset, text, kicker, flip, big = [] }: SplitThumbsProps) {
  const rest = [...(inset ? [inset] : []), ...thumbs].slice(0, 6);
  const bigSrc = new Set(big.map((b) => b.src));
  const large = rest.filter((p) => bigSrc.has(p.src));
  const small = rest.filter((p) => !bigSrc.has(p.src));
  const staggered = large.length === 2;
  return (
    <>
      <Board marks={marks} tone={tone}>
        <div className={`${styles.split} ${flip ? styles.splitFlip : ''}`}>
          <div className={styles.splitHead}>
            <h2 className={`${styles.splitTitle} ${display(tone)}`}>
              {title.map((l, i) => (
                <span key={l} className={i % 2 ? styles.italic : undefined}>
                  {l}
                </span>
              ))}
            </h2>
            <div className={styles.splitNote}>
              {kicker && <span className={`t-label ${styles.splitKicker}`}>{kicker}</span>}
              <p className={`t-body ${styles.splitCaption}`}>{text}</p>
            </div>
          </div>
          <Photo photo={photo} className={styles.splitPhoto} />
        </div>
      </Board>
      {rest.length > 0 && (
        <Board marks={{ topLeft: marks?.topLeft, topRight: marks?.topRight, signature: marks?.signature }} tone={tone}>
          {staggered ? (
            <div className={styles.stagger}>
              <div className={`${styles.sRow} ${styles.sRowLow}`}>
                <Photo photo={large[0]} className={`${styles.gPhoto} ${styles.sBig}`} />
                <div className={styles.sSmalls} style={{ width: '30%' }}>
                  {small.slice(0, 1).map((t) => (
                    <Photo key={t.src} photo={t} className={styles.gPhoto} />
                  ))}
                </div>
              </div>
              <div className={`${styles.sRow} ${styles.sRowHigh}`}>
                <div className={`${styles.sSmalls} ${styles.sColumn}`} style={{ width: '28%' }}>
                  {small.slice(1).map((t) => (
                    <Photo key={t.src} photo={t} className={styles.gPhoto} />
                  ))}
                </div>
                <Photo photo={large[1]} className={`${styles.gPhoto} ${styles.sBig}`} />
              </div>
            </div>
          ) : (
          <div className={styles.gallery}>
            {rowsOf(rest).map((row) => (
              <div key={row[0].src} className={styles.gRow}>
                {row.map((t) => (
                  <div key={t.src} className={styles.gBox} style={{ flexGrow: imageRatio(t.src) * 100 }}>
                    <Photo photo={t} className={styles.gPhoto} />
                  </div>
                ))}
              </div>
            ))}
          </div>
          )}
        </Board>
      )}
    </>
  );
}

/* ------------------------------------------------------------------ 6 -- */

export type TitleBehindProps = Base & {
  /** Giant headline, set behind the photo. */
  word: string;
  /** Centred photo laid over the headline's foot. */
  photo: PhotoData;
  /** Left column: a short paragraph. */
  text: string;
  /** Right column: a short list (materials, rooms…). */
  list?: string[];
  /** Small labels over the two columns. */
  kicker?: string;
  listLabel?: string;
};

/** A giant headline with a centred photo laid over its lower half, and
 *  small text columns either side of the photo. */
export function TitleBehind({ marks, tone = 'paper', word, photo, text, list, kicker, listLabel }: TitleBehindProps) {
  const upper = word.toUpperCase();
  return (
    <Board variant="flush" marks={marks} tone={tone}>
      <div className={styles.behind} style={fit(upper, 1200, 260, 0.66, 22)}>
        <h2 className={`${styles.behindWord} ${display(tone)}`}>
          {upper}
        </h2>
        <div className={styles.behindRow}>
          <div className={styles.behindCol}>
            {kicker && <span className={`t-label ${styles.kicker}`}>{kicker}</span>}
            <p className="t-body">{text}</p>
          </div>
          <Photo photo={photo} className={styles.behindPhoto} />
          <div className={`${styles.behindCol} ${styles.behindRight}`}>
            {listLabel && <span className={`t-label ${styles.kicker}`}>{listLabel}</span>}
            {list && (
              <ul className={styles.list}>
                {list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </Board>
  );
}

/* ------------------------------------------------------------------ 7 -- */

export type StatementBlockProps = Base & {
  /** The statement, set large. */
  statement: string;
  /** Body paragraph under it. */
  text?: string;
  /** Small photo, top of the first column. */
  photo: PhotoData;
  /** Short list (materials, services, rooms). */
  list: string[];
  listLabel?: string;
  /** Facts in small ruled rows under the small photo. */
  facts?: Fact[];
  /** Photo inside the colour block. */
  feature: PhotoData;
  /** The colour block's theme: 'deep' or 'accent' for the project's own. */
  block?: ThemeName;
  /** Put the colour block on the left. */
  flip?: boolean;
};

/** Three parts: a small photo over a few facts, a statement with a list,
 *  and a full-height block of the project's colour holding a photo. */
export function StatementBlock({ marks, tone = 'paper', statement, text, photo, list, listLabel, facts, feature, block = 'deep', flip }: StatementBlockProps) {
  return (
    <Board variant="flush" tone={tone}>
      <div className={`${styles.statement} ${flip ? styles.statementFlip : ''}`}>
        <div className={styles.stmtSmall}>
          <Corners marks={marks && { topLeft: marks.topLeft }} />
          <Photo photo={photo} className={styles.stmtPhoto} />
          {facts && facts.length > 0 && (
            <dl className={styles.stmtFacts}>
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="t-label">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <div className={styles.stmtText}>
          <Corners marks={marks && { topRight: marks.topRight, signature: marks.signature }} />
          <p className={styles.stmtLead}>{statement}</p>
          {text && <p className="t-body">{text}</p>}
          <div className={styles.stmtList}>
            {listLabel && <span className={`t-label ${styles.kicker}`}>{listLabel}</span>}
            <ul className={styles.list}>
              {list.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className={`theme-${block} ${styles.stmtBlock}`}>
          <Photo photo={feature} className={styles.stmtFeature} />
        </div>
      </div>
    </Board>
  );
}

/* ------------------------------------------------------------------ 8 -- */

export type StackedNameProps = Base & {
  /** Words of the name, one per line (3 or 4 lines read best). */
  lines: string[];
  /** Set as the last line of the stack, e.g. "2026". */
  year?: string;
  /** Small inset photo beside the first lines. */
  inset?: PhotoData;
  /** Tall photo at the right. */
  photo: PhotoData;
  /** Short list at the foot (rooms, materials). */
  list?: string[];
  /** Small italic text at the foot, left. */
  note?: string;
};

/** A giant light serif name stacked over three or four lines with the year,
 *  a small inset photo, a short list and a tall photo at the right. */
export function StackedName({ marks, tone = 'paper', lines, year, inset, photo, list, note }: StackedNameProps) {
  const all = year ? [...lines, year] : lines;
  // The third line is indented about two letters; count that in its width.
  const widest = Math.max(...all.map((w, i) => w.length + (i % 4 === 2 ? 2 : 0)));
  return (
    <Board variant="flush" tone={tone}>
      <div className={styles.stacked}>
        <div className={styles.stackedText}>
          <Corners marks={marks} />
          <div className={styles.stackedHead}>
            <h2 className={`${styles.stack} ${display(tone)}`} style={fit('x'.repeat(widest), 540, 160, 0.46, 17)}>
              {all.map((w, i) => (
                <span key={`${w}${i}`} className={styles[`line${i % 4}`]}>
                  {w}
                </span>
              ))}
            </h2>
            {inset && <Photo photo={inset} className={styles.stackedInset} />}
          </div>
          <div className={styles.stackedFoot}>
            {note && <p className={`t-note ${styles.stackedNote}`}>{note}</p>}
            {list && list.length > 0 && (
              <ul className={styles.stackedList}>
                {list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <Photo photo={photo} className={styles.stackedPhoto} />
      </div>
    </Board>
  );
}

/** Up to three photos a row; four or five split into two rows (2+2, 3+2).
 *  Each row stands at one height, every photo whole. */
function rowsOf<T>(items: T[]): T[][] {
  if (items.length <= 3) return [items];
  const first = Math.ceil(items.length / 2);
  return [items.slice(0, first), items.slice(first)];
}
