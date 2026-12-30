"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ActionLink } from "@/components/ActionLink";
import { Magnetic } from "@/components/Magnetic";
import { pathWords, profile } from "@/lib/content";

const satellites = [
  { label: "LLM", position: "left-1/2 top-1 -translate-x-1/2" },
  { label: "RAG", position: "right-1 top-1/2 -translate-y-1/2" },
  { label: "Python", position: "bottom-1 left-1/2 -translate-x-1/2" },
  { label: "MCP", position: "left-1 top-1/2 -translate-y-1/2" },
];

export function Hero() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const words = profile.headline.split(" ");

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % pathWords.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [reduce]);

  return (
    <section id="hero" className="relative z-10 flex min-h-screen items-center justify-center px-5 pb-20 pt-28 sm:px-8">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <Orbit reduce={Boolean(reduce)} />

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="mt-8 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.28em] text-gray-400"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.9)]" />
          Hello, I&apos;m
        </motion.p>

        <h1 className="mt-4 text-[clamp(3.3rem,10vw,6.6rem)] font-black leading-[0.88] tracking-[-0.045em]">
          <span className="name-violet block">{profile.firstName.toUpperCase()}</span>
          <span className="name-cyan block">{profile.lastName.toUpperCase()}</span>
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="mt-5 text-base font-semibold text-cyan-400 sm:text-lg"
        >
          {profile.roleLine}
        </motion.p>

        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-400 sm:text-xl">
          {words.map((word, wordIndex) => (
            <motion.span
              key={`${word}-${wordIndex}`}
              className="inline-block"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + wordIndex * 0.045, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
              {wordIndex < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          ))}
        </p>

        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
          className="mt-4 max-w-xl text-sm leading-relaxed text-gray-500 sm:text-base"
        >
          {profile.intro}
        </motion.p>

        <div className="mt-6 flex h-8 items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-gray-500">
          <span>Path</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={pathWords[index]}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="text-cyan-200"
            >
              {pathWords[index]}
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <Magnetic>
            <a href="#projects" className="btn-primary min-w-44">
              Explore My Work
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#contact" className="btn-ghost min-w-44">
              Let&apos;s Connect
            </a>
          </Magnetic>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <ActionLink
            href={profile.github || undefined}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-gray-200 transition hover:border-cyan-300/40 hover:text-white"
            pendingTitle="GitHub is not linked yet."
            pendingBody="The GitHub icon is ready. A profile URL has not been added, so there is no public profile to open."
          >
            <Github size={18} />
            <span className="sr-only">GitHub</span>
          </ActionLink>
          <ActionLink
            href={profile.linkedin || undefined}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-gray-200 transition hover:border-cyan-300/40 hover:text-white"
            pendingTitle="LinkedIn is not linked yet."
            pendingBody="The LinkedIn icon is ready. A profile URL has not been added, so there is no public profile to open."
          >
            <Linkedin size={18} />
            <span className="sr-only">LinkedIn</span>
          </ActionLink>
        </div>

        <a href="#about" className="mt-14 flex flex-col items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-gray-500">
          Scroll to explore
          <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1">
            <span className="animate-rise h-2 w-1 rounded-full bg-white/70" />
          </span>
        </a>
      </div>
    </section>
  );
}

function Orbit({ reduce }: { reduce: boolean }) {
  return (
    <div
      className="relative h-64 w-64 sm:h-72 sm:w-72"
      onMouseMove={(event) => {
        if (reduce) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const rx = ((event.clientY - rect.top) / rect.height - 0.5) * -8;
        const ry = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
        event.currentTarget.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }}
      onMouseLeave={(event) => {
        event.currentTarget.style.transform = "perspective(700px) rotateX(0deg) rotateY(0deg)";
      }}
      style={{ transition: "transform 0.45s ease" }}
    >
      <div aria-hidden className="portrait-halo" />
      <div aria-hidden className="portrait-pulse" />
      <div
        className={`absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-cyan-300/30 sm:h-48 sm:w-48 ${reduce ? "" : "orbit-spin"}`}
      />
      <div className="absolute left-1/2 top-1/2 h-[7.5rem] w-[7.5rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(from_120deg,#8b5cf6,#06b6d4,#8b5cf6)] p-[2px] shadow-[0_0_48px_rgba(139,92,246,0.35)]">
        <div className="relative h-full w-full overflow-hidden rounded-full bg-[#07070e]">
          <Image
            src="/sandeep-portrait.jpeg"
            alt="Portrait of Sandeep Kumar"
            fill
            sizes="120px"
            priority
            className="object-cover object-[50%_35%]"
          />
          <span aria-hidden className="portrait-scan" />
        </div>
      </div>
      {satellites.map((node) => (
        <span
          key={node.label}
          className={`absolute whitespace-nowrap rounded-full border border-cyan-300/30 bg-[#0c0c16]/95 px-2.5 py-1 font-mono text-[10px] tracking-wide text-cyan-100 shadow-[0_0_18px_rgba(6,182,212,0.25)] ${node.position}`}
        >
          {node.label}
        </span>
      ))}
    </div>
  );
}
