import type { ProjectProps } from "@/lib/constants"

export const ProjectDevLog = ({ project }: { project: ProjectProps }) => {
  if (project.devLog.length === 0) {
    return null
  }

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-3 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-foreground">
              Engineering log
            </h2>
            <p className="max-w-xs text-[14.5px] leading-[1.68] text-muted-foreground">
              A chronological sequence of challenges, tradeoffs, and fixes
              encountered while building {project.heading}.
            </p>
          </div>

          <div className="space-y-5 lg:col-span-8">
            {project.devLog.map((entry) => (
              <article
                key={`${entry.iteration}-${entry.date}`}
                className="layer-card space-y-5 rounded-[1.25rem] p-6 md:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full bg-accent-cobalt-soft px-3 py-0.5 font-mono text-[11.5px] font-medium text-accent-cobalt">
                    {entry.iteration}
                  </span>
                  <span className="layer-well rounded-full px-3 py-0.5 font-mono text-[12px] text-muted-foreground">
                    {entry.date}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[12.5px] font-semibold text-muted-foreground">
                    Challenge
                  </p>
                  <p className="text-[15.5px] leading-[1.68] text-foreground">
                    {entry.challenge}
                  </p>
                </div>

                <div className="layer-well space-y-1.5 rounded-xl border-l-[3px] border-l-accent-teal p-4 md:p-5">
                  <p className="text-[12.5px] font-semibold text-accent-teal">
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
