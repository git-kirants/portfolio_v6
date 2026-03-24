import { IconArrowUpRight, IconBrandGithub, IconNotebook, IconArrowRight } from "@tabler/icons-react";
import { motion } from "framer-motion";
import type { ProjectProps } from "@/lib/constants";

export const ProjectCard = ({ 
  project, 
  index,
}: { 
  project: ProjectProps; 
  index: number;
}) => {
  const { id, heading, subheading, techStack, imageUrl } = project;

  // Asymmetric grid spans to fill a 6-column grid (4+2, 6, 2+4, 6)
  const spans = [
    "md:col-span-4", // 2/3 width
    "md:col-span-2", // 1/3 width
    "md:col-span-6", // Full width
    "md:col-span-2", // 1/3 width
    "md:col-span-4", // 2/3 width
    "md:col-span-6", // Full width
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`${spans[index % spans.length]} group relative bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-600 transition-all duration-300 flex flex-col h-full`}
    >
      <div className="aspect-video overflow-hidden">
        <img
          src={imageUrl}
          alt={heading}
          loading="lazy"
          decoding="async"
          style={{ viewTransitionName: `project-image-${id}` }}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
        />
      </div>

      <div className="p-6 md:p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 
              style={{ viewTransitionName: `project-heading-${id}` }}
              className="text-xl sm:text-2xl font-bold tracking-tight mb-2 group-hover:text-primary transition-colors"
            >
              {heading}
            </h3>
            <p className="text-[10px] sm:text-sm text-zinc-500 font-mono uppercase tracking-widest">{subheading}</p>
          </div>
          <div className="flex gap-2">
            {project.sourceCodeUrl && project.sourceCodeUrl !== "#" && (
              <a
                href={project.sourceCodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-400 hover:text-white hover:border-zinc-600 transition-all"
              >
                <IconBrandGithub size={20} />
              </a>
            )}
            <a
              href={`/projects/${id}`}
              className="p-2 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-400 hover:text-white hover:border-zinc-600 transition-all"
            >
              <IconArrowUpRight size={20} />
            </a>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-zinc-900 text-zinc-400 border border-zinc-800 rounded-full text-[10px] font-mono uppercase tracking-wider"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-4 border-t border-zinc-900">
          <a
            href={`/projects/${id}`}
            className="flex items-center gap-1.5 text-xs font-mono text-zinc-600 hover:text-zinc-300 transition-colors mt-4 group w-fit"
          >
            <IconNotebook size={13} />
            <span>Dev Log</span>
            <IconArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};
