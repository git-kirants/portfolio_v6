import { IconArrowUpRight } from "@tabler/icons-react"
import { motion } from "framer-motion"
import { educationItem, experienceItems, siteConfig } from "@/lib/constants"

export const Experience = () => {
  return (
    <section
      id="experience"
      className="border-t border-border py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div className="space-y-3">
            <p className="text-[13px] font-medium text-muted-foreground">
              Experience
            </p>
            <h2 className="font-serif text-3xl font-normal tracking-[-0.025em] text-foreground sm:text-4xl md:text-[2.75rem]">
              Where I&apos;ve built
            </h2>
          </div>

          <a
            href={siteConfig.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-foreground transition-colors hover:text-signal"
          >
            <span>Download resume</span>
            <IconArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              stroke={1.75}
            />
          </a>
        </div>

        <div className="divide-y divide-border border-t border-b border-border">
          {experienceItems.map((item, idx) => (
            <motion.article
              key={`${item.company}-${item.period}`}
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04, ease: "easeOut" }}
              className="grid grid-cols-1 gap-4 py-9 md:grid-cols-[240px_1fr] md:gap-12 md:py-11"
            >
              <div className="space-y-1">
                <p className="font-mono text-[12.5px] text-muted-foreground">
                  {item.period}
                </p>
                <p className="text-[13px] text-muted-foreground/80">
                  {item.location}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-[1.15rem] font-medium tracking-[-0.01em] text-foreground">
                      {item.role}
                    </h3>
                    {item.current && (
                      <span className="rounded-full bg-signal/10 px-2.5 py-0.5 text-[11.5px] font-medium text-signal">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[14.5px] text-muted-foreground">
                    {item.company}
                  </p>
                </div>

                <ul className="max-w-[65ch] space-y-2 text-[14.5px] leading-[1.65] text-muted-foreground">
                  {item.summary.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-foreground/25"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Education */}
        <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-[240px_1fr] md:gap-12">
          <div className="space-y-1">
            <p className="text-[13px] font-medium text-muted-foreground">
              Education
            </p>
            <p className="font-mono text-[12.5px] text-muted-foreground">
              {educationItem.period}
            </p>
          </div>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[1.05rem] font-medium text-foreground">
                {educationItem.degree}
              </h3>
              <span className="font-mono text-[12.5px] text-foreground">
                {educationItem.score}
              </span>
            </div>
            <p className="mt-1 text-[14px] text-muted-foreground">
              {educationItem.institution} · {educationItem.university}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
