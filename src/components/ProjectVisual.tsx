import type { Project } from "../data/projects";
import { cn } from "../utils/cn";

type ProjectVisualProps = {
  project: Project;
  className?: string;
};

/** Capa do projeto. */
export default function ProjectVisual({ project, className }: ProjectVisualProps) {
  return (
    <img
      src={project.image}
      alt={`Prévia do projeto ${project.title}`}
      loading="lazy"
      decoding="async"
      className={cn("h-full w-full object-cover object-top", className)}
    />
  );
}
