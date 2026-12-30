"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { skillGroups, skillNotes } from "@/lib/content";

export function Skills() {
  const reduce = useReducedMotion();
  const [groupId, setGroupId] = useState(skillGroups[0].id);
  const [activeSkill, setActiveSkill] = useState(skillGroups[0].items[0]);
  const group = skillGroups.find((item) => item.id === groupId) ?? skillGroups[0];

  return (
    <section id="skills" className="relative z-10 mx-auto w-full max-w-6xl px-5 py-28 sm:px-8">
      <SectionHeading
        eyebrow="Technical skills"
        title="Only what I have learned or used."
        subtitle="Five stations. Select one to see the tools inside it."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0" role="tablist" aria-label="Skill categories">
          {skillGroups.map((item) => {
            const selected = item.id === group.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setGroupId(item.id);
                  setActiveSkill(item.items[0]);
                }}
                className={`min-w-[180px] rounded-2xl border px-4 py-4 text-left transition lg:min-w-0 ${
                  selected
                    ? "border-cyan-300/40 bg-white/[0.04] shadow-[0_0_40px_rgba(6,182,212,0.08)]"
                    : "border-white/8 bg-white/[0.02] hover:border-white/20"
                }`}
              >
                <span className="block text-sm font-semibold text-white">{item.label}</span>
                <span className="mt-1 block font-mono text-[11px] text-gray-500">{item.items.length} in this station</span>
              </button>
            );
          })}
        </div>

        <div className="glass rounded-3xl p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={group.id}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              <p className="eyebrow">{group.label}</p>
              <p className="mt-3 max-w-xl text-gray-400">{group.summary}</p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {group.items.map((skill, index) => (
                  <motion.button
                    key={skill}
                    type="button"
                    className="chip"
                    data-active={activeSkill === skill}
                    onMouseEnter={() => setActiveSkill(skill)}
                    onFocus={() => setActiveSkill(skill)}
                    onClick={() => setActiveSkill(skill)}
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04 }}
                  >
                    {skill}
                  </motion.button>
                ))}
              </div>
              <p className="mt-8 min-h-12 border-t border-white/8 pt-5 text-sm leading-relaxed text-gray-300">
                <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-300">{activeSkill}</span>
                {skillNotes[activeSkill]}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
