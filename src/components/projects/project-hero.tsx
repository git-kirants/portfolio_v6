import {
  IconArrowLeft,
  IconArrowUpRight,
  IconBrandGithub,
} from "@tabler/icons-react"
import type { ProjectProps } from "@/lib/constants"

const getHostname = (url: string): string => {
  try {
    return new URL(url).hostname.replace("www.", "")
  } catch {
    return ""
  }
}

export const ProjectHero = ({ project }: { project: ProjectProps }) => {
  const hasLive = Boolean(project.liveDemoUrl && project.liveDemoUrl !== "#")
  const hasSource = Boolean(project.sourceCodeUrl && project.sourceCodeUrl !== "#")

  return (
    <section className="hero-surface pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <a
          href="/work"
          className="mb-8 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-muted-foreground transition-colors hover:text-accent-cobalt"
        >
          <IconArrowLeft size={15} stroke={1.85} />
          <span>All projects</span>
        </a>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5 text-[13px]">
              <span className="rounded-full bg-accent-cobalt-soft px-3 py-0.5 font-medium text-accent-cobalt">
                {project.category}
              </span>
              <span className="layer-well rounded-full px-3 py-0.5 font-mono text-[12px] text-muted-foreground">
                {project.year}
              </span>
            </div>

            <div className="space-y-2.5">
              <h1
                style={{ viewTransitionName: `project-heading-${project.id}` }}
                className="font-display text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-foreground sm:text-5xl md:text-[3.5rem]"
              >
                {project.heading}
              </h1>
              <p className="text-lg font-medium text-muted-foreground sm:text-xl">
                {project.subheading}
              </p>
            </div>

            <p className="max-w-[60ch] text-[15.5px] leading-[1.72] text-muted-foreground">
              {project.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {hasLive && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-accent-cobalt px-5 text-[14px] font-medium text-accent-cobalt-ink shadow-[0_6px_18px_-6px_rgba(29,78,216,0.5)] transition-colors hover:bg-accent-cobalt-hover"
                >
                  <span>Visit live site</span>
                  <span className="text-[12px] opacity-80">
                    {getHostname(project.liveDemoUrl)}
                  </span>
                  <IconArrowUpRight size={16} stroke={1.85} />
                </a>
              )}
              {hasSource && (
                <a
                  href={project.sourceCodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="layer-card layer-card-interactive inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14px] font-medium text-foreground"
                >
                  <IconBrandGithub size={16} stroke={1.85} />
                  <span>Source code</span>
                </a>
              )}
            </div>

            <div className="pt-4">
              <p className="mb-3 text-[13px] font-medium text-muted-foreground">
                Built with
              </p>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="layer-well rounded-lg px-3 py-1 text-[12.5px] font-medium text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="layer-card aspect-square overflow-hidden rounded-[1.5rem] bg-plate">
              <img
                src={project.imageUrl}
                alt={`${project.heading} — ${project.subheading}`}
                loading="eager"
                decoding="async"
                style={{ viewTransitionName: `project-image-${project.id}` }}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}