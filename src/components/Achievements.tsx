import { Award, BadgeCheck, Briefcase, GraduationCap, MapPin } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { awards, certifications, experience, journey, profile } from "@/lib/content";

export function Achievements() {
  return (
    <section id="achievements" className="relative z-10 mx-auto w-full max-w-6xl px-5 py-28 sm:px-8">
      <SectionHeading
        eyebrow="Achievements & career"
        title="Only what can be verified."
        subtitle="Education is listed. Certifications, roles, and awards show up here only when they are real."
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        <Reveal>
          <article className="glass h-full rounded-3xl p-6 sm:p-7">
            <div className="flex items-center gap-3 text-cyan-300">
              <GraduationCap size={18} />
              <p className="font-mono text-[11px] uppercase tracking-[0.18em]">Education</p>
            </div>
            <h3 className="mt-4 text-2xl font-bold">B.Tech, Computer Science / IT</h3>
            <p className="mt-2 text-sm text-gray-400">Student · in progress</p>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-t border-white/8 pt-3">
                <dt className="text-gray-500">College</dt>
                <dd className="text-right text-gray-300">{profile.college || "Not listed yet"}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-white/8 pt-3">
                <dt className="text-gray-500">CGPA</dt>
                <dd className="text-right text-cyan-300">{profile.cgpa}</dd>
              </div>
            </dl>
          </article>
        </Reveal>

        <RecordCard
          icon={<BadgeCheck size={18} />}
          label="Certifications"
          empty="No certification has been added."
          items={certifications.map((item) => ({
            title: item.title,
            meta: [item.issuer, item.year].filter(Boolean).join(" · "),
          }))}
        />
        <RecordCard
          icon={<Briefcase size={18} />}
          label="Experience"
          empty="No internship or role has been added."
          items={experience.map((item) => ({
            title: item.role,
            meta: [item.org, item.period].filter(Boolean).join(" · "),
            detail: item.detail,
          }))}
        />
        <RecordCard
          icon={<Award size={18} />}
          label="Awards"
          empty="No award has been added."
          items={awards.map((item) => ({ title: item.title, detail: item.detail }))}
        />
      </div>
      <div className="mt-16">
        <div className="flex items-center gap-3">
          <MapPin size={20} className="text-cyan-300" />
          <h3 className="text-2xl font-bold">Journey checkpoints</h3>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {journey.map((step, index) => (
            <Reveal key={step.title} delay={(index % 3) * .06}>
              <Link href={`/#checkpoint-${index + 1}`} className="checkpoint-shine">
                <span className="checkpoint-number">{String(index + 1).padStart(2, "0")}</span>
                <span>{step.title}</span>
                <span className="checkpoint-spark" aria-hidden>✦</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function RecordCard({
  icon,
  label,
  empty,
  items,
}: {
  icon: ReactNode;
  label: string;
  empty: string;
  items: { title: string; meta?: string; detail?: string }[];
}) {
  return (
    <Reveal>
      <article className="h-full rounded-3xl border border-dashed border-white/12 bg-white/[0.02] p-6 sm:p-7">
        <div className="flex items-center gap-3 text-gray-300">
          {icon}
          <p className="font-mono text-[11px] uppercase tracking-[0.18em]">{label}</p>
        </div>
        {items.length === 0 ? (
          <div className="mt-6">
            <p className="text-lg font-semibold text-white">None listed yet</p>
            <p className="mt-2 text-sm leading-relaxed text-gray-500">{empty}</p>
          </div>
        ) : (
          <ul className="mt-6 space-y-4">
            {items.map((item) => (
              <li key={item.title}>
                <p className="font-semibold text-white">{item.title}</p>
                {item.meta ? <p className="mt-1 text-sm text-gray-400">{item.meta}</p> : null}
                {item.detail ? <p className="mt-1 text-sm text-gray-500">{item.detail}</p> : null}
              </li>
            ))}
          </ul>
        )}
      </article>
    </Reveal>
  );
}
