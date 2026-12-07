import Link from 'next/link';
import type { Project } from '@/content/types';
import { projectHref, projectMeta } from '@/content/projects';
import Board, { BoardIntro } from './Board';
import Photo from './Photo';
import styles from './WorksGrid.module.css';

type Props = { projects: Project[]; year?: string };

/** Selected Works: a large card for the first project, thumbnails for the rest. */
export default function WorksGrid({ projects, year }: Props) {
  const [featured, ...rest] = projects;
  const kinds = new Set(projects.map((p) => p.category.toLowerCase()));
  const count = numberWord(projects.length);

  return (
    <Board id="work" marks={{ topLeft: 'Selected Works', topRight: year, signature: 'Yan' }}>
      <BoardIntro heading="Selected Works" intro={`${count} projects, ${[...kinds].join(' and ')}`} />
      <div className={styles.split}>
        {featured && <FeaturedCard project={featured} />}
        <div className={styles.thumbs}>
          {rest.map((p) => (
            <Thumb key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </Board>
  );
}

function FeaturedCard({ project }: { project: Project }) {
  const href = projectHref(project);
  const body = (
    <>
      <Photo photo={project.cover} alt="" />
      <div className={styles.cardShade} aria-hidden="true" />
      <span className={styles.cardName}>{project.name.toUpperCase()}</span>
      <span className={`t-label ${styles.cardMeta}`}>
        {projectMeta(project)}
      </span>
      {href && <span className={`t-note ${styles.cardCta}`}>View project →</span>}
    </>
  );
  return href ? (
    <Link href={href} className={`theme-photo ${styles.card}`}>
      {body}
    </Link>
  ) : (
    <div className={`theme-photo ${styles.card}`}>{body}</div>
  );
}

function Thumb({ project }: { project: Project }) {
  const href = projectHref(project);
  const figure = (
    <figure className={styles.thumb}>
      <Photo photo={project.cover} className={styles.square} />
      <figcaption>
        <span className="t-label">{project.name}</span>
        <span className={`t-note ${styles.sub}`}>
          {projectMeta(project)}
        </span>
      </figcaption>
    </figure>
  );
  return href ? <Link href={href} className={styles.thumbLink}>{figure}</Link> : figure;
}

const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen'];
function numberWord(n: number) {
  const w = words[n] ?? String(n);
  return w[0].toUpperCase() + w.slice(1);
}
