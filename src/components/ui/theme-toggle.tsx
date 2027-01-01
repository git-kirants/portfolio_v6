import { IconMoon, IconSun } from "@tabler/icons-react"

export const ThemeToggle = () => {
  const handleToggle = () => {
    const isDark = document.documentElement.classList.toggle("dark")
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light")
    } catch {
      // ignore storage errors in restricted contexts
    }
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="Toggle color theme"
      title="Toggle theme"
      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-muted-foreground transition-colors hover:border-border hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
    >
      <IconSun className="hidden h-4 w-4 dark:block" stroke={1.75} />
      <IconMoon className="block h-4 w-4 dark:hidden" stroke={1.75} />
    </button>
  )
}
