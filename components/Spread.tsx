import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Spread as SpreadData } from '@/content/types';
import Board from './Board';
import Photo from './Photo';
import styles from './Spread.module.css';

/** Link to the project, in the text colour of the theme around it. */
function More({ href }: { href: string }) {
  return (
    <Link href={href} className={styles.more}>
      View project →
    </Link>
  );
}

/** A magazine-style spread on the home page. */
export default function Spread({ spread, id }: { spread: SpreadData; id?: string }) {
  const s = spread;
  let body: ReactNode;

  switch (s.kind) {
    case 'cover':
      body = (
        <div className={`theme-photo ${styles.cover}`}>
          <Photo photo={s.photo} eager className={styles.bg} />
          <div className={styles.coverShade} aria-hidden="true" />
          <span className={`t-label ${styles.coverKicker}`}>{s.kicker}</span>
          <div className={styles.coverInsets}>
            {s.insets.map((p, i) => (
              <Photo key={p.src} photo={p} eager className={`${styles.print} ${styles[`coverInset${i}`]}`} />
            ))}
          </div>
          <div className={styles.coverFoot}>
            <h1 className={styles.coverTitle}>{s.title}</h1>
            <p className={styles.coverLine}>{s.line}</p>
          </div>
        </div>
      );
      break;

    case 'statement':
      body = (
        <div className={styles.statement}>
          <p className={styles.statementText}>
            {s.lines.map((l) => (
              <span key={l.text} className={styles[l.style ?? 'plain']}>
                {l.text}{' '}
              </span>
            ))}
          </p>
          {s.photos.map((p, i) => (
            <Photo key={p.src} photo={p} className={`${styles.statementPhoto} ${styles[`sp${i}`]}`} />
          ))}
        </div>
      );
      break;

    case 'split': {
      body = (
        <div className={`${styles.split} ${s.side === 'right' ? styles.splitFlip : ''}`}>
          <div className={`theme-${s.theme} ${styles.panel}`}>
            <span className={styles.meta}>{s.meta}</span>
            <h2 className={styles.splitName}>{s.name}</h2>
            <p className={styles.splitText}>{s.text}</p>
            <More href={s.href} />
          </div>
          <div className={styles.splitPhoto}>
            <Photo photo={s.photo} />
          </div>
          <Photo photo={s.inset} className={`${styles.print} ${styles.seam}`} />
        </div>
      );
      break;
    }

    case 'backdrop':
      body = (
        <div className={styles.backdrop}>
          <Photo photo={s.photo} className={styles.bg} />
          <div className={styles.backdropShade} aria-hidden="true" />
          <span className={`${styles.meta} ${styles.backdropMeta}`}>{s.meta}</span>
          <h2 className={styles.backdropName} style={{ fontSize: `min(${Math.round(1240 / (s.name.length * 0.68))}px, ${(1240 / (s.name.length * 0.68) / 13.6).toFixed(2)}vw)` }}>
            {s.name.toUpperCase()}
          </h2>
          <div className={styles.backdropInsets}>
            {s.insets.map((p) => (
              <Photo key={p.src} photo={p} className={styles.print} />
            ))}
          </div>
          <div className={styles.backdropFoot}>
            <p className={styles.backdropText}>{s.text}</p>
            <More href={s.href} />
          </div>
        </div>
      );
      break;

    case 'vertical':
      body = (
        <div className={styles.vertical}>
          <h2 className={styles.verticalName}>{s.name.toUpperCase()}</h2>
          <Photo photo={s.photos[0]} className={styles.vMain} />
          {s.photos[1] && <Photo photo={s.photos[1]} className={`${styles.print} ${styles.vSecond}`} />}
          <div className={styles.vText}>
            <span className={styles.meta}>{s.meta}</span>
            <p className={styles.vLede}>{s.text}</p>
            <ul className={styles.dots} aria-hidden="true">
              {s.colors.map((c) => (
                <li key={c} style={{ background: c }} />
              ))}
            </ul>
            <More href={s.href} />
          </div>
        </div>
      );
      break;

    case 'mosaic':
      body = (
        <div className={styles.mosaic}>
          <div className={styles.mosaicHead}>
            <h2 className={styles.mosaicTitle}>{s.heading}</h2>
            <p className="t-note">{s.text}</p>
          </div>
          <div className={styles.tiles}>
            {s.items.map((m, i) => (
              <figure key={m.name} className={styles.tile}>
                <Photo photo={m.photo} />
                <figcaption className={styles.tileName}>{m.name}</figcaption>
                {s.colors[i] && (
                  <span className={styles.chip} style={{ background: s.colors[i].hex }} title={`${s.colors[i].name} ${s.colors[i].hex}`} aria-hidden="true" />
                )}
              </figure>
            ))}
          </div>
        </div>
      );
      break;
  }

  return (
    <Board id={id} variant={s.kind === 'statement' || s.kind === 'mosaic' || s.kind === 'vertical' ? 'padded' : 'flush'} reveal={s.kind !== 'cover'}>
      {body}
    </Board>
  );
}
