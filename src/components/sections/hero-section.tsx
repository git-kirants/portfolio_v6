import { IconArrowRight, IconArrowUpRight } from "@tabler/icons-react"
import { motion } from "framer-motion"
import { educationItem, siteConfig } from "@/lib/constants"

export const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative bg-background pt-32 pb-20 md:pt-44 md:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 text-[13.5px] font-medium text-muted-foreground"
          >
            {siteConfig.role} at {siteConfig.company}
            <span className="mx-2 text-muted-foreground/40">·</span>
            {siteConfig.location}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[2.9rem] font-normal leading-[1.03] tracking-[-0.03em] text-foreground sm:text-[4.15rem] md:text-[4.85rem] lg:text-[5.5rem]"
          >
            Engineering systems that ship fast and stay{" "}
            <em className="italic text-foreground/85">secure</em>
            <span className="text-signal">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-[54ch] text-[1.05rem] leading-[1.65] text-muted-foreground sm:text-[1.15rem] md:mt-8"
          >
            I build DevSecOps platforms, containerized microservices on
            Kubernetes, and fast full-stack web applications with TypeScript,
            React, and Python.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-3 md:mt-11"
          >
            <a
              href="/#work"
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-[14px] font-medium text-primary-foreground transition-opacity hover:opacity-88"
            >
              <span>Explore work</span>
              <IconArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                stroke={1.75}
              />
            </a>
            <a
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-surface px-5 text-[14px] font-medium text-foreground transition-colors hover:bg-accent"
            >
              <span>View resume</span>
              <IconArrowUpRight className="h-4 w-4 text-muted-foreground" stroke={1.75} />
            </a>
            <a
              href="/#contact"
              className="inline-flex h-11 items-center px-3 text-[14px] text-muted-foreground transition-colors hover:text-foreground"
            >
              Get in touch
            </a>
          </motion.div>
        </div>

        {/* Tonal summary cards using proximity & figure-ground instead of divider lines */}
        <motion.dl
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3 md:mt-24 md:gap-5"
        >
          <div className="space-y-1.5 rounded-2xl bg-surface p-6">
            <dt className="text-[12.5px] font-medium text-muted-foreground">
              Currently
            </dt>
            <dd className="text-[15.5px] font-medium text-foreground">
              {siteConfig.company}
            </dd>
            <dd className="text-[13.5px] text-muted-foreground">
              {siteConfig.role} · {siteConfig.workLocation}
            </dd>
          </div>

          <div className="space-y-1.5 rounded-2xl bg-surface p-6">
            <dt className="text-[12.5px] font-medium text-muted-foreground">
              Focus areas
            </dt>
            <dd className="text-[15.5px] font-medium text-foreground">
              DevSecOps &amp; Full-Stack
            </dd>
            <dd className="text-[13.5px] text-muted-foreground">
              Next.js, Python, Kubernetes, GitOps
            </dd>
          </div>

          <div className="space-y-1.5 rounded-2xl bg-surface p-6">
            <dt className="text-[12.5px] font-medium text-muted-foreground">
              Education
            </dt>
            <dd className="text-[15.5px] font-medium text-foreground">
              B.Tech, 2025 ·{" "}
              <span className="font-mono text-[13px] font-normal">
                {educationItem.score}
              </span>
            </dd>
            <dd className="text-[13.5px] text-muted-foreground">
              Sahrdaya CET · KTU
            </dd>
          </div>
        </motion.dl>
      </div>
    </section>
  )
}
