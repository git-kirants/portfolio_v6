import { IconArrowLeft, IconBrandGithub, IconExternalLink } from "@tabler/icons-react";
import { motion } from "framer-motion";
import type { ProjectProps } from "@/lib/constants";

const getHostname = (url: string): string => {
  try {
    return new URL(url).hostname.replace("www.", "");
  } catch {
    return "";
  }
};

export const ProjectHero = ({ project }: { project: ProjectProps }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pt-24 pb-16 md:pt-32 md:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <a
          href="/#work"
          className="flex items-center gap-1.5 text-xs font-mono text-zinc-600 hover:text-zinc-400 transition-colors mb-12 group w-fit"
        >
          <IconArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform" />
          Back to projects
        </a>

        <div className="grid md:grid-cols-3 gap-12 md:gap-24 items-start">
          {/* Left: heading + description */}
          <div className="md:col-span-2 space-y-8">
            <div className="aspect-video overflow-hidden rounded-2xl mb-12 border border-zinc-800">
              <img
                src={project.imageUrl}
                alt={project.heading}
                loading="eager"
                decoding="async"
                style={{ viewTransitionName: `project-image-${project.id}` }}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-6">
              <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
                / PROJECT
              </span>
              <h1 
                style={{ viewTransitionName: `project-heading-${project.id}` }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-foreground leading-[0.9]"
              >
                {project.heading}
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-zinc-400 leading-relaxed font-light">
              {project.subheading}
            </p>
            <p className="text-sm md:text-base text-zinc-500 leading-relaxed max-w-2xl">
              {project.description}
            </p>
          </div>

          {/* Right: stack + links — slightly offset from heading top */}
          <div className="space-y-6 mt-10 md:mt-12">
            {/* Tech Stack */}
            <div>
              <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-3 block">
                Stack
              </span>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="bg-zinc-900 border border-zinc-800 rounded-full px-3 py-1 text-xs font-mono text-zinc-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="border-t border-zinc-800 pt-6">
              <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-3 block">
                Links
              </span>
              <div className="flex flex-col gap-3">
                {project.liveDemoUrl && project.liveDemoUrl !== "#" && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white text-black rounded-xl px-4 py-3 text-sm flex items-center justify-between hover:bg-zinc-200 transition-colors group"
                  >
                    <span className="flex items-center gap-2">
                      <IconExternalLink size={16} />
                      Live Demo
                    </span>
                    <span className="text-xs opacity-50 font-mono">
                      {getHostname(project.liveDemoUrl)}
                    </span>
                  </a>
                )}
                {project.sourceCodeUrl && project.sourceCodeUrl !== "#" && (
                  <a
                    href={project.sourceCodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-zinc-800 rounded-xl px-4 py-3 text-sm flex items-center justify-between hover:border-zinc-600 transition-colors text-zinc-400 hover:text-zinc-200 group"
                  >
                    <span className="flex items-center gap-2">
                      <IconBrandGithub size={16} />
                      Source Code
                    </span>
                    <span className="text-xs opacity-40 font-mono">GitHub ↗</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-800 mt-24" />
      </motion.div>
    </div>
  );
};