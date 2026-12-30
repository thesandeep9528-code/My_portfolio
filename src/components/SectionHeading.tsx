import { Reveal } from "@/components/Reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Reveal className="max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title mt-3 text-4xl font-extrabold tracking-[-0.04em] sm:text-6xl">{title}</h2>
      {subtitle ? <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">{subtitle}</p> : null}
    </Reveal>
  );
}
