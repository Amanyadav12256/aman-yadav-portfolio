import Image from "next/image";
import { about, profile, stats, type Stat } from "@/data/site";
import CountUp from "../CountUp";
import Reveal from "../Reveal";
import Section from "../Section";
import SectionLink from "../SectionLink";

export default function About() {
  return (
    <Section id="about">
      <div className="grid gap-4 lg:grid-cols-12">
        <Reveal className="card flex flex-col justify-center lg:col-span-7 lg:p-10">
          <h2 id="about-title" className="font-display text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">
            {about.headline}
          </h2>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-muted">
              {p}
            </p>
          ))}
          <div className="mt-7 flex flex-wrap gap-3">
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} download="Aman-Kumar-Yadav-Resume.pdf" className="btn btn-primary">
                Download Resume
              </a>
            )}
            <SectionLink to="credentials" className="btn btn-secondary">
              View Experience
            </SectionLink>
          </div>
        </Reveal>

        <Reveal className="relative min-h-96 overflow-hidden rounded-[20px] border border-line lg:col-span-5" delay={80}>
          <Image
            src="/portrait.webp"
            alt={`Illustrated portrait of ${profile.name}`}
            fill
            quality={90}
            sizes="(min-width: 1024px) 460px, 100vw"
            className="object-cover object-[50%_25%]"
          />
        </Reveal>

        <dl className="grid grid-cols-2 gap-4 lg:col-span-12 lg:grid-cols-4">
          {stats.map((s, i) => (
            <StatCard key={s.label} stat={s} delay={i * 60} />
          ))}
        </dl>
      </div>
    </Section>
  );
}

function StatCard({ stat, delay }: { stat: Stat; delay: number }) {
  return (
    <Reveal className="card flex flex-col-reverse justify-end gap-1.5" delay={delay}>
      <dt className="text-sm leading-snug text-muted">{stat.label}</dt>
      <dd className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
        <CountUp value={stat.value} decimals={stat.decimals} prefix={stat.prefix} suffix={stat.suffix} />
      </dd>
    </Reveal>
  );
}
