import type { Section } from '@/content/types';
import Collage from './Collage';
import { DetailGrid, MaterialList, Palette } from './Materials';

/** Renders a project's sections in order, each as its matching board. */
export default function ProjectSections({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((s, i) => {
        switch (s.type) {
          case 'collage':
            return <Collage key={i} marks={s.marks} height={s.height} items={s.items} />;
          case 'palette':
            return <Palette key={i} marks={s.marks} heading={s.heading} intro={s.intro} swatches={s.swatches} photo={s.photo} />;
          case 'materials':
            return <MaterialList key={i} marks={s.marks} heading={s.heading} intro={s.intro} items={s.items} />;
          case 'details':
            return <DetailGrid key={i} marks={s.marks} heading={s.heading} intro={s.intro} feature={s.feature} items={s.items} />;
        }
      })}
    </>
  );
}
