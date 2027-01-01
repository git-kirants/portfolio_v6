import {
  IconArrowRight,
  IconArrowUpRight,
  IconBrandGithub,
} from "@tabler/icons-react"
import { motion } from "framer-motion"
import type { ProjectProps } from "@/lib/constants"

export const ProjectCard = ({
  project,
  index,
  variant = "default",
}: {
  project: ProjectProps
  index: number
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
      <motion.article
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="surface-card group grid grid-cols-1 overflow-hidden rounded-3xl border border-border bg-card hover:border-foreground/20 md:grid-cols-12"
      >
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
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </a>

        <div className="flex flex-col p-7 md:col-span-7 md:p-10 lg:p-12">
          <div className="mb-5 flex items-center justify-between gap-4 text-[13px] text-muted-foreground">
            <span>
              <span className="font-medium text-signal">Featured</span>
              <span className="mx-2 text-border">·</span>
              {category}
            </span>
            <span className="font-mono text-[12px]">{year}</span>
          </div>

          <a href={`/projects/${id}`} className="group/title w-fit">
            <h3
              style={{ viewTransitionName: `project-heading-${id}` }}
              className="font-serif text-3xl font-normal tracking-[-0.025em] text-foreground transition-colors group-hover/title:text-signal sm:text-4xl"
            >
              {heading}
            </h3>
          </a>

          <p className="mt-1.5 text-[14.5px] font-medium text-muted-foreground">
            {subheading}
          </p>

          <p className="mt-5 max-w-[54ch] text-[15px] leading-[1.68] text-muted-foreground">
            {description}
          </p>

          {highlights && highlights.length > 0 && (
            <ul className="mt-5 space-y-1.5 text-[14px] text-foreground/85">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-signal"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-6 mb-8 flex flex-wrap gap-1.5">
            {visibleTags.map((tech) => (
              <span
                key={tech}
                className="rounded-lg bg-secondary px-2.5 py-1 text-[12px] font-medium text-secondary-foreground/85"
              >
                {tech}
              </span>
            ))}
            {extraTags > 0 && (
              <span className="rounded-lg bg-secondary px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                +{extraTags}
              </span>
            )}
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <a
              href={`/projects/${id}`}
              className="group/cta inline-flex items-center gap-2 text-[14px] font-medium text-foreground transition-colors hover:text-signal"
            >
              <span>
                {hasDevLog
                  ? `Read case study & dev log (${devLog.length})`
                  : "Read case study"}
              </span>
              <IconArrowRight
                className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5"
                stroke={1.75}
              />
            </a>

            <div className="flex items-center gap-2">
              {hasSource && (
                <a
                  href={sourceCodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${heading} source code on GitHub`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground"
                >
                  <IconBrandGithub className="h-4 w-4" stroke={1.75} />
                </a>
              )}
              {hasLive && (
                <a
                  href={liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${heading} live site`}
                  className="inline-flex h-9 items-center gap-1 rounded-full border border-border bg-background px-3.5 text-[13px] font-medium text-foreground transition-colors hover:border-foreground/25 hover:bg-secondary/70"
                >
                  <span>Live</span>
                  <IconArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" stroke={1.75} />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    )
  }

  return (
    <motion.article
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2), ease: "easeOut" }}
      className="surface-card group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card hover:border-foreground/20"
    >
      <a
        href={`/projects/${id}`}
        aria-label={`View ${heading} case study`}
        className="block aspect-square overflow-hidden border-b border-border/60 bg-plate"
      >
        <img
          src={imageUrl}
          alt={`${heading} — ${subheading}`}
          loading="lazy"
          decoding="async"
          style={{ viewTransitionName: `project-image-${id}` }}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </a>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="mb-3 flex items-center justify-between gap-2 text-[12.5px] text-muted-foreground">
          <span>{category}</span>
          <span className="font-mono text-[11.5px]">{year}</span>
        </div>

        <div className="flex items-start justify-between gap-3">
          <div>
            <a href={`/projects/${id}`} className="group/title">
              <h3
                style={{ viewTransitionName: `project-heading-${id}` }}
                className="font-serif text-[1.6rem] font-normal leading-tight tracking-[-0.02em] text-foreground transition-colors group-hover/title:text-signal"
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
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground"
              >
                <IconBrandGithub className="h-4 w-4" stroke={1.75} />
              </a>
            )}
            {hasLive && (
              <a
                href={liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${heading} live site`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground"
              >
                <IconArrowUpRight className="h-4 w-4" stroke={1.75} />
              </a>
            )}
          </div>
        </div>

        <p className="mt-3.5 line-clamp-2 text-[14px] leading-[1.65] text-muted-foreground">
          {description}
        </p>

        <div className="mt-5 mb-6 flex flex-wrap gap-1.5">
          {visibleTags.map((tech) => (
            <span
              key={tech}
              className="rounded-lg bg-secondary px-2.5 py-0.5 text-[12px] font-medium text-secondary-foreground/85"
            >
              {tech}
            </span>
          ))}
          {extraTags > 0 && (
            <span className="rounded-lg bg-secondary px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
              +{extraTags}
            </span>
          )}
        </div>

        <div className="mt-auto border-t border-border pt-4">
          <a
            href={`/projects/${id}`}
            className="group/cta inline-flex items-center gap-1.5 text-[13.5px] font-medium text-foreground transition-colors hover:text-signal"
          >
            <span>
              {hasDevLog ? `Case study & dev log` : "Read case study"}
            </span>
            <IconArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover/cta:translate-x-0.5"
              stroke={1.75}
            />
          </a>
        </div>
      </div>
    </motion.article>
  )
}
