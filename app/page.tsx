import Collage from '@/components/Collage';
import Spread from '@/components/Spread';
import WorksGrid from '@/components/WorksGrid';
import { about, spreads as s } from '@/content/home';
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
      <Spread spread={s.cocoaLounge} />
      <Spread spread={s.quietWalnut} />
      <Spread spread={s.gardenLight} />
      <Spread spread={s.materials} />
      <Collage id="about" marks={{ topLeft: 'About', topRight: 'Education', signature: 'Yan' }} {...about} />
    </>
  );
}
