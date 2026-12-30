import { ArrowUpRight, GraduationCap, Medal, Trophy } from "lucide-react";
import { CertificateViewer } from "@/components/CertificateViewer";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { awards, certifications, profile } from "@/lib/content";

export function Achievements() {
  return (
    <section id="achievements" className="relative z-10 mx-auto w-full max-w-6xl px-5 py-28 sm:px-8">
      <SectionHeading eyebrow="Awards & achievements" title="Recognition and education."
        subtitle="Hackathon placements and academic background." />
      <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {awards.map((award, index) => (
          <Reveal key={award.title} delay={index * .1}>
            <article className={`award-card glass h-full ${index === 0 ? "award-bronze" : "award-silver"}`}>
              <div className="award-emblem">{index === 0 ? <Trophy size={30} /> : <Medal size={30} />}</div>
              <p className="award-position">{award.position}{index < 2 && <span> Place</span>}</p>
              <h3 className="mt-3 text-2xl font-bold">{award.title}</h3>
              <p className="mt-3 leading-relaxed text-gray-400">{award.detail}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {award.certificate && <CertificateViewer src={award.certificate} title={award.title + " certificate"} />}
                {award.repo && <a className="btn-quiet" href={award.repo} target="_blank" rel="noreferrer">
                  {index === 2 ? "SmartMed repository" : "Project repository"} <ArrowUpRight size={15} />
                </a>}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <Reveal>
          <article className="glass h-full rounded-3xl p-6 sm:p-7">
            <div className="flex items-center gap-3 text-cyan-300">
              <GraduationCap size={18} /><p className="eyebrow">Education</p>
            </div>
            <h3 className="mt-4 text-2xl font-bold">B.Tech, Computer Science / IT</h3>
            <p className="mt-2 text-sm text-gray-400">Student · in progress</p>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-t border-white/8 pt-3">
                <dt className="text-gray-500">College</dt><dd className="text-right text-gray-300">{profile.college}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-white/8 pt-3">
                <dt className="text-gray-500">CGPA</dt><dd className="text-cyan-300">{profile.cgpa}</dd>
              </div>
            </dl>
          </article>
        </Reveal>
        <Reveal delay={.08}>
          <article className="glass h-full rounded-3xl p-6 sm:p-7">
            <p className="eyebrow">Certificates</p>
            <h3 className="mt-4 text-xl font-bold">Hacktoberfest Hack Day</h3>
            <p className="mt-2 text-sm text-gray-400">Certificate of attendance</p>
            <div className="mt-5"><CertificateViewer src="/certificates/hacktoberfest-attendance.pdf" title="Hacktoberfest attendance certificate" /></div>
            {certifications.map(item => <p key={item.title} className="mt-3 text-gray-300">{item.title} · {item.issuer} · {item.year}</p>)}
          </article>
        </Reveal>
      </div>
    </section>
  );
}
