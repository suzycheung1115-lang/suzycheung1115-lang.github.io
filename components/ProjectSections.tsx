import type { Section } from '@/content/types';
import Collage from './Collage';
import { DetailGrid, MaterialList, Palette } from './Materials';
import { Overview, Room, Story } from './ProjectStory';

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
          case 'overview':
            return <Overview key={i} marks={s.marks} lede={s.lede} body={s.body} facts={s.facts} />;
          case 'room':
            return <Room key={i} marks={s.marks} label={s.label} caption={s.caption} photos={s.photos} layout={s.layout} />;
          case 'story':
            return <Story key={i} marks={s.marks} text={s.text} />;
        }
      })}
    </>
  );
}
