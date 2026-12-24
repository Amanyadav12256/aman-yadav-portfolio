import { coreSkills, skills, skillsIntro } from "@/data/site";
import Reveal from "../Reveal";
import Section, { SectionHeading } from "../Section";

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading id="skills" title="The stack I ship with" intro={skillsIntro} />
      <div className="grid gap-4 lg:grid-cols-3">
        {skills.map((group, i) => (
          <Reveal key={group.title} className="card" delay={i * 80}>
            <h3 className="font-display text-lg font-semibold tracking-tight">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className={`chip ${coreSkills.includes(item) ? "chip-core" : ""}`}>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
