import Link from "next/link";
import { nav, profile } from "@/lib/content";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-gray-500">© {new Date().getFullYear()} {profile.name}</p>
        <nav className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Footer">
          {nav.map((item) => (
            <Link key={item.id} href={`/#${item.id}`} className="text-sm text-gray-500 transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
