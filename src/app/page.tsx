import { About } from "@/components/About";
import { Achievements } from "@/components/Achievements";
import { Building } from "@/components/Building";
import { Contact } from "@/components/Contact";
import { CodingUniverse } from "@/components/CodingUniverse";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { SectionTransition } from "@/components/SectionTransition";

export default function HomePage() {
  return (
    <main>
      <SectionTransition />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Journey />
      <Experience />
      <Building />
      <Achievements />
      <CodingUniverse />
      <Contact />
    </main>
  );
}
