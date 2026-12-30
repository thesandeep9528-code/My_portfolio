import { Reveal } from "@/components/Reveal";
import { RevealTitle } from "@/components/RevealTitle";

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
    <Reveal className="section-intro mx-auto max-w-4xl text-center">
      <p className="eyebrow">{eyebrow}</p>
      <RevealTitle title={title} />
      {subtitle ? <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-xl">{subtitle}</p> : null}
    </Reveal>
  );
}
