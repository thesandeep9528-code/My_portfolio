import Link from "next/link";
import { nav, profile } from "@/lib/content";
import { ResumeLink } from "@/components/ResumeLink";
import { Github, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-5 px-5 py-10 text-center sm:px-8">
        <p className="font-mono text-xs text-gray-500">© {new Date().getFullYear()} {profile.name}</p>
        <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2" aria-label="Footer">
          {nav.map((item) => (
            <Link key={item.id} href={`/#${item.id}`} className="text-sm text-gray-500 transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-gray-300 transition hover:border-cyan-300/40 hover:text-white"><Github size={18} /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-gray-300 transition hover:border-cyan-300/40 hover:text-white"><Linkedin size={18} /></a>
          <ResumeLink className="btn-ghost !py-2 !text-sm" />
        </div>
      </div>
    </footer>
  );
}
