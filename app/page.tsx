import Collage from '@/components/Collage';
import HeroImage from '@/components/HeroImage';
import { SampleRow } from '@/components/Materials';
import WorksGrid from '@/components/WorksGrid';
import { about, commercial, samples, studio } from '@/content/home';
import { photos } from '@/content/photos';
import { projects } from '@/content/projects';
import { site } from '@/content/site';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      <HeroImage
        photo={photos.gardenLightHero}
        top={<span className={`t-label text-light ${styles.kicker}`}>Interior Design Studio</span>}
        center={
          <>
            <h1 className={styles.wordmark}>{site.name}</h1>
            <p className={styles.tagline}>{site.tagline}</p>
          </>
        }
        bottomLeft={site.region}
        bottomRight={site.practice}
      />
      <Collage marks={{ topLeft: 'Studio', topRight: 'Interior Design', signature: 'Yan' }} {...studio} />
      <WorksGrid projects={projects} year="2026" />
      <Collage marks={{ topLeft: 'Commercial', topRight: 'Restaurant · Office', signature: 'Sunny Side' }} {...commercial} />
      <SampleRow
        marks={{ topLeft: 'Interior Design', topRight: 'Material Library', signature: 'Yan' }}
        heading="Material Board"
        intro="Surfaces sampled from recent work"
        items={samples}
      />
      <Collage id="about" marks={{ topLeft: 'About', topRight: 'Education', signature: 'Yan' }} {...about} />
    </>
  );
}
