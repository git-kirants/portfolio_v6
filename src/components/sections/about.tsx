import { motion } from "framer-motion";

export const About = () => {
  return (
    <section className="py-16 md:py-32" id="about">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-4 mb-12">
          <span className="text-muted-foreground font-mono text-xs sm:text-sm tracking-widest uppercase">/ ABOUT</span>
          <div className="h-1 w-12 bg-primary"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight leading-tight mb-8">
              &quot;I like building things that are <span className="text-muted-foreground">fast</span>, <span className="text-muted-foreground">secure</span>, and actually <span className="text-muted-foreground">ship</span>.&quot;
            </h2>
            <div className="space-y-6 text-zinc-400 text-base sm:text-lg leading-relaxed">
              <p>
                I&apos;m a Junior Software Engineer based in Thrissur, Kerala, currently working at Clockhash Technologies in Kochi. My day job involves building DevSecOps tooling — microservices, CI/CD pipelines, and integrating security scanners into developer workflows.
              </p>
              <p>
                Before that I interned at Ziuke Infotech (Django/Python web apps) and Cygnus IT Solutions (Flutter mobile apps). I graduated from Sahrdaya College of Engineering and Technology in 2025 with a B.Tech from APJ Abdul Kalam Technological University.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 md:p-8 space-y-8"
          >
            <div className="space-y-4">
              <span className="text-[10px] sm:text-xs font-mono text-muted-foreground uppercase tracking-widest">Key Facts</span>
              <dl className="space-y-4 font-mono text-xs sm:text-sm">
                <div className="flex justify-between border-b border-zinc-800 pb-2">
                  <dt className="text-zinc-500">/ Based in</dt>
                  <dd>Thrissur, Kerala</dd>
                </div>
                <div className="flex justify-between border-b border-zinc-800 pb-2">
                  <dt className="text-zinc-500">/ Currently at</dt>
                  <dd>Clockhash Technologies</dd>
                </div>
                <div className="flex justify-between border-b border-zinc-800 pb-2">
                  <dt className="text-zinc-500">/ Role</dt>
                  <dd>Junior Software Engineer</dd>
                </div>
                <div className="flex justify-between border-b border-zinc-800 pb-2">
                  <dt className="text-zinc-500">/ Degree</dt>
                  <dd>B.Tech, 2025 — CGPA 7.86</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-zinc-500">/ Focus</dt>
                  <dd>Full-Stack + DevSecOps</dd>
                </div>
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
