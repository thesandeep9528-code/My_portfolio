import { ArrowUpRight, BriefcaseBusiness, ChartNoAxesCombined, Code2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { experience } from "@/lib/content";

export function Experience() {
  return (
    <section id="experience" className="relative z-10 mx-auto w-full max-w-6xl px-5 py-28 sm:px-8">
      <SectionHeading eyebrow="Experience" title="Professional journey."
        subtitle="Self-directed AI development and project-based analytics work." />
      <div className="experience-track relative mt-14 space-y-5 pl-8 sm:pl-12">
        {experience.map((entry, index) => {
          const Icon = index === 0 ? Code2 : ChartNoAxesCombined;
          return (
            <Reveal key={entry.role} delay={index * .08}>
              <article className="experience-card glass relative rounded-2xl p-6 sm:p-8">
                <span className="experience-marker"><Icon size={18} /></span>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="chip font-mono text-cyan-300">{entry.type}</span>
                  {entry.period && <span className="font-mono text-xs text-gray-400">{entry.period}</span>}
                </div>
                <h3 className="mt-4 text-2xl font-bold sm:text-3xl">{entry.role}</h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-cyan-300"><BriefcaseBusiness size={15} />{entry.org}</p>
                <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-gray-400">
                  {entry.points.map(point => <li key={point}>{point}</li>)}
                </ul>
                {entry.link && <a className="btn-quiet mt-5" href={entry.link} target="_blank" rel="noreferrer">
                  View dashboard <ArrowUpRight size={15} />
                </a>}
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
