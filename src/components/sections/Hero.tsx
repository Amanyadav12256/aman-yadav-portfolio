import { contact, profile } from "@/data/site";
import HeroStage from "../HeroStage";
import SectionLink from "../SectionLink";

export default function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="hero">
      <div className="hero-grid mx-auto grid w-full max-w-6xl gap-x-12 px-4 sm:px-6">
        <div className="hero-copy">
          <p className="flex items-center gap-2.5 text-sm text-muted">
            <span className="status-dot size-2 shrink-0 rounded-full bg-green-400" aria-hidden="true" />
            {contact.availability}
          </p>
          <h1 id="hero-title" className="mt-5">
            <span className="block text-lg font-medium text-ink">
              {profile.greeting} {profile.name}
            </span>
            <span className="mt-3 block font-display text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.04] font-bold tracking-[-0.03em] text-balance">
              {profile.headline.text} <span className="text-accent-2">{profile.headline.highlight}</span>
            </span>
          </h1>
          <p className="mt-5 max-w-lg leading-relaxed text-muted">{profile.heroText}</p>
          <div className="mt-7 flex flex-wrap gap-3">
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
          <dl className="mt-9 flex flex-wrap gap-x-10 gap-y-3 text-sm">
            <div>
              <dt className="text-muted">Currently</dt>
              <dd className="mt-0.5">
                {profile.role}, {profile.company}
              </dd>
            </div>
            <div>
              <dt className="text-muted">Based in</dt>
              <dd className="mt-0.5">{profile.location}</dd>
            </div>
          </dl>
        </div>
        <div data-hero-track className="hero-track">
          <div className="hero-pin">
            <HeroStage />
          </div>
        </div>
      </div>
    </section>
  );
}
