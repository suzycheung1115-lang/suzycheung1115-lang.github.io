import type { CSSProperties, ReactNode } from 'react';
import type { BoardMarks, ThemeName } from '@/content/types';
import styles from './Board.module.css';

type Props = {
  marks?: BoardMarks;
  id?: string;
  /** 'padded' for flowing content, 'flush' when children place themselves
   *  (hero photos too: no paper frame round a photo). */
  variant?: 'padded' | 'flush';
  reveal?: boolean;
  /** The panel's theme (docs/themes.md). 'deep' and 'accent' use the project's tones. */
  tone?: ThemeName;
  /** Extra inline style, e.g. surface variables for a palette colour ground. */
  style?: CSSProperties;
  children: ReactNode;
};

/** The pale paper panel every section sits on, with labels in its corners. */
export default function Board({ marks, id, variant = 'padded', reveal = true, tone = 'paper', style, children }: Props) {
  return (
    <section id={id} className={[styles.board, styles[variant], `theme-${tone}`, reveal && 'reveal'].filter(Boolean).join(' ')} style={style}>
      {marks?.topLeft && <span className={`t-label ${styles.topLeft}`}>{marks.topLeft}</span>}
      {marks?.topRight && <span className={`t-label ${styles.topRight}`}>{marks.topRight}</span>}
      {marks?.signature && <span className={`t-note ${styles.signature}`}>{marks.signature}</span>}
      <div className={styles.fit} data-fit>
        {children}
      </div>
    </section>
  );
}

/** Centered heading and one-line intro at the top of a padded board. */
export function BoardIntro({ heading, intro }: { heading: string; intro?: string }) {
  return (
    <div className={styles.intro}>
      <h2 className="t-title">{heading}</h2>
      {intro && <p className="t-body">{intro}</p>}
    </div>
  );
}
