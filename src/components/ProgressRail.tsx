"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { rail } from "@/lib/content";

export function ProgressRail() {
  const pathname = usePathname();
  const [active, setActive] = useState("hero");

  useEffect(() => {
    if (pathname !== "/") return;
    const nodes = rail
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.15, 0.35, 0.6] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  if (pathname !== "/") return null;

  return (
    <nav className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 xl:block" aria-label="Section progress">
      <div className="relative flex flex-col items-center gap-3.5 py-2">
        <span className="absolute bottom-2 top-2 w-px bg-white/15" />
        {rail.map((item) => {
          const current = active === item.id;
          return (
            <a
              key={item.id}
              href={`/#${item.id}`}
              aria-label={item.label}
              aria-current={current ? "true" : undefined}
              className={`relative z-10 rounded-full transition ${
                current
                  ? "h-3 w-3 bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.9)]"
                  : "h-2 w-2 bg-white/30 hover:bg-white/70"
              }`}
            />
          );
        })}
      </div>
    </nav>
  );
}
