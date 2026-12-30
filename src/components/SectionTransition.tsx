"use client";

import { useEffect, useState } from "react";

const labels: Record<string, string> = {
  about: "Who I Am",
  skills: "Skills",
  projects: "Projects",
  journey: "Learning Journey",
  experience: "Professional Journey",
  building: "Now Building",
  achievements: "Achievements",
  "coding-universe": "Coding Universe",
  contact: "Get in Touch",
};

export function SectionTransition() {
  const [cue, setCue] = useState<{ label: string; key: number } | null>(null);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0;
    let sequence = 0;
    const observer = new IntersectionObserver(entries => {
      if (reduced.matches || window.innerWidth < 768) return;
      const entry = entries.find(item => item.isIntersecting);
      if (!entry) return;
      const label = labels[entry.target.id];
      if (!label) return;
      window.clearTimeout(timer);
      setCue({ label, key: ++sequence });
      timer = window.setTimeout(() => setCue(null), 1900);
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
    Object.keys(labels).forEach(id => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => { observer.disconnect(); window.clearTimeout(timer); };
  }, []);
  if (!cue) return null;
  return (
    <div key={cue.key} className="section-cue" aria-hidden>
      <span className="section-cue-eye"><span /></span>
      <span className="section-cue-label">{cue.label}</span>
    </div>
  );
}
