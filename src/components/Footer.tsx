import Link from "next/link";
import { nav, profile } from "@/lib/content";
import { ResumeLink } from "@/components/ResumeLink";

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
        <ResumeLink className="btn-ghost !py-2 !text-sm" />
      </div>
    </footer>
  );
}
