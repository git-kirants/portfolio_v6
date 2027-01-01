import { IconArrowUpRight } from "@tabler/icons-react"
import { educationItem, experienceItems, siteConfig } from "@/lib/constants"

export const Experience = () => {
  return (
    <section id="experience" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:mb-14 md:flex-row md:items-end">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
            Where I&apos;ve built
          </h2>

          <a
            href={siteConfig.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-accent-cobalt transition-colors hover:text-accent-cobalt-hover"
          >
            <span>Download resume</span>
            <IconArrowUpRight className="h-4 w-4" stroke={1.85} />
          </a>
        </div>

        <div className="space-y-4">
          {experienceItems.map((item) => (
            <article
              key={`${item.company}-${item.period}`}
              className={`layer-card grid grid-cols-1 gap-5 rounded-[1.25rem] p-6 md:grid-cols-[230px_1fr] md:gap-10 md:p-8 ${
                item.current ? "border-l-[3px] border-l-accent-teal" : ""
              }`}
            >
              <div className="space-y-2">
                <p className="layer-well inline-block rounded-lg px-2.5 py-1 font-mono text-[12px] text-foreground">
                  {item.period}
                </p>
                <p className="text-[13px] text-muted-foreground">
                  {item.location}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-[1.15rem] font-semibold tracking-[-0.015em] text-foreground">
                      {item.role}
                    </h3>
                    {item.current && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-teal-soft px-2.5 py-0.5 text-[12px] font-medium text-accent-teal">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent-teal" aria-hidden="true" />
                        Current
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[14.5px] font-medium text-muted-foreground">
                    {item.company}
                  </p>
                </div>

                <ul className="max-w-[66ch] space-y-2 text-[14.5px] leading-[1.65] text-muted-foreground">
                  {item.summary.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                          item.current ? "bg-accent-teal/70" : "bg-accent-cobalt/55"
                        }`}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Education framed in a recessed tonal well for clear hierarchy below work roles */}
        <div className="layer-well mt-6 grid grid-cols-1 gap-4 rounded-xl px-6 py-6 md:grid-cols-[230px_1fr] md:gap-10 md:px-8">
          <div className="space-y-1">
            <p className="text-[13px] font-medium text-foreground">Education</p>
            <p className="font-mono text-[12px] text-muted-foreground">
              {educationItem.period}
            </p>
          </div>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[1.05rem] font-semibold text-foreground">
                {educationItem.degree}
              </h3>
              <span className="layer-card rounded-full px-3 py-0.5 font-mono text-[12px] font-medium text-foreground">
                {educationItem.score}
              </span>
            </div>
            <p className="mt-1 text-[14px] text-muted-foreground">
              {educationItem.institution}, {educationItem.university}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
