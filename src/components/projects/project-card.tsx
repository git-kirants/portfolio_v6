import {
  IconArrowRight,
  IconArrowUpRight,
  IconBrandGithub,
} from "@tabler/icons-react"
import type { ProjectProps } from "@/lib/constants"

export const ProjectCard = ({
  project,
  variant = "default",
}: {
  project: ProjectProps
  index?: number
  variant?: "featured" | "default"
}) => {
  const {
    id,
    heading,
    subheading,
    category,
    year,
    description,
    highlights,
    techStack,
    imageUrl,
    liveDemoUrl,
    sourceCodeUrl,
    devLog,
  } = project

  const hasLive = Boolean(liveDemoUrl && liveDemoUrl !== "#")
  const hasSource = Boolean(sourceCodeUrl && sourceCodeUrl !== "#")
  const hasDevLog = devLog.length > 0
  const maxTags = variant === "featured" ? 6 : 3
  const visibleTags = techStack.slice(0, maxTags)
  const extraTags = techStack.length - visibleTags.length

  if (variant === "featured") {
    return (
      <article className="layer-card layer-card-interactive group grid grid-cols-1 overflow-hidden rounded-[1.25rem] md:grid-cols-12">
        <a
          href={`/projects/${id}`}
          aria-label={`View ${heading} case study`}
          className="block aspect-square overflow-hidden bg-plate md:col-span-5"
        >
          <img
            src={imageUrl}
            alt={`${heading} — ${subheading}`}
            loading="eager"
            decoding="async"
            style={{ viewTransitionName: `project-image-${id}` }}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
          />
        </a>

        <div className="flex flex-col p-7 md:col-span-7 md:p-10">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-accent-cobalt-soft px-2.5 py-0.5 text-[12px] font-medium text-accent-cobalt">
                Featured
              </span>
              <span className="text-[13px] font-medium text-muted-foreground">
                {category}
              </span>
            </div>
            <span className="font-mono text-[12px] text-muted-foreground">
              {year}
            </span>
          </div>

          <a href={`/projects/${id}`} className="group/title w-fit">
            <h3
              style={{ viewTransitionName: `project-heading-${id}` }}
              className="font-display text-3xl font-semibold tracking-[-0.025em] text-foreground transition-colors group-hover/title:text-accent-cobalt sm:text-4xl"
            >
              {heading}
            </h3>
          </a>

          <p className="mt-1.5 text-[14.5px] font-medium text-muted-foreground">
            {subheading}
          </p>

          <p className="mt-4 max-w-[56ch] text-[15px] leading-[1.68] text-muted-foreground">
            {description}
          </p>

          {highlights && highlights.length > 0 && (
            <ul className="mt-5 space-y-1.5 text-[14px] text-foreground/90">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cobalt"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-6 mb-7 flex flex-wrap gap-1.5">
            {visibleTags.map((tech) => (
              <span
                key={tech}
                className="layer-well rounded-lg px-2.5 py-1 text-[12px] font-medium text-foreground/85"
              >
                {tech}
              </span>
            ))}
            {extraTags > 0 && (
              <span className="layer-well rounded-lg px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                +{extraTags}
              </span>
            )}
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-1">
            <a
              href={`/projects/${id}`}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-[13.5px] font-medium text-primary-foreground transition-colors hover:bg-accent-cobalt hover:text-accent-cobalt-ink"
            >
              <span>
                {hasDevLog
                  ? `Read case study and dev log (${devLog.length})`
                  : "Read case study"}
              </span>
              <IconArrowRight className="h-4 w-4" stroke={1.85} />
            </a>

            <div className="flex items-center gap-2">
              {hasSource && (
                <a
                  href={sourceCodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${heading} source code on GitHub`}
                  className="layer-well inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
                >
                  <IconBrandGithub className="h-4 w-4" stroke={1.8} />
                </a>
              )}
              {hasLive && (
                <a
                  href={liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${heading} live site`}
                  className="inline-flex h-9 items-center gap-1 rounded-full bg-accent-teal-soft px-3.5 text-[13px] font-medium text-accent-teal transition-opacity hover:opacity-85"
                >
                  <span>Live</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" stroke={1.9} />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="layer-card layer-card-interactive group flex h-full flex-col overflow-hidden rounded-[1.25rem]">
      <a
        href={`/projects/${id}`}
        aria-label={`View ${heading} case study`}
        className="block aspect-square overflow-hidden bg-plate"
      >
        <img
          src={imageUrl}
          alt={`${heading} — ${subheading}`}
          loading="lazy"
          decoding="async"
          style={{ viewTransitionName: `project-image-${id}` }}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
        />
      </a>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center justify-between gap-2 text-[12.5px]">
          <span className="font-medium text-accent-cobalt">{category}</span>
          <span className="font-mono text-[11.5px] text-muted-foreground">
            {year}
          </span>
        </div>

        <div className="flex items-start justify-between gap-3">
          <div>
            <a href={`/projects/${id}`} className="group/title">
              <h3
                style={{ viewTransitionName: `project-heading-${id}` }}
                className="font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.02em] text-foreground transition-colors group-hover/title:text-accent-cobalt"
              >
                {heading}
              </h3>
            </a>
            <p className="mt-1 text-[13.5px] text-muted-foreground">
              {subheading}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {hasSource && (
              <a
                href={sourceCodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${heading} source code on GitHub`}
                className="layer-well inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
              >
                <IconBrandGithub className="h-4 w-4" stroke={1.8} />
              </a>
            )}
            {hasLive && (
              <a
                href={liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${heading} live site`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent-teal-soft text-accent-teal transition-opacity hover:opacity-85"
              >
                <IconArrowUpRight className="h-4 w-4" stroke={1.9} />
              </a>
            )}
          </div>
        </div>

        <p className="mt-3 line-clamp-2 text-[14px] leading-[1.62] text-muted-foreground">
          {description}
        </p>

        <div className="mt-5 mb-5 flex flex-wrap gap-1.5">
          {visibleTags.map((tech) => (
            <span
              key={tech}
              className="layer-well rounded-lg px-2.5 py-0.5 text-[12px] font-medium text-foreground/85"
            >
              {tech}
            </span>
          ))}
          {extraTags > 0 && (
            <span className="layer-well rounded-lg px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
              +{extraTags}
            </span>
          )}
        </div>

        <div className="mt-auto pt-1">
          <a
            href={`/projects/${id}`}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-foreground transition-colors hover:text-accent-cobalt"
          >
            <span>
              {hasDevLog ? "Case study and dev log" : "Read case study"}
            </span>
            <IconArrowRight className="h-3.5 w-3.5" stroke={1.9} />
          </a>
        </div>
      </div>
    </article>
  )
}
