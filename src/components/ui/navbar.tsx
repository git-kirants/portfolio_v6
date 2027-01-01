import { useEffect, useState } from "react"
import { IconMenu2, IconX, IconArrowUpRight } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { siteConfig } from "@/lib/constants"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { BrandLogo } from "@/components/ui/brand-logo"

export interface NavItem {
  name: string
  link: string
}

export const Navbar = ({
  navItems,
  className,
}: {
  navItems: NavItem[]
  className?: string
}) => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const closeOnSwap = () => setMobileOpen(false)
    document.addEventListener("astro:before-swap", closeOnSwap)
    return () => document.removeEventListener("astro:before-swap", closeOnSwap)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-200",
        scrolled
          ? "bg-card/85 shadow-[0_1px_0_rgba(15,23,42,0.08),0_8px_24px_-16px_rgba(15,23,42,0.18)] backdrop-blur-xl dark:bg-background/85 dark:shadow-[0_1px_0_rgba(255,255,255,0.07),0_10px_28px_-18px_rgba(0,0,0,0.65)]"
          : "bg-transparent",
        className
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <a
          href="/#home"
          className="inline-flex items-center gap-2.5 rounded-md font-display text-[1.08rem] font-semibold tracking-[-0.02em] text-foreground transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <BrandLogo size={26} />
          <span>{siteConfig.name}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="layer-well hidden items-center gap-0.5 rounded-full p-1 md:flex"
        >
          {navItems.map((navItem) => (
            <a
              key={navItem.name}
              href={navItem.link}
              className="rounded-full px-3.5 py-1.5 text-[13.5px] font-medium text-muted-foreground transition-colors hover:bg-card hover:text-foreground hover:shadow-[0_1px_2px_rgba(15,23,42,0.08)]"
            >
              {navItem.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={siteConfig.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="layer-card hidden items-center gap-1 rounded-full px-3.5 py-1.5 text-[13px] font-medium text-foreground transition-colors hover:text-accent-cobalt sm:inline-flex"
          >
            <span>Resume</span>
            <IconArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" stroke={1.9} />
          </a>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="layer-card inline-flex h-8 w-8 items-center justify-center rounded-full text-foreground md:hidden"
          >
            {mobileOpen ? (
              <IconX className="h-4 w-4" stroke={1.85} />
            ) : (
              <IconMenu2 className="h-4 w-4" stroke={1.85} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="bg-card/95 px-5 py-4 shadow-[0_16px_36px_-14px_rgba(15,23,42,0.22)] backdrop-blur-xl md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {navItems.map((navItem) => (
              <a
                key={navItem.name}
                href={navItem.link}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-[15px] font-medium text-muted-foreground transition-colors hover:bg-well hover:text-foreground"
              >
                {navItem.name}
              </a>
            ))}
            <a
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-accent-cobalt px-4 py-2.5 text-sm font-medium text-accent-cobalt-ink transition-colors hover:bg-accent-cobalt-hover"
            >
              <span>Download resume</span>
              <IconArrowUpRight className="h-4 w-4" stroke={1.85} />
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}