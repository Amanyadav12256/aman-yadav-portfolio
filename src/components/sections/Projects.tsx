import Image from "next/image";
import { projects, projectsIntro, type Project } from "@/data/site";
import ProjectVisual from "../ProjectVisual";
import Reveal from "../Reveal";
import Section, { SectionHeading } from "../Section";

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading id="projects" title="Featured work" intro={projectsIntro} />
      <ol className="grid gap-4 lg:grid-cols-2">
        {projects.map((p, i) => (
          <li key={p.title} className={cardSpan(i)}>
            <ProjectCard project={p} number={i + 1} wide={i === 2} />
          </li>
        ))}
      </ol>
    </Section>
  );
}

/** Two flagships side by side, the third across the full row, the rest two per row. */
function cardSpan(i: number) {
  return i === 2 ? "min-w-0 lg:col-span-2" : "min-w-0";
}

function ProjectCard({ project: p, number, wide }: { project: Project; number: number; wide: boolean }) {
  const hasVisual = Boolean(p.image || p.visual);
  return (
    <Reveal className={`card flex h-full flex-col gap-6 ${wide ? "lg:grid lg:grid-cols-2 lg:items-center lg:gap-10" : ""}`}>
      {p.image ? (
        <Image
          src={p.image}
          alt={`Screenshot of ${p.title}`}
          width={1600}
          height={1000}
          sizes="(min-width: 1024px) 540px, 100vw"
          className="w-full rounded-xl border border-line"
        />
      ) : (
        p.visual && <ProjectVisual kind={p.visual} />
      )}
      <article className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">{p.title}</h3>
          <span className="font-mono text-xs text-muted" aria-hidden="true">
            {String(number).padStart(3, "0")}
          </span>
        </div>
        <p className="mt-2 leading-relaxed">{p.short}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>
        <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className={`font-display font-bold tracking-tight text-accent-2 ${hasVisual ? "text-2xl" : "text-3xl"}`}>
            {p.highlight.value}
          </span>
          <span className="text-sm text-muted">{p.highlight.label}</span>
        </p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-5">
          {p.tags.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
        {(p.liveUrl || p.githubUrl) && (
          <div className="mt-5 flex flex-wrap gap-3">
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Live Site
              </a>
            )}
            {p.githubUrl && (
              <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                GitHub
              </a>
            )}
          </div>
        )}
      </article>
    </Reveal>
  );
}
