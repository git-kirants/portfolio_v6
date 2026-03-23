import { portfolioProjects } from "@/lib/constants";
import { ProjectCard } from "./project-card";
import { Button } from "@/components/ui/button";
import { IconArrowRight } from "@tabler/icons-react";

export const ProjectsSection = () => {
  return (
    <section className="py-24 md:py-32" id="work">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16">
          <div className="flex flex-col gap-4">
            <span className="text-muted-foreground font-mono text-sm tracking-widest uppercase">/ SELECTED PROJECTS</span>
            <div className="h-1 w-12 bg-primary"></div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">Hand-crafted digital experiences</h2>
          </div>

          <Button variant="ghost" asChild className="font-mono text-zinc-400 hover:text-white group">
            <a href="/work">
              VIEW ALL
              <IconArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 items-stretch">
          {portfolioProjects.slice(0, 3).map((project, idx) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
