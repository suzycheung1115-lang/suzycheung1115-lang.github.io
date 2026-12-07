import type { ReactNode } from 'react';
import type { Photo as PhotoData } from '@/content/types';
import Board from './Board';
import Photo from './Photo';
import styles from './HeroImage.module.css';

type Props = {
  photo: PhotoData;
  /** Small line across the top */
  top?: ReactNode;
  /** Centered block: put the page's <h1> here or in `top` */
  center?: ReactNode;
  bottomLeft?: string;
  bottomRight?: string;
  /** 'flat' darkens evenly; 'edges' darkens top and bottom only */
  shade?: 'flat' | 'edges';
  height?: number;
};

/** Full-width photo, edge to edge of its board, with white type (theme-photo) laid over it. */
export default function HeroImage({ photo, top, center, bottomLeft, bottomRight, shade = 'flat', height = 720 }: Props) {
  return (
    <Board variant="flush" reveal={false}>
      <div className={`theme-photo ${styles.hero}`} style={{ height: `min(${height}px, 82vh)` }}>
        <Photo photo={photo} eager />
        <div className={`${styles.shade} ${styles[shade]}`} aria-hidden="true" />
        {top && <div className={styles.top}>{top}</div>}
        {center && <div className={styles.center}>{center}</div>}
        {bottomLeft && <span className={`t-label ${styles.bl}`}>{bottomLeft}</span>}
        {bottomRight && <span className={`t-label ${styles.br}`}>{bottomRight}</span>}
      </div>
    </Board>
  );
}
