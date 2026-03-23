import { IconArrowRight, IconMessage } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export const HeroSection = () => {
  return (
    <section className="min-h-svh flex flex-col justify-center relative pt-20" id="home">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-4 mb-8">
          <span className="text-muted-foreground font-mono text-sm tracking-widest uppercase">/ INTRODUCTION</span>
          <div className="h-1 w-12 bg-primary"></div>
        </div>

        <div className="max-w-5xl space-y-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.9] text-foreground"
          >
            BUILDING <span className="text-muted-foreground">THINGS</span> FOR THE <span className="text-muted-foreground">WEB</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-xl md:text-2xl text-zinc-400 max-w-3xl leading-relaxed"
          >
            Junior Software Engineer at Clockhash Technologies, Kochi. I build DevSecOps platforms, full-stack web apps, and the occasional AR experience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
          >
            <Button size="lg" asChild className="h-14 px-8 text-lg rounded-full bg-white text-black hover:bg-zinc-200 transition-colors group">
              <a href="#work">
                View My Work
                <IconArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button variant="ghost" size="lg" asChild className="h-14 px-8 text-lg rounded-full border border-zinc-800 hover:bg-zinc-900 transition-colors">
              <a href="#contact">
                <IconMessage className="mr-2 h-5 w-5" />
                Get in Touch
              </a>
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Subtle background element */}
      <div className="absolute bottom-10 right-10 hidden lg:block opacity-20">
        <div className="text-[20rem] font-bold tracking-tighter text-zinc-800 leading-none select-none">
          K
        </div>
      </div>
    </section>
  );
};
