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
          ? "bg-background/88 shadow-[0_1px_0_rgba(20,20,19,0.06)] backdrop-blur-lg dark:shadow-[0_1px_0_rgba(255,255,255,0.06)]"
          : "bg-transparent",
        className
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        {/* Brand mark + Wordmark */}
        <a
          href="/#home"
          className="group inline-flex items-center gap-2.5 rounded-sm font-serif text-[1.15rem] font-medium tracking-[-0.025em] text-foreground transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
        >
          <BrandLogo size={26} />
          <span>{siteConfig.name}</span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((navItem) => (
            <a
              key={navItem.name}
              href={navItem.link}
              className="rounded-full px-3.5 py-1.5 text-[13.5px] font-normal text-muted-foreground transition-colors hover:bg-secondary/80 hover:text-foreground"
            >
              {navItem.name}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href={siteConfig.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 rounded-full border border-border bg-card px-3.5 py-1.5 text-[13px] font-medium text-foreground shadow-[0_1px_2px_rgba(20,20,19,0.03)] transition-colors hover:border-foreground/25 hover:bg-secondary/70 sm:inline-flex"
          >
            <span>Resume</span>
            <IconArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" stroke={1.75} />
          </a>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary md:hidden"
          >
            {mobileOpen ? (
              <IconX className="h-4 w-4" stroke={1.75} />
            ) : (
              <IconMenu2 className="h-4 w-4" stroke={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="bg-surface/95 px-5 py-4 shadow-[0_12px_32px_-12px_rgba(20,20,19,0.12)] backdrop-blur-lg md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-0.5">
            {navItems.map((navItem) => (
              <a
                key={navItem.name}
                href={navItem.link}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-[15px] text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {navItem.name}
              </a>
            ))}
            <a
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              <span>Download Resume</span>
              <IconArrowUpRight className="h-4 w-4 text-muted-foreground" stroke={1.75} />
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}