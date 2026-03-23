import { portfolioProjects, type ProjectProps } from "@/lib/constants";
import { ProjectCard } from "./project-card";

export const AllProjects = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-6 gap-8 items-stretch">
      {portfolioProjects.map((project: ProjectProps, idx: number) => (
        <ProjectCard 
          key={project.id} 
          project={project} 
          index={idx}
        />
      ))}
    </div>
  );
};
