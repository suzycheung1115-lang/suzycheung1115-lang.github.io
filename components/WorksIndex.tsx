'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import styles from './WorksGrid.module.css';

type Shot = { src: string; small: string; position?: string; tall?: boolean };

export type IndexItem = {
  href?: string;
  name: string;
  meta: string;
  year?: string;
  /** One sentence about the project, shown under the preview. */
  summary?: string;
  cover: { src: string; alt: string; position?: string; tall?: boolean };
  /** The project's other rooms: large files for the preview, small for the strip. */
  rooms: { src: string; small: string; tall?: boolean }[];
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
  const galleryOf = (it: IndexItem): Shot[] => [{ src: it.cover.src, small: it.cover.src, position: it.cover.position, tall: it.cover.tall }, ...it.rooms];
  const gallery = galleryOf(item);

  // A new project in the preview starts on its cover.
  useEffect(() => setPhoto(0), [shown]);
  // Keep the chosen thumbnail in view in the sideways strip, without moving the page.
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = strip.current, btn = row?.children[photo] as HTMLElement | undefined;
    if (row && btn) row.scrollTo({ left: btn.offsetLeft - row.offsetLeft - 40, behavior: 'smooth' });
  }, [photo, shown]);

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
  // A wide photo fills the preview. An upright one is shown whole: beside the
  // project's next upright photo when it has one, else alone on paper.
  const view = (list: Shot[], k: number, alt: string, cls: string, key: string) => {
    const g = list[k];
    if (!g.tall) return <img key={key} src={g.src} alt={alt} style={fit(g.position)} className={cls} decoding="async" />;
    const partner = list.find((x, j) => j !== k && x.tall && j > k) ?? list.find((x, j) => j !== k && x.tall);
    return (
      <span key={key} className={`${cls} ${styles.pair} ${partner ? '' : styles.single}`}>
        <img src={g.src} alt={alt} style={fit(g.position)} decoding="async" />
        {partner && <img src={partner.src} alt="" style={fit(partner.position)} decoding="async" />}
      </span>
    );
  };

  const picture = (
    <>
      {items.map((it, i) => view(galleryOf(it), 0, i === shown ? it.cover.alt : '', `${styles.layer} ${i === shown && photo === 0 ? styles.on : ''}`, it.cover.src))}
      {photo > 0 && view(gallery, Math.min(photo, gallery.length - 1), `${item.name}, photo ${photo + 1}`, `${styles.layer} ${styles.on} ${styles.fadeIn}`, `p-${current.src}`)}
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
            <div className={styles.stripRow} ref={strip}>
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
            </div>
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
      <div hidden>{item.rooms.slice(0, 3).map((r) => <link key={r.src} rel="preload" as="image" href={r.src} />)}</div>
    </div>
  );
}
