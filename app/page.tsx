import About from '@/components/About';
import Spread from '@/components/Spread';
import WorksGrid from '@/components/WorksGrid';
import { aboutYan, spreads as s } from '@/content/home';
import { projects } from '@/content/projects';

export default function Home() {
  return (
    <>
      <Spread spread={s.cover} />
      <Spread spread={s.statement} />
      <Spread spread={s.sunnySide} />
      <Spread spread={s.warmShadow} />
      <WorksGrid projects={projects.filter((p) => p.category !== 'Design Studies')} year="2026" />
      <Spread spread={s.stoneAndWater} />
      <Spread spread={s.quietWalnut} />
      <Spread spread={s.gardenLight} />
      <Spread spread={s.materials} />
      <WorksGrid projects={projects.filter((p) => p.category === 'Design Studies')} />
      <Spread spread={s.smartPrefab} />
      <Spread spread={s.pathways} />
      <Spread spread={s.sharedResidence} />
      <Spread spread={s.boxedBeam} />
      <About id="about" {...aboutYan} />
    </>
  );
}
