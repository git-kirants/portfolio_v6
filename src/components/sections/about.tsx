import { educationItem, siteConfig } from "@/lib/constants"

const facts = [
  { label: "Based in", value: siteConfig.location },
  { label: "Company", value: siteConfig.company },
  { label: "Role", value: siteConfig.role },
  { label: "Degree", value: `B.Tech 2025, ${educationItem.score}` },
  { label: "Focus", value: "Full-Stack and DevSecOps" },
]

export const About = () => {
  return (
    <section id="about" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-14">
          <div className="space-y-6 md:col-span-7">
            <h2 className="font-display text-[1.95rem] font-semibold leading-[1.15] tracking-[-0.03em] text-foreground sm:text-[2.45rem]">
              Software that runs fast, stays resilient, and actually ships.
            </h2>

            <div className="max-w-[60ch] space-y-4 text-[15.5px] leading-[1.72] text-muted-foreground">
              <p>
                I&apos;m a Junior Software Engineer based in Thrissur, Kerala,
                working at Clockhash Technologies in Kochi. Most of my day goes
                into DevSecOps tooling: designing microservices, wiring up CI/CD
                pipelines, and integrating automated security scanners into
                developer workflows.
              </p>
              <p>
                Earlier I interned at Ziuke Infotech (Django and Python web
                apps) and Cygnus IT Solutions (Flutter mobile apps with
                Firebase). I graduated from Sahrdaya College of Engineering and
                Technology in 2025 under APJ Abdul Kalam Technological
                University.
              </p>
            </div>
          </div>

          <div className="layer-card rounded-[1.25rem] p-6 md:col-span-5 md:p-7">
            <p className="mb-4 text-[13px] font-semibold text-foreground">
              At a glance
            </p>
            <dl className="space-y-2">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="layer-well flex items-baseline justify-between gap-4 rounded-xl px-4 py-3 text-[13.5px]"
                >
                  <dt className="text-muted-foreground">{fact.label}</dt>
                  <dd className="text-right font-medium text-foreground">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
