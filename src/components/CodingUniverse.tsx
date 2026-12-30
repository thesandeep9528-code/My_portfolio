"use client";

import { ArrowUpRight, Github, Sparkles, Pause, Play } from "lucide-react";
import type { CSSProperties } from "react";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { dsaProfile, profile, projects } from "@/lib/content";

const planets = [
  ...projects.filter(project => project.github).map(project => ({ name: project.name, url: project.github })),
  { name: "SmartMed", url: "https://github.com/thesandeep9528-code/SmartMed-Project-new" },
  { name: "HACKTOBER", url: "https://github.com/thesandeep9528-code/HACKATOBER" },
];

export function CodingUniverse() {
  const [paused, setPaused] = useState(false);
  return (
    <section id="coding-universe" className="relative z-10 mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeading eyebrow="Coding universe" title="Problems, projects and orbits."
        subtitle="My Striver DSA progress and GitHub repositories in one place." />
      <div className="universe-grid mt-10 grid gap-5 lg:grid-cols-2">
        <Reveal>
          <article className="universe-card glass h-full">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xl font-bold">DSA Intelligence</h3>
              <Sparkles size={19} className="text-amber-300" />
            </div>
            <p className="mt-2 text-sm text-gray-400">Striver A2Z · TakeUForward</p>
            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-amber-300">{dsaProfile.solved}</span>
              <span className="font-mono text-sm text-gray-400">/ {dsaProfile.total} solved</span>
            </div>
            <div className="mt-5 space-y-3">
              {dsaProfile.levels.map(level => (
                <div key={level.name}>
                  <div className="mb-1 flex justify-between font-mono text-xs text-gray-400">
                    <span>{level.name}</span><span>{level.solved} / {level.total}</span>
                  </div>
                  <div className="dsa-bar" role="progressbar" aria-label={level.name}
                    aria-valuemin={0} aria-valuemax={level.total} aria-valuenow={level.solved}>
                    <span style={{ width: `${level.solved / level.total * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-2">
              {[
                ["Contributions", dsaProfile.contributions],
                ["Active days", dsaProfile.activeDays],
                ["Best streak", dsaProfile.bestStreak],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl border border-white/10 bg-white/[.02] p-3">
                  <p className="text-xl font-bold text-cyan-300">{value}</p>
                  <p className="font-mono text-[10px] text-gray-400">{label}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-gray-500">Public profile snapshot · 12-month contributions</p>
            <a className="btn-quiet mt-5" href={dsaProfile.url} target="_blank" rel="noreferrer">
              Explore Striver profile <ArrowUpRight size={15} />
            </a>
          </article>
        </Reveal>
        <Reveal delay={.1}>
          <article className="universe-card glass h-full">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xl font-bold">GitHub Orbitals</h3>
              <Github size={20} className="text-violet-300" />
            </div>
            <p className="mt-2 text-sm text-gray-400">Select a planet to open its repository.</p>
            <div className={`orbit-system ${paused ? "orbit-paused" : ""}`}>
              <a className="orbit-sun" href={profile.github} target="_blank" rel="noreferrer" aria-label="Sandeep's GitHub profile">
                <Github size={24} />
              </a>
              {planets.map((planet, index) => {
                const style = {
                  "--orbit-inset": `${8 + index * 7}%`,
                  "--orbit-time": `${22 + index * 7}s`,
                  "--orbit-delay": `-${(22 + index * 7) * (index / planets.length + .08)}s`,
                  "--planet-color": ["#a78bfa", "#22d3ee", "#fbbf24", "#34d399", "#fb7185"][index % 5],
                } as CSSProperties;
                return (
                  <div key={planet.url} className="orbit-ring" style={style}>
                    <a className="orbit-planet" href={planet.url} target="_blank" rel="noreferrer" aria-label={planet.name + " repository"}>
                      <span className="planet-dot" /><span className="planet-name">{planet.name}</span>
                    </a>
                  </div>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-2">
              <a className="btn-quiet" href={profile.github} target="_blank" rel="noreferrer">
                GitHub profile <ArrowUpRight size={15} />
              </a>
              <button type="button" className="btn-quiet" onClick={() => setPaused(value => !value)} aria-pressed={paused}>
                {paused ? <Play size={14} /> : <Pause size={14} />} {paused ? "Resume orbit" : "Pause orbit"}
              </button>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
