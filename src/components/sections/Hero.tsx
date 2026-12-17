import { profile } from "@/data/site";
import Reveal from "../Reveal";
import Section from "../Section";
import SectionLink from "../SectionLink";

export default function Hero() {
  return (
    <Section id="hero">
      {/* Text shadow keeps the hero readable where it overlaps the portrait on small phones. */}
      <Reveal className="[text-shadow:0_2px_16px_rgb(4_11_30/0.85)]">
        <p className="text-lg font-medium text-accent-2">{profile.greeting}</p>
        <h1
          id="hero-title"
          className="mt-2 font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-[1.02] font-extrabold tracking-[-0.03em]"
        >
          {profile.name}
        </h1>
        <p className="mt-4 font-mono text-sm text-muted">
          {profile.role} · {profile.location}
        </p>
        <p className="mt-6 font-display text-2xl leading-tight font-semibold text-balance sm:text-3xl">
          {profile.headline.text} <span className="text-accent-2">{profile.headline.highlight}</span>
        </p>
        {/* Hidden on phones to keep the hero short; About repeats this. */}
        <p className="mt-4 hidden max-w-xl text-base leading-relaxed text-muted sm:block sm:text-lg">{profile.heroText}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <SectionLink to="projects" className="btn btn-primary">
            View Projects
          </SectionLink>
          {profile.resumeUrl ? (
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              Resume (PDF)
            </a>
          ) : (
            <SectionLink to="contact" className="btn btn-secondary">
              Get in Touch
            </SectionLink>
          )}
        </div>
      </Reveal>
    </Section>
  );
}
