import type { Section } from '@/content/types';
import Collage from './Collage';
import { DetailGrid, MaterialCollage, MaterialList } from './Materials';
import { PaletteSection } from './Palettes';
import { Overview, Room, Scatter, Story } from './ProjectStory';

/** Renders a project's sections in order, each as its matching board. */
export default function ProjectSections({ sections }: { sections: Section[] }) {
  // The palette displays can draw on the page's material samples and its opening lede
  const materials = sections.find((s) => s.type === 'materials')?.items;
  const lede = sections.find((s) => s.type === 'overview')?.lede;
  return (
    <>
      {sections.map((s, i) => {
        switch (s.type) {
          case 'collage':
            return <Collage key={i} marks={s.marks} height={s.height} items={s.items} />;
          case 'palette':
            return <PaletteSection key={i} id="palette" display={s} marks={s.marks} heading={s.heading} intro={s.intro} swatches={s.swatches} photo={s.photo} materials={materials} text={lede} />;
          case 'materials':
            if (s.style === 'collage')
              return <MaterialCollage key={i} marks={s.marks} heading={s.heading} intro={s.intro} items={s.items} concept={s.concept} flip={s.flip} />;
            return <MaterialList key={i} marks={s.marks} heading={s.heading} intro={s.intro} items={s.items} />;
          case 'details':
            return <DetailGrid key={i} marks={s.marks} heading={s.heading} intro={s.intro} feature={s.feature} items={s.items} />;
          case 'overview':
            return <Overview key={i} marks={s.marks} lede={s.lede} body={s.body} facts={s.facts} />;
          case 'room':
            return <Room key={i} marks={s.marks} label={s.label} caption={s.caption} photos={s.photos} layout={s.layout} />;
          case 'story':
            return <Story key={i} marks={s.marks} text={s.text} tone={s.tone} />;
          case 'scatter':
            return <Scatter key={i} marks={s.marks} heading={s.heading} sub={s.sub} text={s.text} items={s.items} />;
        }
      })}
    </>
  );
}
