import { useState } from "react"
import { motion } from "framer-motion"
import {
  IconArrowUpRight,
  IconCheck,
  IconCopy,
  IconMail,
} from "@tabler/icons-react"
import { siteConfig } from "@/lib/constants"

export const Contact = () => {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${siteConfig.email}`
    }
  }

  return (
    <section id="contact" className="border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="max-w-3xl space-y-8"
        >
          <p className="text-[13px] font-medium text-muted-foreground">
            Contact
          </p>

          <div className="space-y-4">
            <h2 className="font-serif text-4xl font-normal leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl md:text-[3.75rem]">
              Let&apos;s build something{" "}
              <em className="italic">thoughtful</em> together
              <span className="text-signal">.</span>
            </h2>
            <p className="max-w-[50ch] text-[1.05rem] leading-[1.65] text-muted-foreground">
              Open to full-time engineering roles, freelance builds, and
              interesting technical collaborations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-primary px-6 text-[14.5px] font-medium text-primary-foreground transition-opacity hover:opacity-88"
            >
              <IconMail className="h-4 w-4" stroke={1.75} />
              <span>{siteConfig.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card px-5 text-[14px] font-medium text-foreground shadow-[0_1px_2px_rgba(20,20,19,0.03)] transition-colors hover:border-foreground/25 hover:bg-secondary/70"
            >
              {copied ? (
                <>
                  <IconCheck className="h-4 w-4 text-signal" stroke={2} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <IconCopy className="h-4 w-4 text-muted-foreground" stroke={1.75} />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-6 border-t border-border pt-7">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-[14px] text-muted-foreground transition-colors hover:text-foreground"
            >
              <span>GitHub</span>
              <IconArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" stroke={1.75} />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-[14px] text-muted-foreground transition-colors hover:text-foreground"
            >
              <span>LinkedIn</span>
              <IconArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" stroke={1.75} />
            </a>
            <a
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-[14px] text-muted-foreground transition-colors hover:text-foreground"
            >
              <span>Resume</span>
              <IconArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" stroke={1.75} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
