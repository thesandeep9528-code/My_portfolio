"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import Image from "next/image";
import { ActionLink } from "@/components/ActionLink";
import { Magnetic } from "@/components/Magnetic";
import { ResumeLink } from "@/components/ResumeLink";
import { profile } from "@/lib/content";

export function Hero() {
  const reduce = useReducedMotion();
  const words = profile.headline.split(" ");

  return (
    <section id="hero" className="hero-stage relative z-10 flex min-h-screen items-center justify-center px-5 sm:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center text-center">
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

        <h1 className="hero-name mt-5 text-[clamp(3.3rem,6.2vw,5.5rem)] font-black leading-[0.95] tracking-[-0.03em]">
          <motion.span className="name-violet" initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .2, ease: [0.16, 1, 0.3, 1] }}>{profile.firstName.toUpperCase()}</motion.span>{" "}
          <motion.span className="name-cyan" initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .32, ease: [0.16, 1, 0.3, 1] }}>{profile.lastName.toUpperCase()}</motion.span>
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="mt-7 font-mono text-base font-semibold tracking-wide text-cyan-400 sm:text-xl"
        >
          {profile.roleLine}
        </motion.p>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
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

        <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.65 }} className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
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
          <ResumeLink className="btn-ghost min-w-44" />
        </motion.div>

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

        <a href="#about" className="mt-7 flex flex-col items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-gray-500">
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
      className="portrait-stage relative h-52 w-52 sm:h-60 sm:w-60"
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
      <div className="portrait-frame absolute left-1/2 top-1/2 h-[11rem] w-[11rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(from_120deg,#8b5cf6,#06b6d4,#8b5cf6)] p-[4px] shadow-[0_0_48px_rgba(139,92,246,0.35)] sm:h-[13.75rem] sm:w-[13.75rem]">
        <div className="relative h-full w-full overflow-hidden rounded-full bg-[#07070e]">
          <Image
            src="/sandeep-profile.jpeg"
            alt="Portrait of Sandeep Kumar"
            fill
            sizes="(max-width: 639px) 176px, 220px"
            priority
            className="object-cover object-[50%_15%]"
          />
          <span aria-hidden className="portrait-scan" />
        </div>
      </div>
    </div>
  );
}
