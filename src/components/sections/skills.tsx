import { skillCategories } from "@/lib/constants"
import {
  IconBolt,
  IconBox,
  IconBrandDjango,
  IconBrandDocker,
  IconBrandFigma,
  IconBrandFirebase,
  IconBrandFlutter,
  IconBrandGit,
  IconBrandGithub,
  IconBrandHtml5,
  IconBrandJavascript,
  IconBrandNextjs,
  IconBrandNodejs,
  IconBrandPython,
  IconBrandReact,
  IconBrandSupabase,
  IconBrandTabler,
  IconBrandTailwind,
  IconBrandTypescript,
  IconBrandUnity,
  IconCode,
  IconCoffee,
  IconDatabase,
  IconGitBranch,
  IconHexagons,
  IconServer,
  IconServer2,
  IconStack2,
  type TablerIcon,
} from "@tabler/icons-react"

const iconMap: Record<string, TablerIcon> = {
  IconBrandPython,
  IconBrandTypescript,
  IconBrandJavascript,
  IconCoffee,
  IconCode,
  IconBrandFlutter,
  IconBrandReact,
  IconBrandNextjs,
  IconBrandTailwind,
  IconBrandHtml5,
  IconBrandDjango,
  IconBolt,
  IconBrandNodejs,
  IconServer,
  IconDatabase,
  IconStack2,
  IconBrandSupabase,
  IconBrandFirebase,
  IconBrandDocker,
  IconHexagons,
  IconGitBranch,
  IconBrandGithub,
  IconServer2,
  IconBrandGit,
  IconBrandFigma,
  IconBrandUnity,
  IconBox,
}

const categoryTint: Record<string, string> = {
  Languages: "bg-accent-cobalt-soft text-accent-cobalt",
  Frontend: "bg-accent-teal-soft text-accent-teal",
  "Backend & Data": "bg-accent-cobalt-soft text-accent-cobalt",
  "DevOps & Tools": "bg-accent-teal-soft text-accent-teal",
}

export const Skills = () => {
  return (
    <section id="skills" className="layer-band py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 className="mb-10 font-display text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl md:mb-14">
          Technologies I reach for
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.name}
              className="layer-card space-y-5 rounded-[1.25rem] p-6 md:p-8"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-foreground">
                  {category.name}
                </h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[11.5px] font-medium ${
                    categoryTint[category.name] ?? "bg-well text-muted-foreground"
                  }`}
                >
                  {category.items.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.items.map((skill) => {
                  const Icon = iconMap[skill.icon] ?? IconBrandTabler

                  return (
                    <span
                      key={skill.name}
                      className="layer-well inline-flex cursor-default items-center gap-2 rounded-lg px-3 py-1.5 text-[13.5px] font-medium text-foreground"
                    >
                      <Icon
                        size={15}
                        stroke={1.7}
                        className="text-muted-foreground"
                      />
                      <span>{skill.name}</span>
                    </span>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
