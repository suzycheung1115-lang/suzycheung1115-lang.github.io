import Link from 'next/link';
import type { Project } from '@/content/types';
import { projectMeta } from '@/content/projects';
import Photo from './Photo';
import styles from './ProjectNav.module.css';

/** Back to all works, and on to the next project that has a page: a wide
 *  card with its photo, the whole of which opens it. */
export default function ProjectNav({ next }: { next?: Project }) {
  return (
    <nav aria-label="Projects" className={styles.nav}>
      <Link href="/#work" className={`t-label ${styles.link}`}>
        ← All works
      </Link>
      {next && (
        <Link href={`/works/${next.slug}/`} className={styles.next}>
          <span className={styles.nextPhoto}>
            <Photo photo={next.cover} alt="" />
          </span>
          <span className={styles.nextText}>
            <span className="t-label">Next project</span>
            <span className={styles.nextName}>{next.name}</span>
            <span className={`t-note ${styles.nextMeta}`}>{projectMeta(next)}</span>
          </span>
          <span className={styles.nextArrow} aria-hidden="true">→</span>
        </Link>
      )}
    </nav>
  );
}
