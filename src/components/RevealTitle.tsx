"use client";

import { motion, useReducedMotion } from "framer-motion";

export function RevealTitle({ title }: { title: string }) {
  const reduced = useReducedMotion();
  return (
    <h2 className="section-title mt-3 text-4xl font-extrabold tracking-[-0.02em] sm:text-6xl lg:text-[4.5rem] lg:leading-[1.1]">
      <span className="sr-only">{title}</span>
      <span aria-hidden className="title-words">
        {title.split(" ").map((word, index) => (
          <span className="title-mask" key={`${word}-${index}`}>
            <motion.span
              initial={reduced ? false : { y: "105%", rotate: 3 }}
              whileInView={{ y: "0%", rotate: 0 }}
              viewport={{ once: true, amount: 0.7 }}
              transition={{ duration: 0.75, delay: index * 0.055, ease: [0.16, 1, 0.3, 1] }}
            >{word}</motion.span>
          </span>
        ))}
      </span>
    </h2>
  );
}
