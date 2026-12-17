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
      <WorksGrid projects={projects} year="2026" />
      <Spread spread={s.stoneAndWater} />
      <Spread spread={s.quietWalnut} />
      <Spread spread={s.gardenLight} />
      <Spread spread={s.materials} />
      <About id="about" {...aboutYan} />
    </>
  );
}
