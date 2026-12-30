import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { pathWords, profile } from "@/lib/content";
import { ResumeLink } from "@/components/ResumeLink";

const marks = [
  { label: "Foundations", detail: "Programming and Python, learned from the start." },
  { label: "Problem-solving", detail: "DSA as a way to break questions down." },
  { label: "Generative AI", detail: "LLMs, retrieval, prompts, and embeddings in practice." },
  { label: "Applications", detail: "Real workflows: notices, review, data, interviews." },
];

export function About() {
  return (
    <section id="about" className="relative z-10 mx-auto w-full max-w-6xl px-5 py-28 sm:px-8">
      <SectionHeading
        eyebrow="About me"
        title="A student building toward intelligent software."
        subtitle="The work is still a journey. What is here is the path I have actually taken — from first programs to Generative AI applications."
      />

      <div className="mt-14 grid items-start gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <Reveal>
          <div className="space-y-5 text-base leading-8 text-gray-300 sm:text-[1.05rem]">
            <p className="about-intro">{profile.intro}</p>
            <p>
              I am a B.Tech student in <strong>Computer Science and Information Technology</strong>. I did not begin with models. I began by learning how to program, and <strong>Python</strong> became the language I trusted while that foundation was still forming.
            </p>
            <p>
              <strong>Data structures and algorithms</strong> came after that. They changed how I approach a task: name the problem, pick a structure, and check that the solution holds. That habit still sits underneath the AI work.
            </p>
            <p>
              <strong>Generative AI</strong> is where the practical knowledge started to compound. I learned how large language models, retrieval, prompting, and embeddings fit together, then used them in applications meant for real situations — a college notice system, code review, talking to a database, and interview practice.
            </p>
            <p>
              I am interested in solving practical problems through AI. The projects on this site are that interest, made concrete.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <aside className="about-path glass rounded-3xl p-6 sm:p-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-500">The path so far</p>
            <ol className="mt-5 space-y-5">
              {marks.map((mark, index) => (
                <li key={mark.label} className="flex gap-4">
                  <span className="mt-0.5 font-mono text-xs text-cyan-300">0{index + 1}</span>
                  <div>
                    <p className="font-semibold text-white">{mark.label}</p>
                    <p className="mt-1 text-sm leading-relaxed text-gray-400">{mark.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-2">
              {pathWords.map((word) => <span key={word} className="chip">{word}</span>)}
            </div>
            <Link href="/#journey" className="mt-6 inline-flex text-sm font-semibold text-cyan-300 hover:text-cyan-200">
              Read the full timeline →
            </Link>
            <div className="mt-4"><ResumeLink className="btn-ghost !py-2 !text-sm" /></div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
