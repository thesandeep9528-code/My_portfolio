"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { DsaProgress } from "@/components/DsaProgress";
import { journey, projects } from "@/lib/content";

export function Journey() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 55%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });

  return (
    <section id="journey" className="relative z-10 mx-auto w-full max-w-6xl px-5 py-28 sm:px-8">
      <SectionHeading
        eyebrow="My journey"
        title="From first programs to multi-agent systems."
        subtitle="How the work actually progressed, from coursework to the system I am building now."
      />

      <div ref={ref} className="journey-track relative mt-20 pl-8 md:pl-0">
        <div className="absolute bottom-0 left-[7px] top-0 w-px bg-white/10 md:left-1/2" />
        <motion.div
          className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-gradient-to-b from-violet-500 via-cyan-400 to-violet-400 md:left-1/2"
          style={{ scaleY: reduce ? 1 : scaleY }}
        />
        <ol className="space-y-6">
          {journey.map((step, index) => (
            <motion.li
              key={step.title}
              id={`checkpoint-${index + 1}`}
              initial={reduce ? false : { opacity: 0, x: index % 2 ? -36 : 36, y: 12 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className={`relative md:flex ${index % 2 ? "md:justify-start" : "md:justify-end"}`}
            >
              <span className="journey-marker absolute -left-8 top-7 h-3.5 w-3.5 rounded-full border border-cyan-200/70 bg-[#06b6d4] shadow-[0_0_16px_rgba(34,211,238,0.65)] md:left-1/2 md:-translate-x-1/2" />
              <article className="journey-card glass w-full rounded-2xl p-6 sm:p-7 md:w-[calc(50%-2.5rem)]">
                <p className="font-mono text-xs text-gray-500">0{index + 1}</p>
                <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">{step.title}</h3>
                <p className="mt-3 max-w-3xl leading-relaxed text-gray-400">{step.text}</p>
                {step.title === "DSA and problem-solving" && <DsaProgress />}
                {step.title === "Developing multiple AI projects" && (
                  <div className="journey-project-list mt-5" aria-label="AI projects">
                    {projects.map((project) => (
                      <div key={project.slug} className="journey-project-item">
                        <div className="min-w-0">
                          <h4 className="font-semibold text-gray-100">{project.name}</h4>
                          <p className="mt-1 text-sm leading-relaxed text-gray-400">{project.summary}</p>
                        </div>
                        <div className="mt-2 flex shrink-0 flex-wrap gap-x-4 gap-y-1 sm:mt-0">
                          {project.github ? (
                            <a className="journey-project-link" href={project.github} target="_blank" rel="noreferrer">GitHub</a>
                          ) : <span className="text-xs text-gray-500">GitHub link pending</span>}
                          {project.live ? (
                            <a className="journey-project-link" href={project.live} target="_blank" rel="noreferrer">Live demo</a>
                          ) : <span className="text-xs text-gray-500">Demo link pending</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
