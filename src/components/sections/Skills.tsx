import { skills, skillsIntro } from "@/data/site";
import Reveal from "../Reveal";
import Section, { SectionHeading } from "../Section";

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading id="skills" eyebrow="Skills" title="The stack I ship with" intro={skillsIntro} />
      <div className="flex flex-col gap-4">
        {skills.map((group, i) => (
          <Reveal key={group.title} className="glass" delay={i * 80}>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-xl font-semibold tracking-tight">{group.title}</h3>
              <span className="font-mono text-sm text-accent-2">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="chip">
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
