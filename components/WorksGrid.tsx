import Link from 'next/link';
import type { Project } from '@/content/types';
import { projectHref, projectMeta } from '@/content/projects';
import Board, { BoardIntro } from './Board';
import Photo from './Photo';
import styles from './WorksGrid.module.css';

type Props = { projects: Project[]; year?: string };

/** Selected Works, residential then commercial, each group on its own rows.
 *  Residential: a large card for the first project, thumbnails beside it.
 *  Commercial: large cards for the first two, the rest in a row below. */
export default function WorksGrid({ projects, year }: Props) {
  const built = projects.filter((p) => p.category !== 'Design Studies');
  const studies = projects.filter((p) => p.category === 'Design Studies' && p.listed !== false);
  const kinds = new Set(built.map((p) => p.category.toLowerCase()));
  const count = numberWord(built.length);
  const residential = projects.filter((p) => p.category === 'Residential');
  const commercial = projects.filter((p) => p.category === 'Commercial');
  const [featured, ...rest] = residential;
  const [c1, c2, ...cRest] = commercial;

  // Two boards, so each fits one page: residential, then commercial.
  return (
    <>
      {residential.length > 0 && (
        <Board id="work" marks={{ topLeft: 'Selected Works', topRight: year, signature: 'Yan' }}>
          <BoardIntro heading="Selected Works" intro={`${count} projects, ${[...kinds].join(' and ')}`} />
          <h3 className={`t-label ${styles.groupLabel}`}>Residential</h3>
          <div className={styles.split}>
            {featured && <FeaturedCard project={featured} />}
            <div className={styles.thumbs}>
              {rest.map((p) => (
                <Thumb key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </Board>
      )}
      {commercial.length > 0 && (
        <Board marks={{ topLeft: 'Selected Works', topRight: year, signature: 'Yan' }}>
          <h3 className={`t-label ${styles.groupLabel}`}>Commercial</h3>
          <div className={styles.pair}>
            {c1 && <FeaturedCard project={c1} />}
            {c2 && <FeaturedCard project={c2} />}
          </div>
          {cRest.length > 0 && (
            <div className={styles.row}>
              {cRest.map((p) => (
                <Thumb key={p.slug} project={p} wide />
              ))}
            </div>
          )}
        </Board>
      )}
      {studies.length > 0 && (
        <Board id="studies" marks={{ topLeft: 'Design Studies', topRight: 'Concept Design', signature: 'Yan' }}>
          <BoardIntro heading="Design Studies" intro="Concept designs in architecture, from housing and hotels to campus and structure" />
          <div className={styles.split}>
            <FeaturedCard project={studies[0]} />
            <div className={styles.thumbs}>
              {studies.slice(1).map((p) => (
                <Thumb key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </Board>
      )}
    </>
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

function Thumb({ project, wide }: { project: Project; wide?: boolean }) {
  const href = projectHref(project);
  const figure = (
    <figure className={styles.thumb}>
      <Photo photo={project.cover} className={wide ? styles.landscape : styles.square} />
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
