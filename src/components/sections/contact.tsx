import { useState } from "react"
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
    <section id="contact" className="layer-band py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="anchor-panel rounded-[1.5rem] p-8 sm:p-12 md:p-16">
          <div className="max-w-3xl space-y-6">
            <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-slate-50 sm:text-5xl">
              Let&apos;s build something useful together.
            </h2>
            <p className="max-w-[52ch] text-[1.05rem] leading-[1.68] text-slate-300">
              Open to full-time engineering roles, freelance builds, and
              interesting technical collaborations.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-blue-500 px-6 text-[14.5px] font-medium text-white shadow-[0_8px_22px_-6px_rgba(59,130,246,0.6)] transition-colors hover:bg-blue-400"
              >
                <IconMail className="h-4 w-4" stroke={1.85} />
                <span>{siteConfig.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white/10 px-5 text-[14px] font-medium text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur transition-colors hover:bg-white/16"
              >
                {copied ? (
                  <>
                    <IconCheck className="h-4 w-4 text-teal-300" stroke={2.1} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <IconCopy className="h-4 w-4 text-slate-300" stroke={1.8} />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-5">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14px] font-medium text-slate-300 transition-colors hover:text-white"
              >
                <span>GitHub</span>
                <IconArrowUpRight className="h-3.5 w-3.5" stroke={1.85} />
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14px] font-medium text-slate-300 transition-colors hover:text-white"
              >
                <span>LinkedIn</span>
                <IconArrowUpRight className="h-3.5 w-3.5" stroke={1.85} />
              </a>
              <a
                href={siteConfig.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14px] font-medium text-slate-300 transition-colors hover:text-white"
              >
                <span>Resume</span>
                <IconArrowUpRight className="h-3.5 w-3.5" stroke={1.85} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
