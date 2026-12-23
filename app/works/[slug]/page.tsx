import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import Cover from "@/components/Cover";
import HeroImage from "@/components/HeroImage";
import ProjectNav from "@/components/ProjectNav";
import ProjectSections from "@/components/ProjectSections";
import ScrollTop from "@/components/ScrollTop";
import { toneVars } from "@/components/tones";
import {
  getProject,
  nextProject,
  projectMeta,
  projectsWithPages,
} from "@/content/projects";
import styles from "./page.module.css";
import { OpeningOverview } from "@/components/ProjectStory";
import JsonLd from "@/components/JsonLd";
import { projectDescription, projectLd } from "@/content/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectsWithPages().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project?.page) return {};
  const path = `/works/${project.slug}/`;
  const title = `${project.name} — ${projectMeta(project, ", ")}`;
  const description = projectDescription(project);
  const image = { url: project.page.hero.src, alt: project.page.hero.alt };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "article", url: path, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function ProjectPage({ params }: Params) {
  const project = getProject((await params).slug);
  if (!project?.page) notFound();
  const { page } = project;
  // 'overview' covers fold the first overview section into the opening board
  const opening = page.cover === 'overview' ? page.sections.find((s) => s.type === 'overview') : undefined;
  const sections = opening ? page.sections.filter((s) => s !== opening) : page.sections;

  return (
    <div className={styles.page} style={toneVars(project) as CSSProperties}>
      <JsonLd data={projectLd(project)} />
      <ScrollTop />
      {page.cover === 'overview' && opening ? (
        <OpeningOverview
          name={project.name}
          label={`${project.category} · ${projectMeta(project)} · ${project.year}`}
          hero={page.hero}
          lede={opening.lede}
          body={opening.body}
          facts={opening.facts}
          plan={opening.plan}
        />
      ) : page.cover === 'none' ? (
        <h1 className={styles.hiddenName}>{project.name}</h1>
      ) : page.cover ? (
        <Cover
          name={project.name}
          photo={page.hero}
          variant={page.cover as "over" | "behind" | "split" | "tall"}
          meta={projectMeta(project)}
          year={project.year}
          category={project.category}
          tagline={page.tagline}
        />
      ) : (
        <HeroImage
          photo={page.hero}
          height={680}
          shade="edges"
          top={<h1 className={styles.name}>{project.name.toUpperCase()}</h1>}
          center={
            page.tagline ? (
              <p className={styles.tagline}>{page.tagline}</p>
            ) : undefined
          }
          bottomLeft={projectMeta(project)}
          bottomRight="Interior Design"
        />
      )}
      <ProjectSections project={project} sections={sections} />
      <ProjectNav next={nextProject(project.slug)} />
    </div>
  );
}
