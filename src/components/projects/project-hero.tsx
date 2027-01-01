import {
  IconArrowLeft,
  IconArrowUpRight,
  IconBrandGithub,
} from "@tabler/icons-react"
import { motion } from "framer-motion"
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
    <section className="mx-auto max-w-6xl px-5 pt-28 pb-16 md:px-8 md:pt-36 md:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <a
          href="/work"
          className="group mb-10 inline-flex items-center gap-1.5 text-[13.5px] text-muted-foreground transition-colors hover:text-foreground"
        >
          <IconArrowLeft
            size={15}
            stroke={1.75}
            className="transition-transform group-hover:-translate-x-0.5"
          />
          <span>All projects</span>
        </a>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Details */}
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5 text-[13px] text-muted-foreground">
              <span className="font-medium text-signal">{project.category}</span>
              <span className="text-border">·</span>
              <span className="font-mono text-[12px]">{project.year}</span>
            </div>

            <div className="space-y-3">
              <h1
                style={{ viewTransitionName: `project-heading-${project.id}` }}
                className="font-serif text-4xl font-normal leading-[1.03] tracking-[-0.03em] text-foreground sm:text-5xl md:text-[3.75rem]"
              >
                {project.heading}
              </h1>
              <p className="text-lg text-muted-foreground sm:text-xl">
                {project.subheading}
              </p>
            </div>

            <p className="max-w-[58ch] text-[15.5px] leading-[1.72] text-muted-foreground">
              {project.description}
            </p>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {hasLive && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-[14px] font-medium text-primary-foreground transition-opacity hover:opacity-88"
                >
                  <span>Visit live site</span>
                  <span className="text-[12px] opacity-65">
                    {getHostname(project.liveDemoUrl)}
                  </span>
                  <IconArrowUpRight size={16} stroke={1.75} />
                </a>
              )}
              {hasSource && (
                <a
                  href={project.sourceCodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-[14px] font-medium text-foreground shadow-[0_1px_2px_rgba(20,20,19,0.03)] transition-colors hover:border-foreground/25 hover:bg-secondary/70"
                >
                  <IconBrandGithub size={16} stroke={1.75} />
                  <span>Source code</span>
                </a>
              )}
            </div>

            {/* Tech Stack */}
            <div className="border-t border-border pt-6">
              <p className="mb-3 text-[12.5px] font-medium text-muted-foreground">
                Built with
              </p>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg bg-secondary px-3 py-1 text-[12.5px] font-medium text-secondary-foreground/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Square editorial plate */}
          <div className="lg:col-span-5">
            <div className="surface-card aspect-square overflow-hidden rounded-3xl border border-border bg-plate">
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
      </motion.div>
    </section>
  )
}