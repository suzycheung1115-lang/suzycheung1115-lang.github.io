'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import styles from './WorksGrid.module.css';

export type IndexItem = {
  href?: string;
  name: string;
  meta: string;
  cover: { src: string; position?: string };
  /** The project's other rooms: large files for the preview, small for the thumbnail. */
  rooms: { src: string; small: string }[];
};

const STEP_MS = 1100;

/** Steps through `count` frames while `on` is true, unless the visitor
 *  prefers reduced motion. Frame 0 is the cover. */
function useFrames(on: boolean, count: number) {
  const [frame, setFrame] = useState(0);
  useEffect(() => {
    setFrame(0);
    if (!on || count < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setFrame((f) => (f + 1) % count), STEP_MS);
    return () => window.clearInterval(t);
  }, [on, count]);
  return frame;
}

const cover = (c: IndexItem['cover']): CSSProperties => ({ objectPosition: c.position });

/** The large card beside the thumbnails is a preview: hovering (or tabbing
 *  to) a thumbnail shows that project there, stepping through its rooms;
 *  leaving the thumbnails brings back the featured project. */
export default function WorksIndex({ items }: { items: IndexItem[] }) {
  const [active, setActive] = useState<number | null>(null);
  const shown = active ?? 0;
  const item = items[shown];
  const frame = useFrames(active !== null, 1 + item.rooms.length);
  const room = frame > 0 ? item.rooms[frame - 1] : null;
  const leave = useRef<number | undefined>(undefined);

  const enter = (i: number) => { window.clearTimeout(leave.current); setActive(i); };
  const exit = () => { leave.current = window.setTimeout(() => setActive(null), 120); };

  const card = (
    <>
      {items.map((it, i) => (
        <img key={it.cover.src} src={it.cover.src} alt="" style={cover(it.cover)} className={`${styles.layer} ${i === shown ? styles.on : ''}`} loading={i === 0 ? undefined : 'lazy'} decoding="async" />
      ))}
      {room && <img key={room.src} src={room.src} alt="" className={`${styles.layer} ${styles.on} ${styles.fadeIn}`} decoding="async" />}
      <div className={styles.cardShade} aria-hidden="true" />
      <span className={styles.cardName}>{item.name.toUpperCase()}</span>
      <span className={`t-label ${styles.cardMeta}`}>{item.meta}</span>
      {item.href && <span className={`t-note ${styles.cardCta}`}>View project →</span>}
    </>
  );

  return (
    <div className={styles.split}>
      {item.href ? (
        <Link href={item.href} className={`theme-photo ${styles.card} ${styles.preview}`} aria-label={item.name}>{card}</Link>
      ) : (
        <div className={`theme-photo ${styles.card} ${styles.preview}`}>{card}</div>
      )}
      <div className={`${styles.thumbs} ${active !== null ? styles.dim : ''}`} onMouseLeave={exit}>
        {items.slice(1).map((it, k) => {
          const i = k + 1;
          const here = active === i;
          const small = here && room ? room.small : null;
          const figure = (
            <figure className={`${styles.thumb} ${here ? styles.here : ''}`}>
              <span className={styles.thumbFrame}>
                <img src={it.cover.src} alt="" style={cover(it.cover)} className={styles.square} loading="lazy" decoding="async" />
                {small && <img key={small} src={small} alt="" className={`${styles.layer} ${styles.on} ${styles.fadeIn}`} decoding="async" />}
              </span>
              <figcaption>
                <span className="t-label">{it.name}</span>
                <span className={`t-note ${styles.sub}`}>{it.meta}</span>
              </figcaption>
            </figure>
          );
          const events = { onMouseEnter: () => enter(i), onFocus: () => enter(i), onBlur: exit };
          return it.href ? (
            <Link key={it.name} href={it.href} className={styles.thumbLink} {...events}>{figure}</Link>
          ) : (
            <div key={it.name} {...events}>{figure}</div>
          );
        })}
      </div>
      {/* Warm the cache for the rooms of the project in view */}
      <div hidden>{item.rooms.map((r) => <link key={r.src} rel="preload" as="image" href={r.src} />)}</div>
    </div>
  );
}

/** A single card or thumbnail that steps through its project's rooms on hover. */
export function HoverRooms({ rooms, large }: { rooms: IndexItem['rooms']; large?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const host = ref.current?.closest('a');
    if (!host) return;
    const a = () => setOn(true), b = () => setOn(false);
    host.addEventListener('mouseenter', a); host.addEventListener('mouseleave', b);
    host.addEventListener('focus', a); host.addEventListener('blur', b);
    return () => { host.removeEventListener('mouseenter', a); host.removeEventListener('mouseleave', b); host.removeEventListener('focus', a); host.removeEventListener('blur', b); };
  }, []);
  const frame = useFrames(on, 1 + rooms.length);
  const room = frame > 0 ? rooms[frame - 1] : null;
  const src = room ? (large ? room.src : room.small) : null;
  return <span ref={ref} aria-hidden="true">{src && <img key={src} src={src} alt="" className={`${styles.layer} ${styles.on} ${styles.fadeIn}`} decoding="async" />}</span>;
}
