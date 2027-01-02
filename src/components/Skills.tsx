"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Code2, Sparkles, Blocks, Database, Wrench } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { skillGroups, skillNotes } from "@/lib/content";

const icons = [Code2, Sparkles, Blocks, Database, Wrench];

export function Skills() {
  const reduced = useReducedMotion();
  const [activeSkill, setActiveSkill] = useState(skillGroups[0].items[0]);
  return (
    <section id="skills" className="relative z-10 mx-auto w-full max-w-6xl px-5 py-28 sm:px-8">
      <SectionHeading eyebrow="Technical skills" title="Only what I have learned or used."
        subtitle="Explore the tools and concepts behind my work." />
      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {skillGroups.map((group, index) => {
          const Icon = icons[index];
          return (
            <motion.article key={group.id}
              className={`skill-station skill-tone-${index} glass relative rounded-2xl p-6 sm:p-8`}
              initial={reduced ? false : { opacity: 0, y: 22, scale: .98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={reduced ? undefined : { y: -9, scale: 1.025, rotateX: 1 }}
              whileTap={reduced ? undefined : { scale: .99 }}
              viewport={{ once: true, amount: .2 }}
              transition={{ duration: .65, delay: (index % 2) * .1, ease: [.16, 1, .3, 1] }}>
              <span className="station-light" aria-hidden />
              <div className="flex items-center gap-4">
                <Icon size={22} className="text-violet-300" />
                <h3 className="text-xl font-bold">{group.label}</h3>
              </div>
              <p className="mt-3 text-sm text-gray-400">{group.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map(skill => (
                  <button key={skill} type="button" className="chip"
                    data-active={activeSkill === skill} aria-pressed={activeSkill === skill}
                    onClick={() => setActiveSkill(skill)}>{skill}</button>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
      <p className="mt-5 min-h-16 rounded-2xl border border-white/10 bg-white/[.02] p-5 text-sm text-gray-300" aria-live="polite">
        <span className="mr-3 font-mono text-cyan-300">{activeSkill}</span>{skillNotes[activeSkill]}
      </p>
    </section>
  );
}
