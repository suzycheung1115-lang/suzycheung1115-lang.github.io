import About from '@/components/About';
import Spread from '@/components/Spread';
import WorksGrid from '@/components/WorksGrid';
import Recognition from '@/components/Recognition';
import JsonLd from '@/components/JsonLd';
import { worksLd } from '@/content/seo';
import { aboutYan, recognition, spreads as s } from '@/content/home';
import { projects } from '@/content/projects';

export default function Home() {
  return (
    <>
      <JsonLd data={worksLd()} />
      <Spread spread={s.cover} />
      <Spread spread={s.statement} />
      <Spread spread={s.sunnySide} />
      <Spread spread={s.warmShadow} />
      <WorksGrid projects={projects.filter((p) => p.category !== 'Design Studies')} year="2026" />
      <Spread spread={s.stoneAndWater} />
      <Spread spread={s.gardenLight} />
      <Spread spread={s.materials} />
      <WorksGrid projects={projects.filter((p) => p.category === 'Design Studies')} />
      <About id="about" {...aboutYan} />
      <Recognition groups={recognition} signature={aboutYan.name} />
    </>
  );
}
