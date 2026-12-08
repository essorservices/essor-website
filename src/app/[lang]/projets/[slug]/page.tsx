import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NotFound from "@/app/[lang]/not-found";
import { CaseStudy } from "@/components/sections/work/case-study/case-study";
import { projectBySlug, projects } from "@/content/projects";
import { pageMetadata } from "@/i18n/metadata";
import { getLanguage } from "@/i18n/server";

// Allowed to block on params (read outside Suspense below), which also opts it out of static-shell validation.
export const instant = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projets/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  const { translate } = await getLanguage();
  const concept = translate("Projet concept");
  const name = project.concept ? `${project.client} (${concept})` : project.client;
  const summary = translate(project.summary);
  return pageMetadata("/projets/" + slug, name, project.concept ? `${concept} · ${summary}` : summary, true);
}

/**
 * Every slug is prerendered (generateStaticParams) and `params` is read outside any Suspense
 * boundary, so direct visits get the whole case study as HTML.
 * Unknown slugs never reach this page in practice: src/proxy.ts rewrites them to a real 404.
 * As a fallback the 404 view is rendered instead of throwing, because a notFound() thrown here
 * escapes the server render and ships an empty error shell (blank page until JS runs).
 */
export default async function ProjectPage({ params }: PageProps<"/[lang]/projets/[slug]">) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return <NotFound />;

  const { translate } = await getLanguage();
  return <CaseStudy project={translate(project)} />;
}
