/**
 * @file Skills Component
 * @description Renders a categorized view of technology stack.
 * Optimized for bundle size and hydration performance.
 */

import { techCardsItems } from "@/lib/constants";
import { motion } from "framer-motion";

/**
 * TREE-SHAKING: Individual Icon Imports
 * To avoid bundling the entire @tabler/icons-react library (multi-megabyte scale),
 * we only import the specific icons used in the skill cards.
 */
import {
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
  IconBrandSupabase,
  IconBrandFirebase,
  IconBrandDocker,
  IconHexagons,
  IconGitBranch,
  IconBrandGithub,
  IconServer2,
  IconBrandGit,
  IconBrandFigma,
  IconBox,
  IconBrandTabler,
  type TablerIcon
} from "@tabler/icons-react";

/**
 * STATIC LOOKUP: Mapping icons from constants
 * Using a static map instead of dynamic string evaluation in the render loop 
 * ensures predictable lookups and better performance.
 */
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
  IconBrandSupabase,
  IconBrandFirebase,
  IconBrandDocker,
  IconHexagons,
  IconGitBranch,
  IconBrandGithub,
  IconServer2,
  IconBrandGit,
  IconBrandFigma,
  IconBox,
};

const categories = [
  { name: "Languages", range: [0, 6] },
  { name: "Frontend", range: [6, 10] },
  { name: "Backend", range: [10, 17] },
  { name: "DevOps & Tools", range: [17, 25] },
];

export const Skills = () => {
  return (
    <section className="py-16 md:py-32" id="skills">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-4 mb-12 md:mb-16">
          <span className="text-muted-foreground font-mono text-xs sm:text-sm tracking-widest uppercase">/ SKILLS</span>
          <div className="h-1 w-12 bg-primary"></div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-foreground">What I work with</h2>
        </div>

        <div className="space-y-8 md:space-y-12">
          {categories.map((category, catIdx) => (
            <div 
              key={category.name}
              className={`grid grid-cols-1 md:grid-cols-[160px_1fr] gap-4 md:gap-12 items-start pb-8 md:pb-12 ${
                catIdx !== categories.length - 1 ? "border-b border-zinc-800/50" : ""
              }`}
            >
              <div className="pt-1">
                <span className="text-[10px] sm:text-xs font-mono font-medium text-zinc-500 uppercase tracking-[0.2em]">
                  {category.name}
                </span>
              </div>
              
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {techCardsItems.slice(category.range[0], category.range[1]).map((skill, idx) => {
                  const Icon = iconMap[skill.icon] || IconBrandTabler;
                  
                  return (
                    /**
                     * ANIMATION: Simple and Snappy
                     * We use a low vertical offset (y: 4) and short duration for 
                     * an elegant entrance that doesn't obstruct content.
                     * We use 'animate' instead of 'whileInView' because this component 
                     * is already deferred via 'client:visible'.
                     */
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ 
                        duration: 0.2,
                        delay: idx * 0.02,
                        ease: "easeOut"
                      }}
                      className="group flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 md:px-4 md:py-2.5 hover:border-zinc-600 hover:bg-zinc-800/60 transition-all cursor-default"
                    >
                      <Icon 
                        size={14} 
                        stroke={1.5} 
                        className="text-zinc-400 group-hover:text-primary transition-colors sm:size-4" 
                      />
                      <span className="text-xs sm:text-sm font-medium text-zinc-300">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
