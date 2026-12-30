"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const starField = Array.from({ length: 95 }, (_, index) => {
  const random = (seed: number) => {
    const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return value - Math.floor(value);
  };
  const x = (random(index + 1) * 100).toFixed(2);
  const y = (random(index + 147) * 100).toFixed(2);
  const size = index % 7 === 0 ? 2.2 : 1.2;
  const color = index % 11 === 0 ? "251,191,36" : index % 13 === 0 ? "16,185,129" : index % 4 === 0 ? "6,182,212" : "139,92,246";
  return `radial-gradient(${size}px ${size}px at ${x}% ${y}%, rgba(${color},.65), transparent)`;
}).join(",");

export function Ambient() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1200], [0, reduce ? 0 : 140]);
  const y2 = useTransform(scrollY, [0, 1200], [0, reduce ? 0 : -90]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[#050508]" />
      <motion.div className="absolute inset-0 opacity-75" style={{ backgroundImage: starField, y: y2 }} />
      <div className="grid-fade absolute inset-0" />
      <span className="ambient-comet" />
      <motion.div style={{ y: y1 }} className="orb animate-drift -left-40 -top-32 h-[34rem] w-[34rem] bg-[radial-gradient(circle,rgba(139,92,246,0.42),transparent_68%)]" />
      <motion.div style={{ y: y2 }} className="orb animate-drift-delayed -bottom-48 -right-36 h-[36rem] w-[36rem] bg-[radial-gradient(circle,rgba(6,182,212,0.32),transparent_68%)]" />
      <div className="orb left-1/2 top-[38%] h-72 w-72 -translate-x-1/2 bg-[radial-gradient(circle,rgba(88,28,135,0.18),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(5,5,8,0.72)_100%)]" />
    </div>
  );
}
