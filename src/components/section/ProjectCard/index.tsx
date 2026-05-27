import { ProjectCardContent } from "./content";

export function ProjectCard(props: { project: any, idx: number }) {
  return <ProjectCardContent {...props} />;
}
