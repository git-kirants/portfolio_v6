import type { ProjectProps } from "@/lib/constants"

export const ProjectCaseStudy = ({ project }: { project: ProjectProps }) => {
  const sections = [
    { label: "Problem", content: project.caseStudy.problem },
    { label: "Approach", content: project.caseStudy.approach },
    { label: "Solution", content: project.caseStudy.solution },
    { label: "Outcome", content: project.caseStudy.outcome },
  ]

  return (
    <section className="border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-3 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <p className="text-[13px] font-medium text-muted-foreground">
              Case study
            </p>
            <h2 className="font-serif text-3xl font-normal tracking-[-0.025em] text-foreground md:text-[2.25rem]">
              Architecture &amp; decisions
            </h2>
            <p className="max-w-xs text-[14.5px] leading-[1.65] text-muted-foreground">
              How the project was framed, engineered, and shipped from first
              commit to production.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-8">
            {sections.map((section) => (
              <article
                key={section.label}
                className="space-y-3 border-t border-border pt-5"
              >
                <h3 className="text-[13.5px] font-semibold tracking-[-0.01em] text-foreground">
                  {section.label}
                </h3>
                <p className="text-[15px] leading-[1.72] text-muted-foreground">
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
