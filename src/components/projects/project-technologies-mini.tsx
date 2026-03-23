import { cn } from "@/lib/utils";

export const ProjectTechnologiesMini = ({ techStack, className }: { techStack: string[], className?: string }) => {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {techStack.map((tech) => (
        <span
          key={tech}
          className="bg-zinc-800 text-zinc-300 rounded-full px-3 py-1 text-xs font-mono uppercase tracking-wider"
        >
          {tech}
        </span>
      ))}
    </div>
  );
};
