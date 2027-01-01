import { motion } from "framer-motion"
import { educationItem, siteConfig } from "@/lib/constants"

const facts = [
  { label: "Based in", value: siteConfig.location },
  { label: "Company", value: siteConfig.company },
  { label: "Role", value: siteConfig.role },
  { label: "Degree", value: `B.Tech, 2025 · ${educationItem.score}` },
  { label: "Focus", value: "Full-Stack & DevSecOps" },
]

export const About = () => {
  return (
    <section id="about" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="mb-10 text-[13px] font-medium text-muted-foreground">
          About
        </p>

        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-16">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="space-y-6 md:col-span-7"
          >
            <h2 className="font-serif text-[1.95rem] font-normal leading-[1.18] tracking-[-0.025em] text-foreground sm:text-[2.4rem] md:text-[2.75rem]">
              I like building software that is fast, resilient, and actually{" "}
              <em className="italic">ships</em>
              <span className="text-signal">.</span>
            </h2>

            <div className="max-w-[58ch] space-y-4 text-[15.5px] leading-[1.72] text-muted-foreground">
              <p>
                I&apos;m a Junior Software Engineer based in Thrissur, Kerala,
                working at Clockhash Technologies in Kochi. Most of my day goes
                into DevSecOps tooling — designing microservices, wiring up
                CI/CD pipelines, and integrating automated security scanners
                into developer workflows.
              </p>
              <p>
                Earlier I interned at Ziuke Infotech (Django and Python web
                apps) and Cygnus IT Solutions (Flutter mobile apps with
                Firebase). I graduated from Sahrdaya College of Engineering and
                Technology in 2025 under APJ Abdul Kalam Technological
                University.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: "easeOut" }}
            className="md:col-span-5"
          >
            <p className="mb-3 text-[12.5px] font-medium text-muted-foreground">
              At a glance
            </p>
            <dl className="divide-y divide-border border-t border-b border-border">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline justify-between gap-4 py-3.5 text-[14px]"
                >
                  <dt className="text-muted-foreground">{fact.label}</dt>
                  <dd className="text-right font-medium text-foreground">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
