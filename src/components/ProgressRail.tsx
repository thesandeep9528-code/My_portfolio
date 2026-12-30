"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { rail } from "@/lib/content";
import { Home, Compass, Layers, Code2, Route, BriefcaseBusiness, Activity, Award, Orbit, Mail } from "lucide-react";

const icons = [Home, Compass, Code2, Layers, Route, BriefcaseBusiness, Activity, Award, Orbit, Mail];

export function ProgressRail() {
  const pathname = usePathname();
  const [active, setActive] = useState("hero");

  useEffect(() => {
    if (pathname !== "/") return;
    const nodes = rail
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));

    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.38;
      const current = nodes.filter((node) => node.getBoundingClientRect().top <= line).at(-1);
      setActive(current?.id ?? "hero");
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  if (pathname !== "/") return null;

  return (
    <>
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
              className={`rail-dot relative z-10 rounded-full transition ${
                current
                  ? "h-3 w-3 bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.9)]"
                  : "h-2 w-2 bg-white/30 hover:bg-white/70"
              }`}
            ><span className="rail-label">{item.label}</span></a>
          );
        })}
      </div>
    </nav>
    <nav className="mobile-dock xl:hidden" aria-label="Quick section navigation">
      {rail.map((item, index) => {
        const Icon = icons[index];
        return (
          <a key={item.id} href={`/#${item.id}`} aria-label={item.label}
            aria-current={active === item.id ? "true" : undefined}
            className={active === item.id ? "dock-active" : ""}>
            <Icon size={18} />
          </a>
        );
      })}
    </nav>
    </>
  );
}
