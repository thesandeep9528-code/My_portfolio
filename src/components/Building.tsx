"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

const nodes = [
  { label: "Agents", x: "12%", y: "28%" },
  { label: "MCP tools", x: "68%", y: "16%" },
  { label: "Workflow", x: "62%", y: "68%" },
];

export function Building() {
  const reduce = useReducedMotion();

  return (
    <section id="building" className="relative z-10 py-28">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[28rem] -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.16),transparent_68%)]" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow">Currently building</p>
          <h2 className="section-title mt-3 text-4xl font-extrabold tracking-[-0.04em] sm:text-6xl">
            Multi-Agent MCP Project
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg">
            The latest focus is a multi-agent AI system. It integrates MCP tools and coordinates how those agents work together. This is the edge of the journey — still being explored, and already the project I want people to look at next.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects/multi-agent-mcp" className="btn-primary">
              View Project
            </Link>
            <Link href="/#projects" className="btn-ghost">
              All projects
            </Link>
          </div>
        </Reveal>

        <div className="relative mx-auto h-[360px] w-full max-w-md">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 360" fill="none" aria-hidden>
            <motion.path
              d="M90 120 C 160 80, 220 70, 280 90"
              stroke="rgba(103,232,249,0.45)"
              strokeWidth="1.4"
              strokeDasharray="6 8"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
            />
            <motion.path
              d="M200 180 C 230 200, 250 230, 270 260"
              stroke="rgba(167,139,250,0.55)"
              strokeWidth="1.4"
              strokeDasharray="6 8"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.15 }}
            />
            <motion.path
              d="M110 140 C 140 200, 150 240, 250 250"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1.2"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.25 }}
            />
          </svg>

          <div className="absolute left-1/2 top-1/2 grid h-28 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-violet-300/30 bg-[#0b0b14] shadow-[0_0_60px_rgba(139,92,246,0.35)]">
            <div className={reduce ? "" : "orbit-spin absolute inset-1 rounded-full border border-dashed border-cyan-300/30"} />
            <span className="relative text-sm font-bold tracking-[0.18em]">MCP</span>
          </div>

          {nodes.map((node, index) => (
            <motion.div
              key={node.label}
              className="absolute"
              style={{ left: node.x, top: node.y }}
              initial={reduce ? false : { opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 * index }}
            >
              <div className="rounded-2xl border border-white/10 bg-[#0c0c16]/90 px-4 py-3 text-sm font-semibold shadow-[0_10px_40px_rgba(0,0,0,0.35)]">
                {node.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
