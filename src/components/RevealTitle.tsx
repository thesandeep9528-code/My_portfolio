"use client";

import { motion, useReducedMotion } from "framer-motion";

export function RevealTitle({ title }: { title: string }) {
  const reduced = useReducedMotion();
  return (
    <h2 className="section-title mt-3 text-4xl font-extrabold tracking-[-0.02em] sm:text-6xl lg:text-[4.5rem] lg:leading-[1.1]">
      <span className="sr-only">{title}</span>
      <span aria-hidden className="title-words">
        {title.split(" ").map((word, index) => (
          <motion.span className="title-mask" key={`${word}-${index}`}
            initial={reduced ? false : "hidden"} whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}>
            <motion.span
              variants={{ hidden: { y: "105%", rotate: 3 }, visible: { y: "0%", rotate: 0 } }}
              transition={{ duration: 0.75, delay: index * 0.055, ease: [0.16, 1, 0.3, 1] }}
            >{word}</motion.span>
          </motion.span>
        ))}
      </span>
    </h2>
  );
}
