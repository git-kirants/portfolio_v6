import { motion } from "framer-motion";
import { IconBrandGithub, IconBrandLinkedin, IconMail } from "@tabler/icons-react";

export const Contact = () => {
  return (
    <section className="py-24 md:py-32" id="contact">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-4 mb-12">
          <span className="text-muted-foreground font-mono text-sm tracking-widest uppercase">/ CONTACT</span>
          <div className="h-1 w-12 bg-primary"></div>
        </div>

        <div className="flex flex-col items-center text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Let&apos;s work together.</h2>
            <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              I&apos;m open to full-time roles, freelance projects, and interesting collaborations.
            </p>
          </motion.div>

          <motion.a
            href="mailto:kiran.t.shibu@gmail.com"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-2xl md:text-5xl font-mono border-b-2 border-zinc-800 hover:border-primary transition-colors pb-2 group flex items-center gap-4 break-all"
          >
            kiran.t.shibu@gmail.com
            <IconMail className="h-8 w-8 text-zinc-500 group-hover:text-primary transition-colors shrink-0" />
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
              <IconBrandGithub className="h-8 w-8" />
            </a>
            <a
              href="https://linkedin.com/in/kiran-t-shibu/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-primary transition-all duration-300"
              aria-label="LinkedIn"
            >
              <IconBrandLinkedin className="h-8 w-8" />
            </a>
            <a
              href="mailto:kiran.t.shibu@gmail.com"
              className="text-zinc-500 hover:text-primary transition-all duration-300"
              aria-label="Email"
            >
              <IconMail className="h-8 w-8" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
