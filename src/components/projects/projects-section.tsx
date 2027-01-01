import { portfolioProjects } from "@/lib/constants"
import { ProjectCard } from "./project-card"
import { IconArrowRight } from "@tabler/icons-react"

export const ProjectsSection = () => {
  const featured = portfolioProjects.filter((p) => p.featured)
  const lead = featured[0] ?? portfolioProjects[0]
  const secondary = featured.slice(1, 3)

  return (
    <section id="work" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div className="space-y-3">
            <p className="text-[13px] font-medium text-muted-foreground">
              Selected work
            </p>
            <h2 className="font-serif text-3xl font-normal tracking-[-0.025em] text-foreground sm:text-4xl md:text-[2.75rem]">
              Recent projects
            </h2>
          </div>

          <a
            href="/work"
            className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-foreground transition-colors hover:text-signal"
          >
            <span>View all {portfolioProjects.length} projects</span>
            <IconArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              stroke={1.75}
            />
          </a>
        </div>

        <div className="space-y-7 md:space-y-8">
          {lead && <ProjectCard project={lead} index={0} variant="featured" />}

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-8">
            {secondary.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx + 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
