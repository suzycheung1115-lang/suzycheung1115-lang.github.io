import { projectMeta } from '@/content/projects';
import type { Fact, Project, Section } from '@/content/types';
import Collage from './Collage';
import { BandDetails, CroppedTitle, IndexGrid, SplitThumbs, StackedName, StatementBlock, StudioIntro, TitleBehind } from './Editorial';
import { DetailGrid, MaterialCollage, MaterialList } from './Materials';
import { PaletteSection } from './Palettes';
import { Overview, Room, RoomGroup, Scatter, Sheet } from './ProjectStory';

/** The project's facts: its overview's, or else built from its city,
 *  year, scope and type. */
export function projectFacts(project: Project): Fact[] {
  const overview = project.page?.sections.find((s) => s.type === 'overview');
  if (overview) return overview.facts;
  return [
    ...(project.city ? [{ label: 'Location', value: `${project.city}, California` }] : []),
    { label: 'Year', value: project.year },
    { label: 'Scope', value: project.scope },
    { label: 'Type', value: project.category },
  ];
}

/** Renders a project's sections in order, each as its matching board. The
 *  editorial boards fill fields they leave out from `project` (see the
 *  editorial section types in content/types.ts). */
export default function ProjectSections({ project, sections }: { project: Project; sections: Section[] }) {
  // The palette displays can draw on the page's material samples and its opening lede
  const materials = sections.find((s) => s.type === 'materials')?.items;
  const lede = sections.find((s) => s.type === 'overview')?.lede;
  const materialNames = materials?.map((m) => m.name);
  const facts = projectFacts(project);
  const meta = [projectMeta(project), project.year].filter(Boolean).join(' · ');
  return (
    <>
      {sections.map((s, i) => {
        // A text-only overview joins the room board after it, so no board is words alone
        const prev = sections[i - 1];
        const intro = prev?.type === 'overview' && !prev.plan ? prev : undefined;
        if (s.type === 'overview' && !s.plan && sections[i + 1]?.type === 'room') return null;
        switch (s.type) {
          case 'sheet':
            return <Sheet key={i} marks={s.marks} photo={s.photo} />;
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
            return <Overview key={i} marks={s.marks} lede={s.lede} body={s.body} facts={s.facts} plan={s.plan} />;
          case 'room':
            return <Room key={i} marks={s.marks} label={s.label} caption={s.caption} photos={s.photos} layout={s.layout} tone={s.tone} axo={s.axo} intro={intro && { lede: intro.lede, body: intro.body, facts: intro.facts }} />;
          case 'rooms':
            return <RoomGroup key={i} marks={s.marks} rooms={s.rooms} tone={s.tone} />;
          case 'scatter':
            return <Scatter key={i} marks={s.marks} heading={s.heading} sub={s.sub} text={s.text} items={s.items} />;
          case 'intro':
            return <StudioIntro key={i} {...s} name={s.name ?? project.name} meta={s.meta ?? meta} />;
          case 'cropped':
            return <CroppedTitle key={i} {...s} word={s.word ?? project.name} facts={s.facts ?? facts} />;
          case 'index':
            return <IndexGrid key={i} {...s} />;
          case 'band':
            return <BandDetails key={i} {...s} facts={s.facts ?? facts} kicker={s.kicker ?? project.year} />;
          case 'split':
            return <SplitThumbs key={i} {...s} />;
          case 'behind':
            return <TitleBehind key={i} {...s} word={s.word ?? project.name} list={s.list ?? materialNames} listLabel={s.listLabel ?? (s.list ? undefined : 'Materials')} />;
          case 'statement':
            return <StatementBlock key={i} {...s} list={s.list ?? materialNames ?? []} listLabel={s.listLabel ?? (s.list ? undefined : 'Materials')} />;
          case 'stacked':
            return <StackedName key={i} {...s} lines={s.lines ?? project.name.split(' ')} year={s.year ?? project.year} />;
        }
      })}
    </>
  );
}
