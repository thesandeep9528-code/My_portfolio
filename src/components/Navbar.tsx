"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import { ResumeLink } from "@/components/ResumeLink";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        className={`mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 transition sm:px-8 ${
          scrolled ? "border-b border-white/5 bg-[#050508]/75 backdrop-blur-xl" : ""
        }`}
      >
        <Link href="/#hero" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="hidden h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 text-sm font-bold text-white sm:grid">
            SK
          </span>
          <span className="text-base font-bold tracking-wide sm:hidden">SANDEEP<span className="text-violet-300">.DEV</span></span>
          <span className="hidden text-sm font-semibold tracking-wide sm:block">Sandeep Kumar</span>
        </Link>

        <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              className="text-[13px] text-gray-400 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ResumeLink className="btn-ghost !px-4 !py-2.5 !text-sm" />
          <Link href="/#contact" className="btn-primary hidden !px-4 !py-2.5 !text-sm lg:inline-flex">
            Let&apos;s Connect
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white xl:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-40 bg-[#050508]/95 backdrop-blur-xl xl:hidden">
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <span className="text-sm font-semibold">Menu</span>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </div>
          <nav className="flex flex-col gap-2 px-5 pt-6" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                onClick={() => setOpen(false)}
                className="display border-b border-white/5 py-4 text-3xl font-bold tracking-tight"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/#contact" onClick={() => setOpen(false)} className="btn-primary mt-6 w-fit">
              Let&apos;s Connect
            </Link>
            <ResumeLink className="btn-ghost mt-3 w-fit" />
          </nav>
        </div>
      ) : null}
    </header>
  );
}
