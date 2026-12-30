"use client";

import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ActionLink } from "@/components/ActionLink";
import type { Project } from "@/lib/content";

export function ProjectScreen({ project, others }: { project: Project; others: Project[] }) {
  return (
    <div>
      <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-white">
        <ArrowLeft size={16} />
        Back to projects
      </Link>

      <p className="eyebrow mt-10">Featured project</p>
      <h1 className="section-title mt-3 text-4xl font-black tracking-[-0.045em] sm:text-6xl">{project.name}</h1>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-300">{project.summary}</p>
      <p className="mt-4 max-w-3xl leading-relaxed text-gray-400">{project.description}</p>

      <ul className="mt-8 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <li key={item} className="chip">
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap gap-3">
        <ActionLink
          href={project.github || undefined}
          className="btn-primary"
          pendingTitle="GitHub link pending"
          pendingBody={`${project.name} does not have a public repository URL on this site yet.`}
        >
          GitHub
          <ArrowUpRight size={16} />
        </ActionLink>
        <ActionLink
          href={project.live || undefined}
          className="btn-ghost"
          pendingTitle="Live demo pending"
          pendingBody={`${project.name} does not have a live demo URL on this site yet.`}
        >
          Live demo
          <ArrowUpRight size={16} />
        </ActionLink>
      </div>

      <div className="mt-16 border-t border-white/8 pt-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gray-500">Other projects</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {others.map((item) => (
            <Link
              key={item.slug}
              href={`/projects/${item.slug}`}
              className="rounded-2xl border border-white/8 bg-white/[0.02] px-5 py-4 transition hover:-translate-y-1 hover:border-cyan-300/30"
            >
              <span className="block font-semibold">{item.name}</span>
              <span className="mt-1 block text-sm text-gray-500">{item.summary}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
