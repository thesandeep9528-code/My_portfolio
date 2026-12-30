"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { journey } from "@/lib/content";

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

      <div ref={ref} className="relative mt-16 pl-8 sm:pl-12">
        <div className="absolute bottom-0 left-[7px] top-0 w-px bg-white/10 sm:left-[9px]" />
        <motion.div
          className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-gradient-to-b from-violet-500 via-cyan-400 to-violet-400 sm:left-[9px]"
          style={{ scaleY: reduce ? 1 : scaleY }}
        />
        <ol className="space-y-6">
          {journey.map((step, index) => (
            <motion.li
              key={step.title}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: 0.04 }}
              className="relative"
            >
              <span className="absolute -left-8 top-7 h-3.5 w-3.5 rounded-full border border-cyan-200/70 bg-[#050508] shadow-[0_0_16px_rgba(34,211,238,0.65)] sm:-left-12" />
              <article className="glass rounded-3xl p-6 sm:p-7">
                <p className="font-mono text-xs text-gray-500">0{index + 1}</p>
                <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">{step.title}</h3>
                <p className="mt-3 max-w-3xl leading-relaxed text-gray-400">{step.text}</p>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
