import { useState } from "react"
import {
  portfolioProjects,
  type ProjectCategory,
  type ProjectProps,
} from "@/lib/constants"
import { ProjectCard } from "./project-card"
import { cn } from "@/lib/utils"

type FilterOption = "All" | ProjectCategory

const categories: FilterOption[] = [
  "All",
  "Full-Stack",
  "Web",
  "AR & 3D",
  "Desktop",
]

export const AllProjects = () => {
  const [active, setActive] = useState<FilterOption>("All")

  const filtered =
    active === "All"
      ? portfolioProjects
      : portfolioProjects.filter((project) => project.category === active)

  return (
    <div className="space-y-10">
      {/* Segmented pill tray — tonal depth instead of bottom border */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="inline-flex flex-wrap items-center gap-1 rounded-2xl bg-surface p-1.5 sm:rounded-full"
      >
        {categories.map((category) => {
          const count =
            category === "All"
              ? portfolioProjects.length
              : portfolioProjects.filter((p) => p.category === category).length
          const isSelected = active === category

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActive(category)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-all",
                isSelected
                  ? "bg-card text-foreground shadow-[0_1px_3px_rgba(20,20,19,0.08)]"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span>{category}</span>
              <span
                className={cn(
                  "font-mono text-[11px]",
                  isSelected ? "text-signal" : "text-muted-foreground/70"
                )}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 md:gap-8">
        {filtered.map((project: ProjectProps, idx: number) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>
    </div>
  )
}
