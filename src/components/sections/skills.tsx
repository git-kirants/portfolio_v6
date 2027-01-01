import { skillCategories } from "@/lib/constants"
import { motion } from "framer-motion"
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

export const Skills = () => {
  return (
    <section id="skills" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-14 space-y-3 md:mb-16">
          <p className="text-[13px] font-medium text-muted-foreground">
            Skills &amp; tooling
          </p>
          <h2 className="font-serif text-3xl font-normal tracking-[-0.025em] text-foreground sm:text-4xl md:text-[2.75rem]">
            Technologies I reach for
          </h2>
        </div>

        <div className="divide-y divide-border border-t border-b border-border">
          {skillCategories.map((category) => (
            <div
              key={category.name}
              className="grid grid-cols-1 items-start gap-5 py-8 md:grid-cols-[240px_1fr] md:gap-12 md:py-9"
            >
              <div className="pt-1">
                <h3 className="text-[13.5px] font-medium text-muted-foreground">
                  {category.name}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.items.map((skill, idx) => {
                  const Icon = iconMap[skill.icon] ?? IconBrandTabler

                  return (
                    <motion.span
                      key={skill.name}
                      initial={false}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.2,
                        delay: idx * 0.015,
                        ease: "easeOut",
                      }}
                      className="group inline-flex cursor-default items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-[13.5px] text-foreground shadow-[0_1px_2px_rgba(20,20,19,0.025)] transition-colors hover:border-foreground/25 hover:bg-secondary/60"
                    >
                      <Icon
                        size={15}
                        stroke={1.6}
                        className="text-muted-foreground transition-colors group-hover:text-foreground"
                      />
                      <span>{skill.name}</span>
                    </motion.span>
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
