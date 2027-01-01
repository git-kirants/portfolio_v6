import type { ProjectProps } from "@/lib/constants"

export const ProjectDevLog = ({ project }: { project: ProjectProps }) => {
  if (project.devLog.length === 0) {
    return null
  }

  return (
    <section className="border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-3 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <p className="text-[13px] font-medium text-muted-foreground">
              Engineering log
            </p>
            <h2 className="font-serif text-3xl font-normal tracking-[-0.025em] text-foreground md:text-[2.25rem]">
              Process &amp; tradeoffs
            </h2>
            <p className="max-w-xs text-[14.5px] leading-[1.65] text-muted-foreground">
              A chronological log of real challenges, decisions, and fixes
              encountered while building {project.heading}.
            </p>
          </div>

          <div className="divide-y divide-border border-t border-border lg:col-span-8">
            {project.devLog.map((entry) => (
              <article
                key={`${entry.iteration}-${entry.date}`}
                className="space-y-5 py-9 first:pt-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full bg-secondary px-3 py-0.5 font-mono text-[11.5px] font-medium text-foreground">
                    {entry.iteration}
                  </span>
                  <span className="font-mono text-[12px] text-muted-foreground">
                    {entry.date}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[12.5px] font-medium text-muted-foreground">
                    Challenge
                  </p>
                  <p className="text-[15.5px] leading-[1.68] text-foreground">
                    {entry.challenge}
                  </p>
                </div>

                <div className="space-y-1.5 border-l-2 border-signal/60 pl-4">
                  <p className="text-[12.5px] font-medium text-signal">
                    Resolution
                  </p>
                  <p className="text-[14.5px] leading-[1.7] text-muted-foreground">
                    {entry.fix}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
