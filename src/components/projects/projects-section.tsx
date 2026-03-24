import { portfolioProjects } from "@/lib/constants";
import { ProjectCard } from "./project-card";
import { Button } from "@/components/ui/button";
import { IconArrowRight } from "@tabler/icons-react";

export const ProjectsSection = () => {
  return (
    <section className="py-16 md:py-32" id="work">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div className="flex flex-col gap-4">
            <span className="text-muted-foreground font-mono text-xs sm:text-sm tracking-widest uppercase">/ SELECTED PROJECTS</span>
            <div className="h-1 w-12 bg-primary"></div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter">Hand-crafted digital experiences</h2>
          </div>

          <div className="hidden md:block">
            <Button variant="ghost" asChild className="font-mono text-zinc-400 hover:text-white group">
              <a href="/work">
                VIEW ALL
                <IconArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 items-stretch mb-10 md:mb-0">
          {portfolioProjects.slice(0, 3).map((project, idx) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={idx}
            />
          ))}
        </div>

        <div className="flex justify-center md:hidden">
          <Button variant="outline" asChild className="w-full h-12 rounded-full font-mono text-zinc-400 hover:text-white border-zinc-800 hover:bg-zinc-900 group">
            <a href="/work">
              VIEW ALL PROJECTS
              <IconArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
