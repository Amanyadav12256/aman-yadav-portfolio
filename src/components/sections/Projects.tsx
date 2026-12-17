import { projectsIntro } from "@/data/site";
import ProjectList from "../ProjectList";
import Reveal from "../Reveal";
import Section, { SectionHeading } from "../Section";

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading id="projects" eyebrow="Projects" title="Featured work" intro={projectsIntro} />
      <Reveal className="glass p-3 sm:p-4">
        <ProjectList />
      </Reveal>
    </Section>
  );
}
