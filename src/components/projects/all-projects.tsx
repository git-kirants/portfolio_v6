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
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="layer-well inline-flex flex-wrap items-center gap-1 rounded-2xl p-1.5 sm:rounded-full"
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
                  ? "layer-card text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span>{category}</span>
              <span
                className={cn(
                  "font-mono text-[11px]",
                  isSelected ? "text-accent-cobalt" : "text-muted-foreground/80"
                )}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 md:gap-7">
        {filtered.map((project: ProjectProps, idx: number) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>
    </div>
  )
}
