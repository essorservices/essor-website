import { pageMetadata } from "@/i18n/metadata";
import { workCopy } from "@/components/sections/work/copy";
import { ProjectsIndex } from "@/components/sections/work/projects-index";

export const generateMetadata = () => pageMetadata("/projets", workCopy.index.title, workCopy.index.metaDescription);

export default function ProjectsPage() {
  return <ProjectsIndex />;
}
