"use client";

import { ArrowUpRight, FileBadge, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

export function CertificateViewer({ src, title }: { src: string; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="btn-quiet" onClick={() => {
        setOpen(true);
        dialog.current?.showModal();
      }} aria-haspopup="dialog">
        <FileBadge size={16} /> View certificate <ArrowUpRight size={14} />
      </button>
      <dialog ref={dialog} className="certificate-dialog" onClose={() => setOpen(false)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        aria-label={title}>
        <div className="certificate-dialog-content">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h3 className="text-lg font-bold">{title}</h3>
            <button type="button" className="btn-quiet" onClick={() => dialog.current?.close()} aria-label="Close certificate"><X size={18} /></button>
          </div>
          {open && (src.endsWith(".pdf")
            ? <iframe src={src} title={title} className="certificate-pdf" />
            : <Image src={src} alt={title} width={1400} height={1000} className="h-auto w-full rounded-lg" />)}
          <a href={src} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-cyan-300">
            Open original <ArrowUpRight size={15} />
          </a>
        </div>
      </dialog>
    </>
  );
}
