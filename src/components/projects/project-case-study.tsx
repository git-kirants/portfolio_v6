import type { ProjectProps } from "@/lib/constants"

export const ProjectCaseStudy = ({ project }: { project: ProjectProps }) => {
  const sections = [
    {
      label: "Problem",
      content: project.caseStudy.problem,
      tint: "bg-well text-foreground",
    },
    {
      label: "Approach",
      content: project.caseStudy.approach,
      tint: "bg-accent-cobalt-soft text-accent-cobalt",
    },
    {
      label: "Solution",
      content: project.caseStudy.solution,
      tint: "bg-accent-cobalt-soft text-accent-cobalt",
    },
    {
      label: "Outcome",
      content: project.caseStudy.outcome,
      tint: "bg-accent-teal-soft text-accent-teal",
    },
  ]

  return (
    <section className="layer-band py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-3 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-foreground">
              Architecture and decisions
            </h2>
            <p className="max-w-xs text-[14.5px] leading-[1.68] text-muted-foreground">
              How the project was framed, engineered, and shipped from first
              commit to production.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            {sections.map((section) => (
              <article
                key={section.label}
                className="layer-card space-y-3.5 rounded-[1.25rem] p-6 md:p-7"
              >
                <span
                  className={`inline-block rounded-full px-3 py-0.5 text-[12.5px] font-semibold ${section.tint}`}
                >
                  {section.label}
                </span>
                <p className="text-[14.5px] leading-[1.7] text-muted-foreground">
                  {section.content}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
