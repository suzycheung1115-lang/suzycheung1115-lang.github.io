import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Spread as SpreadData } from '@/content/types';
import Board from './Board';
import Photo from './Photo';
import { imageRatio } from './imageRatio';
import TileWall from './TileWall';
import styles from './Spread.module.css';

/** The button to the project: outlined, 48px tall, in the text colour of
 *  the theme around it. */
function More({ href, name }: { href: string; name: string }) {
  return (
    <Link href={href} className={styles.more} aria-label={`View project: ${name}`}>
      View project <span aria-hidden="true">→</span>
    </Link>
  );
}

/** Makes a spread's big photo or name open the project too. It is skipped
 *  by the keyboard and screen readers, which use the button. */
function Go({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <Link href={href} tabIndex={-1} aria-hidden="true" className={[styles.go, className].filter(Boolean).join(' ')}>
      {children}
    </Link>
  );
}

/** A magazine-style spread on the home page. */
export default function Spread({ spread, id }: { spread: SpreadData; id?: string }) {
  const s = spread;
  let body: ReactNode;

  switch (s.kind) {
    case 'cover':
      if (s.tiles) {
        body = <TileWall title={s.title} kicker={s.kicker} line={s.line} label={s.tiles === 'centre' ? 'centre' : 'corner'} />;
        break;
      }
      // One photo only: shown whole at its own shape, never cropped.
      if (!s.insets?.length) {
        body = (
          <div className={styles.coverWhole}>
            <div className={`theme-photo ${styles.coverWholePhoto}`}>
              <Photo photo={s.photo} eager className={styles.coverWholeImg} />
              <div className={styles.coverShade} aria-hidden="true" />
              <span className={`t-label ${styles.coverKicker}`}>{s.kicker}</span>
              <div className={styles.coverFoot}>
                <h1 className={styles.coverTitle}>{s.title}</h1>
              </div>
            </div>
            <p className={`${styles.coverLine} ${styles.coverWholeLine}`}>{s.line}</p>
          </div>
        );
        break;
      }
      body = (
        <div className={styles.coverGrid}>
          <div className={`theme-photo ${styles.cover}`}>
            <Photo photo={s.photo} eager className={styles.bg} />
            <div className={styles.coverShade} aria-hidden="true" />
            <span className={`t-label ${styles.coverKicker}`}>{s.kicker}</span>
            <div className={styles.coverFoot}>
              <h1 className={styles.coverTitle}>{s.title}</h1>
            </div>
          </div>
          <div className={styles.coverSide}>
            {s.insets.map((p) => (
              <Photo key={p.src} photo={p} eager className={styles.coverSidePhoto} />
            ))}
            <p className={styles.coverLine}>{s.line}</p>
          </div>
        </div>
      );
      break;

    case 'statement': {
      // First photo large beside the text; the rest in one strip below,
      // all at one height. Every photo is shown whole.
      const [feature, ...strip] = s.photos;
      body = (
        <div className={styles.statement}>
          <div className={styles.statementTop}>
            <p className={styles.statementText}>
              {s.lines.map((l) => (
                <span key={l.text} className={styles[l.style ?? 'plain']}>
                  {l.text}{' '}
                </span>
              ))}
            </p>
            {feature && <Photo photo={feature} className={styles.statementPhoto} />}
          </div>
          {strip.length > 0 && (
            <div className={styles.statementStrip}>
              {strip.map((p) => (
                <div key={p.src} className={styles.statementBox} style={{ flexGrow: imageRatio(p.src) * 100 }}>
                  <Photo photo={p} className={styles.statementPhoto} />
                </div>
              ))}
            </div>
          )}
        </div>
      );
      break;
    }

    case 'split': {
      body = (
        <div className={`${styles.split} ${s.side === 'right' ? styles.splitFlip : ''}`}>
          <div className={`theme-${s.theme} ${styles.panel}`}>
            <div className={styles.panelTop}>
              <span className={styles.meta}>{s.meta}</span>
              <Photo photo={s.inset} className={styles.panelPhoto} />
            </div>
            <h2 className={styles.splitName}><Go href={s.href}>{s.name}</Go></h2>
            <p className={styles.splitText}>{s.text}</p>
            <More href={s.href} name={s.name} />
          </div>
          <Go href={s.href} className={styles.splitPhoto}>
            <Photo photo={s.photo} />
            <span className={`t-label ${styles.goHint}`}>Open project →</span>
          </Go>
        </div>
      );
      break;
    }

    case 'backdrop':
      body = (
        <>
          <Go href={s.href} className={styles.backdrop}>
            <Photo photo={s.photo} className={styles.bg} />
            <div className={styles.backdropShade} aria-hidden="true" />
            <span className={`${styles.meta} ${styles.backdropMeta}`}>{s.meta}</span>
            <h2 className={styles.backdropName} style={{ fontSize: `min(${Math.round(1240 / (s.name.length * 0.68))}px, ${(1240 / (s.name.length * 0.68) / 13.6).toFixed(2)}vw)` }}>
              {s.name.toUpperCase()}
            </h2>
            <span className={`t-label ${styles.goHint}`}>Open project →</span>
          </Go>
          <div className={styles.backdropRow}>
            <div className={styles.backdropFoot}>
              <p className={styles.backdropText}>{s.text}</p>
              <More href={s.href} name={s.name} />
            </div>
            {s.insets.map((p) => (
              <div key={p.src} className={styles.backdropPhotoBox} style={{ flexGrow: imageRatio(p.src) * 100 }}>
                <Photo photo={p} className={styles.backdropPhoto} />
              </div>
            ))}
          </div>
        </>
      );
      break;

    case 'vertical':
      body = (
        <div className={styles.vertical}>
          <h2 className={styles.verticalName}><Go href={s.href}>{s.name.toUpperCase()}</Go></h2>
          <Go href={s.href} className={styles.vMain}>
            <Photo photo={s.photos[0]} />
            <span className={`t-label ${styles.goHint}`}>Open project →</span>
          </Go>
          <div className={styles.vText}>
            <span className={styles.meta}>{s.meta}</span>
            <p className={styles.vLede}>{s.text}</p>
            <ul className={styles.dots} aria-hidden="true">
              {s.colors.map((c) => (
                <li key={c} style={{ background: c }} />
              ))}
            </ul>
            <More href={s.href} name={s.name} />
            {s.photos[1] && <Photo photo={s.photos[1]} className={styles.vSecond} />}
          </div>
        </div>
      );
      break;

    case 'mosaic':
      body = (
        <div className={styles.mosaic}>
          <div className={styles.mosaicHead}>
            <h2 className={styles.mosaicTitle}>{s.heading}</h2>
            <div className={styles.mosaicAside}>
              <p className="t-note">{s.text}</p>
              {/* The colours sampled from the first tiles: flat squares on the
                  paper, no border, named beneath */}
              <ul className={styles.chips}>
                {s.colors.map((c) => (
                  <li key={c.hex}>
                    <span className={styles.chip} style={{ background: c.hex }} aria-hidden="true" />
                    <span className={styles.chipName}>{c.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className={styles.tiles}>
            {s.items.map((m) => (
              <figure key={m.name} className={styles.tile}>
                <Photo photo={m.photo} />
                <figcaption className={styles.tileName}>{m.name}</figcaption>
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
