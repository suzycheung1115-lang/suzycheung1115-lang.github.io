import fs from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import type { Project } from '@/content/types';
import { projectHref, projectMeta } from '@/content/projects';
import Board, { BoardIntro } from './Board';
import Photo from './Photo';
import WorksIndex, { HoverRooms, type IndexItem } from './WorksIndex';
import styles from './WorksGrid.module.css';

/** Up to three other rooms of a project, from its photo folder, for the
 *  hover preview (small copies are written by `npm run tiles`). Drawings and
 *  study sheets are left out. */
function rooms(p: Project): IndexItem['rooms'] {
  const dir = path.join(process.cwd(), 'public', 'img', p.slug);
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir)
    .filter((f) => f.endsWith('.jpg') && !/(plan|axo|elevation|section|page-|-2\.jpg$)/.test(f))
    .map((f) => `/img/${p.slug}/${f}`)
    .filter((src) => src !== p.cover.src && fs.existsSync(path.join(process.cwd(), 'public', small(src))));
  const pick = files.length <= 3 ? files : [0, 1, 2].map((k) => files[Math.floor((k * files.length) / 3)]);
  return pick.map((src) => ({ src, small: small(src) }));
}
const small = (src: string) => '/tiles/' + src.replace(/^\/img\//, '').replace(/\.jpg$/, '').split('/').join('--') + '.jpg';
const indexItem = (p: Project): IndexItem => ({
  href: projectHref(p),
  name: p.name,
  meta: projectMeta(p),
  cover: { src: p.cover.src, position: p.cover.position },
  rooms: rooms(p),
});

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
          {featured && <WorksIndex items={[featured, ...rest].map(indexItem)} />}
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
          <WorksIndex items={studies.map(indexItem)} />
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
      <HoverRooms rooms={rooms(project)} large />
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
      <span className={styles.thumbFrame}>
        <Photo photo={project.cover} className={wide ? styles.landscape : styles.square} />
        <HoverRooms rooms={rooms(project)} />
      </span>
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
