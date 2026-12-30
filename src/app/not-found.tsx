import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative z-10 flex min-h-screen items-center justify-center px-6">
      <div className="glass max-w-lg rounded-3xl px-8 py-12 text-center">
        <p className="eyebrow">404</p>
        <h1 className="section-title mt-4 text-4xl font-extrabold tracking-tight">This page is not on the map.</h1>
        <p className="mt-4 text-gray-400">The link does not match a section or project in this portfolio.</p>
        <Link href="/" className="btn-primary mt-8">
          Back home
        </Link>
      </div>
    </main>
  );
}
