import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import HeroImage from '@/components/HeroImage';
import ProjectNav from '@/components/ProjectNav';
import ProjectSections from '@/components/ProjectSections';
import { getProject, nextProject, projectMeta, projectsWithPages } from '@/content/projects';
import styles from './page.module.css';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectsWithPages().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project?.page) return {};
  return {
    title: project.name,
    description: `${project.name} — ${projectMeta(project, ', ')}. ${project.summary ?? project.page.tagline ?? ''}`.trim(),
  };
}

export default async function ProjectPage({ params }: Params) {
  const project = getProject((await params).slug);
  if (!project?.page) notFound();
  const { page } = project;

  return (
    <>
      <HeroImage
        photo={page.hero}
        height={680}
        shade="edges"
        top={<h1 className={styles.name}>{project.name.toUpperCase()}</h1>}
        center={page.tagline ? <p className={styles.tagline}>{page.tagline}</p> : undefined}
        bottomLeft={projectMeta(project)}
        bottomRight="Interior Design"
      />
      <ProjectSections sections={page.sections} />
      <ProjectNav next={nextProject(project.slug)} />
    </>
  );
}
