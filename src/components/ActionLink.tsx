"use client";

import { X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";

export function ActionLink({
  href,
  className,
  children,
  pendingTitle,
  pendingBody,
}: {
  href?: string;
  className?: string;
  children: React.ReactNode;
  pendingTitle: string;
  pendingBody: string;
}) {
  const [open, setOpen] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (href) {
    const external = href.startsWith("http") || href.startsWith("mailto:");
    return (
      <a
        href={href}
        className={className}
        {...(external ? { target: "_blank", rel: "noreferrer" } : { download: href.endsWith(".pdf") ? true : undefined })}
      >
        {children}
      </a>
    );
  }

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {children}
      </button>
      {open
        ? createPortal(
            <div className="fixed inset-0 z-[80] flex items-end justify-center p-4 sm:items-center" role="presentation">
              <button
                type="button"
                aria-label="Close dialog"
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                onClick={() => setOpen(false)}
              />
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="glass relative z-10 w-full max-w-md rounded-3xl p-6 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="eyebrow">Link pending</p>
                  <button
                    type="button"
                    className="rounded-full border border-white/10 p-2 text-gray-300 hover:text-white"
                    onClick={() => setOpen(false)}
                    aria-label="Close"
                  >
                    <X size={16} />
                  </button>
                </div>
                <h3 id={titleId} className="mt-4 text-2xl font-bold tracking-tight">
                  {pendingTitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">{pendingBody}</p>
                <button type="button" className="btn-primary mt-6 w-full" onClick={() => setOpen(false)}>
                  Got it
                </button>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
