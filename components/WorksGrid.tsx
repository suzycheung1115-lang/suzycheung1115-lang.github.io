import fs from 'node:fs';
import path from 'node:path';
import type { CSSProperties } from 'react';
import type { Project } from '@/content/types';
import { projectHref, projectMeta } from '@/content/projects';
import Board, { BoardIntro } from './Board';
import { jpegSize } from './Photo';
import WorksIndex, { type IndexItem } from './WorksIndex';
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
/** True when most of the photos the browser shows are upright: the preview
 *  then shows them two at a time, side by side, instead of cropping them. */
function portrait(srcs: string[]) {
  const tall = srcs.filter((s) => { const d = jpegSize(s); return d ? d.height > d.width : false; }).length;
  return tall * 2 > srcs.length;
}
const indexItem = (p: Project): IndexItem => {
  const r = rooms(p);
  return {
    href: projectHref(p),
    name: p.name,
    meta: projectMeta(p),
    year: p.year,
    summary: p.summary,
    cover: { src: p.cover.src, alt: p.cover.alt, position: p.cover.position },
    rooms: r,
    portrait: portrait([p.cover.src, ...r.map((x) => x.src)]),
  };
};

/** Room for the browser: a narrower paper margin than other boards. */
const roomy = { '--board-pad-x': '64px' } as CSSProperties;

type Props = { projects: Project[]; year?: string };

/** Selected Works, residential then commercial, then the design studies,
 *  each group on its own board in the same browser (WorksIndex): a large
 *  preview beside the project list. */
export default function WorksGrid({ projects, year }: Props) {
  const built = projects.filter((p) => p.category !== 'Design Studies');
  const studies = projects.filter((p) => p.category === 'Design Studies' && p.listed !== false);
  const kinds = new Set(built.map((p) => p.category.toLowerCase()));
  const count = numberWord(built.length);
  const residential = projects.filter((p) => p.category === 'Residential');
  const commercial = projects.filter((p) => p.category === 'Commercial');

  return (
    <>
      {residential.length > 0 && (
        <Board id="work" marks={{ topLeft: 'Selected Works', topRight: year, signature: 'Yan' }} style={roomy}>
          <BoardIntro heading="Selected Works" intro={`${count} projects, ${[...kinds].join(' and ')}`} />
          <h3 className={`t-label ${styles.groupLabel}`}>Residential</h3>
          <WorksIndex items={residential.map(indexItem)} label="Residential projects" />
        </Board>
      )}
      {commercial.length > 0 && (
        <Board id="commercial" marks={{ topLeft: 'Selected Works', topRight: year, signature: 'Yan' }} style={roomy}>
          <h3 className={`t-label ${styles.groupLabel}`}>Commercial</h3>
          <WorksIndex items={commercial.map(indexItem)} label="Commercial projects" />
        </Board>
      )}
      {studies.length > 0 && (
        <Board id="studies" marks={{ topLeft: 'Design Studies', topRight: 'Concept Design', signature: 'Yan' }} style={roomy}>
          <BoardIntro heading="Design Studies" intro="Concept designs in architecture, from housing and hotels to campus and structure" />
          <WorksIndex items={studies.map(indexItem)} label="Design studies" />
        </Board>
      )}
    </>
  );
}

const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen'];
function numberWord(n: number) {
  const w = words[n] ?? String(n);
  return w[0].toUpperCase() + w.slice(1);
}
