import Link from 'next/link';
import type { Project } from '@/content/types';
import styles from './ProjectNav.module.css';

/** Back to all works, and on to the next project that has a page. */
export default function ProjectNav({ next }: { next?: Project }) {
  return (
    <nav aria-label="Projects" className={styles.nav}>
      <Link href="/#work" className={`t-label ${styles.link}`}>
        ← All works
      </Link>
      {next && (
        <Link href={`/works/${next.slug}/`} className={`${styles.link} ${styles.next}`}>
          Next · {next.name} →
        </Link>
      )}
    </nav>
  );
}
