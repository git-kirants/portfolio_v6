import { IconArrowDown, IconArrowUpRight } from "@tabler/icons-react"
import { motion } from "framer-motion"
import { educationItem, siteConfig } from "@/lib/constants"

export const HeroSection = () => {
  return (
    <section
      id="home"
      className="hero-surface relative pt-28 pb-20 md:pt-36 md:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[2.65rem] font-semibold leading-[1.04] tracking-[-0.035em] text-foreground sm:text-[3.75rem] md:text-[4.45rem] lg:text-[5rem]"
          >
            Engineering systems that ship fast and stay secure.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-[58ch] text-[1.05rem] leading-[1.68] text-muted-foreground sm:text-[1.125rem]"
          >
            I&apos;m {siteConfig.name}, a {siteConfig.role} at{" "}
            <span className="font-medium text-foreground">
              {siteConfig.company}
            </span>{" "}
            in Kerala. I build DevSecOps platforms, containerized microservices
            on Kubernetes, and fast web products using TypeScript, React, and
            Python.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="/#work"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent-cobalt px-6 text-[14px] font-medium text-accent-cobalt-ink shadow-[0_6px_18px_-6px_rgba(29,78,216,0.55)] transition-all hover:bg-accent-cobalt-hover"
            >
              <span>See selected work</span>
              <IconArrowDown className="h-4 w-4" stroke={1.9} />
            </a>
            <a
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="layer-card layer-card-interactive inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-5 text-[14px] font-medium text-foreground"
            >
              <span>Open resume</span>
              <IconArrowUpRight className="h-4 w-4 text-muted-foreground" stroke={1.85} />
            </a>
            <a
              href="/#contact"
              className="inline-flex h-11 items-center px-3 text-[14px] font-medium text-muted-foreground transition-colors hover:text-accent-cobalt"
            >
              Get in touch
            </a>
          </motion.div>
        </div>

        {/* Distinct raised summary cards sitting above the daylight hero surface */}
        <motion.dl
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3 md:mt-16 md:gap-5"
        >
          <div className="layer-card space-y-1.5 rounded-xl p-5 md:p-6">
            <dt className="flex items-center gap-2 text-[12.5px] font-medium text-accent-teal">
              <span className="h-2 w-2 rounded-full bg-accent-teal" aria-hidden="true" />
              <span>Currently</span>
            </dt>
            <dd className="pt-0.5 text-[15.5px] font-semibold text-foreground">
              {siteConfig.company}
            </dd>
            <dd className="text-[13.5px] text-muted-foreground">
              {siteConfig.role}, {siteConfig.workLocation}
            </dd>
          </div>

          <div className="layer-card space-y-1.5 rounded-xl p-5 md:p-6">
            <dt className="text-[12.5px] font-medium text-accent-cobalt">
              Focus areas
            </dt>
            <dd className="pt-0.5 text-[15.5px] font-semibold text-foreground">
              DevSecOps and full-stack
            </dd>
            <dd className="text-[13.5px] text-muted-foreground">
              Next.js, Python, Kubernetes, GitOps
            </dd>
          </div>

          <div className="layer-card space-y-1.5 rounded-xl p-5 md:p-6">
            <dt className="text-[12.5px] font-medium text-muted-foreground">
              Education
            </dt>
            <dd className="pt-0.5 text-[15.5px] font-semibold text-foreground">
              B.Tech 2025,{" "}
              <span className="font-mono text-[13px] font-normal">
                {educationItem.score}
              </span>
            </dd>
            <dd className="text-[13.5px] text-muted-foreground">
              Sahrdaya CET, KTU
            </dd>
          </div>
        </motion.dl>
      </div>
    </section>
  )
}
