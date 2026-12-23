'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import styles from './WorksGrid.module.css';

export type IndexItem = {
  href?: string;
  name: string;
  meta: string;
  year?: string;
  /** One sentence about the project, shown under the preview. */
  summary?: string;
  cover: { src: string; alt: string; position?: string };
  /** The project's other rooms: large files for the preview, small for the strip. */
  rooms: { src: string; small: string }[];
  /** Mostly upright photos: the preview shows two side by side. */
  portrait?: boolean;
};

const fit = (position?: string): CSSProperties => ({ objectPosition: position });

/** Selected Works browser: a large preview on the left, the project list on
 *  the right. Pointing at a row (hover, tap, click or the arrow keys) shows
 *  that project in the preview and it stays there; it never leaves the page. The project opens
 *  from the "View project" button, the preview photo itself, the arrow at the
 *  end of each row, or a double click on a row. The strip under the preview
 *  steps through the project's rooms. Used for every Selected Works group. */
export default function WorksIndex({ items, label }: { items: IndexItem[]; label?: string }) {
  const router = useRouter();
  const [selected, setSelected] = useState(0);
  const [photo, setPhoto] = useState(0);
  const rows = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const shown = selected;
  const item = items[shown];
  const gallery = [{ src: item.cover.src, small: item.cover.src, position: item.cover.position }, ...item.rooms];

  // A new project in the preview starts on its cover.
  useEffect(() => setPhoto(0), [shown]);

  const open = (i: number) => { const href = items[i].href; if (href) router.push(href); };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (step) {
      e.preventDefault();
      const next = (i + step + items.length) % items.length;
      rows.current[next]?.focus();
    }
  };

  const current = gallery[Math.min(photo, gallery.length - 1)];
  // Upright photos go in pairs: the one chosen and the next, each half the width.
  const pairOf = (it: IndexItem, list: { src: string; position?: string }[], k: number) =>
    it.portrait && list.length > 1 ? [list[k], list[(k + 1) % list.length]] : [list[k]];
  const frame = (shots: { src: string; position?: string }[], alt: string) =>
    shots.length === 2 ? (
      <span className={styles.pair}>
        {shots.map((g, j) => <img key={g.src} src={g.src} alt={j === 0 ? alt : ''} style={fit(g.position)} decoding="async" />)}
      </span>
    ) : null;
  const picture = (
    <>
      {items.map((it, i) =>
        it.portrait && it.rooms.length > 0 ? (
          <span key={it.cover.src} className={`${styles.layer} ${i === shown && photo === 0 ? styles.on : ''}`}>
            {frame(pairOf(it, [it.cover, ...it.rooms], 0), i === shown ? it.cover.alt : '')}
          </span>
        ) : (
          <img
            key={it.cover.src}
            src={it.cover.src}
            alt={i === shown ? it.cover.alt : ''}
            style={fit(it.cover.position)}
            className={`${styles.layer} ${i === shown && photo === 0 ? styles.on : ''}`}
            loading={i === 0 ? undefined : 'lazy'}
            decoding="async"
          />
        ),
      )}
      {photo > 0 && (item.portrait ? (
        <span key={current.src} className={`${styles.layer} ${styles.on} ${styles.fadeIn}`}>
          {frame(pairOf(item, gallery, photo), `${item.name}, photo ${photo + 1}`)}
        </span>
      ) : (
        <img key={current.src} src={current.src} alt={`${item.name}, photo ${photo + 1}`} className={`${styles.layer} ${styles.on} ${styles.fadeIn}`} decoding="async" />
      ))}
      {item.href && <span className={`t-label ${styles.stageHint}`} aria-hidden="true">Open project →</span>}
    </>
  );

  return (
    <div className={styles.browser}>
      <div className={styles.stage} ref={stage}>
        {item.href ? (
          <Link href={item.href} className={styles.stageImage} tabIndex={-1} aria-hidden="true">{picture}</Link>
        ) : (
          <div className={styles.stageImage}>{picture}</div>
        )}

        {gallery.length > 1 && (
          <div className={styles.strip} role="group" aria-label={`Photos of ${item.name}`}>
            {gallery.map((g, k) => (
              <button
                key={g.src}
                type="button"
                className={styles.stripButton}
                aria-label={`Photo ${k + 1} of ${gallery.length}`}
                aria-pressed={k === photo}
                onClick={() => setPhoto(k)}
                onMouseEnter={() => setPhoto(k)}
              >
                <img src={g.small} alt="" style={fit('position' in g ? g.position : undefined)} loading="lazy" decoding="async" />
              </button>
            ))}
            <span className={`t-note ${styles.count}`} aria-hidden="true">{photo + 1} / {gallery.length}</span>
          </div>
        )}

        <div className={styles.caption} aria-live="polite">
          <div className={styles.captionText}>
            <h3 className={styles.stageName}>{item.name}</h3>
            <p className={`t-note ${styles.sub}`}>{[item.meta, item.year].filter(Boolean).join(' · ')}</p>
            {item.summary && <p className={styles.summary}>{item.summary}</p>}
          </div>
          {item.href && (
            <Link href={item.href} className={styles.cta}>
              View project <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      </div>

      <ol className={styles.list} aria-label={label ?? 'Projects'}>
        {items.map((it, i) => (
          <li key={it.name} className={`${styles.item} ${i === shown ? styles.here : ''}`}>
            <button
              ref={(el) => { rows.current[i] = el; }}
              type="button"
              className={styles.row}
              aria-pressed={i === selected}
              aria-label={`${it.name}, ${it.meta}. Show in preview`}
              onClick={() => {
                setSelected(i);
                // On phones the preview sits above the list: bring it into view
                if (window.matchMedia('(max-width: 860px)').matches) stage.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              onMouseEnter={() => setSelected(i)}
              onFocus={() => setSelected(i)}
              onDoubleClick={() => open(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <span className={styles.num} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <img src={it.cover.src} alt="" style={fit(it.cover.position)} className={styles.rowThumb} loading="lazy" decoding="async" />
              <span className={styles.rowText}>
                <span className="t-label">{it.name}</span>
                <span className={`t-note ${styles.sub}`}>{it.meta}</span>
              </span>
            </button>
            {it.href && (
              <Link href={it.href} className={styles.rowOpen} aria-label={`Open ${it.name}`} title={`Open ${it.name}`}>
                <span aria-hidden="true">→</span>
              </Link>
            )}
          </li>
        ))}
      </ol>
      {/* Warm the cache for the rooms of the project in view */}
      <div hidden>{item.rooms.map((r) => <link key={r.src} rel="preload" as="image" href={r.src} />)}</div>
    </div>
  );
}
