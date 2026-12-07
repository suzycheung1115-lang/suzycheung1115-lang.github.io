import type { ReactNode } from 'react';
import type { BoardMarks } from '@/content/types';
import styles from './Board.module.css';

type Props = {
  marks?: BoardMarks;
  id?: string;
  /** 'padded' for flowing content, 'flush' when children place themselves, 'frame' for a hero photo. */
  variant?: 'padded' | 'flush' | 'frame';
  reveal?: boolean;
  /** 'deep' and 'accent' colour the panel with the project's tones. */
  tone?: 'paper' | 'deep' | 'accent';
  children: ReactNode;
};

/** The pale paper panel every section sits on, with labels in its corners. */
export default function Board({ marks, id, variant = 'padded', reveal = true, tone = 'paper', children }: Props) {
  return (
    <section id={id} className={[styles.board, styles[variant], tone !== 'paper' && styles[tone], reveal && 'reveal'].filter(Boolean).join(' ')}>
      {marks?.topLeft && <span className={`t-label ${styles.topLeft}`}>{marks.topLeft}</span>}
      {marks?.topRight && <span className={`t-label ${styles.topRight}`}>{marks.topRight}</span>}
      {marks?.signature && <span className={`t-note ${styles.signature}`}>{marks.signature}</span>}
      {children}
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
