import { portfolioProjects } from "@/lib/constants"
import { ProjectCard } from "./project-card"
import { IconArrowRight } from "@tabler/icons-react"

export const ProjectsSection = () => {
  const featured = portfolioProjects.filter((p) => p.featured)
  const lead = featured[0] ?? portfolioProjects[0]
  const secondary = featured.slice(1, 3)

  return (
    <section id="work" className="layer-band py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:mb-14 md:flex-row md:items-end">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
            Selected work
          </h2>

          <a
            href="/work"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-accent-cobalt transition-colors hover:text-accent-cobalt-hover"
          >
            <span>View all {portfolioProjects.length} projects</span>
            <IconArrowRight className="h-4 w-4" stroke={1.85} />
          </a>
        </div>

        <div className="space-y-6 md:space-y-7">
          {lead && <ProjectCard project={lead} index={0} variant="featured" />}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-7">
            {secondary.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx + 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
