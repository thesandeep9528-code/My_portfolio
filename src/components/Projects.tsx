import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ActionLink } from "@/components/ActionLink";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/lib/content";

export function Projects() {
  return (
    <section id="projects" className="relative z-10 mx-auto w-full max-w-6xl px-5 py-28 sm:px-8">
      <SectionHeading
        eyebrow="Featured projects"
        title="Work with a real problem behind it."
        subtitle="Five Generative AI projects. Each card stays inside what the project actually does."
      />

      <div className="mt-14 space-y-5">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.04}>
            <article className={`project-card glass relative rounded-2xl p-6 sm:p-9 ${index % 2 ? "project-violet" : ""}`}>
              <span className="pointer-events-none absolute bottom-6 left-0 top-6 w-px bg-gradient-to-b from-violet-400 to-cyan-300" />
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-cyan-300/80">0{index + 1}</p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{project.name}</h3>
                </div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-gray-300 transition hover:text-white"
                >
                  View Project
                  <ArrowUpRight size={16} />
                </Link>
              </div>
              <p className="mt-4 leading-relaxed text-gray-400">{project.summary}</p>
              <div className="project-details-grid mt-6 grid gap-6 border-t border-white/10 pt-6 md:grid-cols-2">
              <div>
              <p className="project-label">Project overview</p>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">{project.description}</p>
              </div>
              <div>
              <p className="project-label">Technology stack</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
              </div>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <ActionLink
                  href={project.github || undefined}
                  className="btn-quiet"
                  pendingTitle="GitHub link pending"
                  pendingBody={`${project.name} does not have a public repository URL on this site yet.`}
                >
                  GitHub
                </ActionLink>
                <ActionLink
                  href={project.live || undefined}
                  className="btn-quiet"
                  pendingTitle="Live demo pending"
                  pendingBody={`${project.name} does not have a live demo URL on this site yet.`}
                >
                  Live demo
                </ActionLink>
                {!project.github && !project.live ? (
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-gray-500">Links pending</span>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
