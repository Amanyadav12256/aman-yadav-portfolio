import { about, profile, stats } from "@/data/site";
import CountUp from "../CountUp";
import Reveal from "../Reveal";
import Section from "../Section";
import SectionLink from "../SectionLink";

export default function About() {
  return (
    <Section id="about">
      <Reveal className="glass">
        <p className="eyebrow">{about.label}</p>
        <h2 id="about-title" className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">
          {about.headline}
        </h2>
        {about.paragraphs.map((p) => (
          <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-ink/85">
            {p}
          </p>
        ))}

        <dl className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 border-y border-line py-6 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-1">
              <dt className="text-xs leading-snug text-muted">{s.label}</dt>
              <dd className="font-display text-3xl font-bold tracking-tight">
                <CountUp value={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          {profile.resumeUrl && (
            <a href={profile.resumeUrl} download className="btn btn-primary">
              Download Resume
            </a>
          )}
          <SectionLink to="credentials" className={`btn ${profile.resumeUrl ? "btn-secondary" : "btn-primary"}`}>
            View Experience
          </SectionLink>
        </div>
      </Reveal>
    </Section>
  );
}
