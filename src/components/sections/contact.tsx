import { motion } from "framer-motion";
import { IconBrandGithub, IconBrandLinkedin, IconMail } from "@tabler/icons-react";

export const Contact = () => {
  return (
    <section className="py-16 md:py-32" id="contact">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-4 mb-12">
          <span className="text-muted-foreground font-mono text-xs sm:text-sm tracking-widest uppercase">/ CONTACT</span>
          <div className="h-1 w-12 bg-primary"></div>
        </div>

        <div className="flex flex-col items-center text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight">Let&apos;s work together.</h2>
            <p className="text-zinc-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              I&apos;m open to full-time roles, freelance projects, and interesting collaborations.
            </p>
          </motion.div>

          <motion.a
            href="mailto:kiran.t.shibu@gmail.com"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group relative flex items-center justify-center gap-2 sm:gap-4 w-full"
          >
            <span className="text-lg sm:text-2xl md:text-4xl lg:text-5xl font-mono tracking-tighter sm:tracking-normal border-b-2 border-zinc-800 group-hover:border-primary transition-all duration-300 pb-2 break-all px-2 text-center">
              kiran.t.shibu@gmail.com
            </span>
            <IconMail className="hidden sm:block h-6 w-6 md:h-10 md:w-10 text-zinc-500 group-hover:text-primary group-hover:scale-110 transition-all duration-300 shrink-0 mb-2" />
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center gap-8 pt-8"
          >
            <a
              href="https://github.com/git-kirants"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-primary transition-all duration-300"
              aria-label="GitHub"
            >
              <IconBrandGithub className="h-7 w-7 sm:h-8 sm:w-8" />
            </a>
            <a
              href="https://linkedin.com/in/kiran-t-shibu/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-primary transition-all duration-300"
              aria-label="LinkedIn"
            >
              <IconBrandLinkedin className="h-7 w-7 sm:h-8 sm:w-8" />
            </a>
            <a
              href="mailto:kiran.t.shibu@gmail.com"
              className="text-zinc-500 hover:text-primary transition-all duration-300"
              aria-label="Email"
            >
              <IconMail className="h-7 w-7 sm:h-8 sm:w-8" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
