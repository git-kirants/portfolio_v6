import { motion } from "framer-motion";
import type { ProjectProps } from "@/lib/constants";

export const ProjectDevLog = ({ project }: { project: ProjectProps }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pb-24 md:pb-32">
      <div className="grid md:grid-cols-3 gap-12 md:gap-24">
        <div className="flex flex-col gap-4 mb-16 md:sticky md:top-24 h-fit">
          <span className="text-muted-foreground font-mono text-sm tracking-widest uppercase">
            / DEV LOG
          </span>
          <div className="h-1 w-12 bg-primary"></div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter leading-tight">
            Engineering<br className="hidden md:block"/> Process
          </h2>
          <p className="text-sm text-zinc-500 max-w-xs leading-relaxed">
            A chronological log of technical challenges, decisions, and solutions encountered during development.
          </p>
        </div>

        <div className="md:col-span-2 flex flex-col gap-12">
          {project.devLog.map((entry, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              className="flex flex-col gap-6 group"
            >
              <div className="flex flex-col gap-4">
                {/* Entry header row */}
                <div className="flex items-center gap-4">
                  <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest bg-zinc-900/50 px-2 py-1 rounded">
                    {entry.iteration}
                  </span>
                  <div className="h-px flex-1 bg-zinc-800" />
                  <span className="text-xs font-mono text-zinc-600">
                    {entry.date}
                  </span>
                </div>

                {/* Challenge */}
                <div className="pl-0 md:pl-4 border-l-2 border-transparent group-hover:border-zinc-800 transition-colors">
                  <p className="text-base md:text-lg text-zinc-300 leading-relaxed font-light">
                    {entry.challenge}
                  </p>
                </div>

                {/* Fix */}
                <div className="flex gap-4 pl-0 md:pl-4 mt-2">
                  <div className="w-0.5 bg-primary/40 shrink-0 mt-1.5 h-auto self-stretch" />
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-mono text-primary/60 uppercase tracking-widest">
                      → Solution
                    </span>
                    <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
                      {entry.fix}
                    </p>
                  </div>
                </div>
              </div>

              {index !== project.devLog.length - 1 && (
                <div className="h-px bg-zinc-900 my-4" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
