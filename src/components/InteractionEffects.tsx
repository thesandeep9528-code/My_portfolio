"use client";

import { useEffect } from "react";

export function InteractionEffects() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onClick = (event: MouseEvent) => {
      if (reduced.matches || !(event.target instanceof Element)) return;
      const target = event.target.closest<HTMLElement>("button, a, .project-card");
      if (!target) return;
      const bounds = target.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "interaction-ripple";
      ripple.style.left = `${event.clientX}px`;
      ripple.style.top = `${event.clientY}px`;
      document.body.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
      if (!bounds.width) ripple.remove();
    };
    const onMove = (event: PointerEvent) => {
      if (reduced.matches || event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
      const card = event.target.closest<HTMLElement>(".project-card, .journey-card");
      if (!card) return;
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
    };
    document.addEventListener("click", onClick, { passive: true });
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointermove", onMove);
      document.querySelectorAll(".interaction-ripple").forEach((node) => node.remove());
    };
  }, []);
  return null;
}
