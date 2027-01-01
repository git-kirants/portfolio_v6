import { cn } from "@/lib/utils"

export const ProjectTechnologiesMini = ({
  techStack,
  className,
}: {
  techStack: string[]
  className?: string
}) => {
  return (
    <div className={cn("flex flex-wrap items-center gap-1.5", className)}>
      {techStack.map((tech) => (
        <span
          key={tech}
          className="rounded-md border border-border bg-card px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
        >
          {tech}
        </span>
      ))}
    </div>
  )
}
