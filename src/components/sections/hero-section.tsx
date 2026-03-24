import { IconArrowRight, IconMessage, IconChevronDown } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export const HeroSection = () => {
  return (
    <section 
      className="min-h-svh flex flex-col justify-center relative pt-20 md:pt-0 overflow-hidden" 
      id="home"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 z-10 w-full">
        <div className="max-w-5xl space-y-8 md:space-y-12">
          <div className="space-y-6 md:space-y-8">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[0.85] text-foreground"
            >
              BUILDING <br />
              <span className="text-zinc-500 inline-block">THINGS</span> FOR <br />
              THE <span className="text-zinc-200">WEB</span>
              <span className="text-primary">.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl leading-relaxed font-medium"
            >
              Junior Software Engineer at Clockhash Technologies. 
              I specialize in building <span className="text-zinc-200">robust DevSecOps platforms</span>, 
              <span className="text-zinc-200"> scalable full-stack applications</span>, and 
              immersive digital experiences.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
          >
            <Button 
              size="lg" 
              asChild 
              className="h-12 md:h-14 px-8 text-base rounded-full bg-white text-black hover:bg-zinc-200 transition-all duration-300 group shadow-lg shadow-white/5"
            >
              <a href="/#work">
                View My Work
                <IconArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              asChild 
              className="h-12 md:h-14 px-8 text-base rounded-full border-zinc-800 bg-transparent hover:bg-zinc-900/50 hover:border-zinc-700 transition-all duration-300"
            >
              <a href="/#contact">
                <IconMessage className="mr-2 h-4 w-4" />
                Get in Touch
              </a>
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Background Accent */}
      <div className="absolute top-1/2 -right-20 -translate-y-1/2 hidden xl:block opacity-[0.03] pointer-events-none select-none">
        <div className="text-[40rem] font-bold tracking-tighter text-white leading-none">
          K
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-mono">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <IconChevronDown className="w-4 h-4 text-zinc-500" />
        </motion.div>
      </motion.div>
    </section>
  );
};
