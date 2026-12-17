"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { projects, type Project } from "@/data/site";

/** Rows shown before "View all". The card grows to show the rest; it never scrolls inside itself. */
const VISIBLE = 5;

export default function ProjectList() {
  const [open, setOpen] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);
  const baseId = useId();
  const list = showAll ? projects : projects.slice(0, VISIBLE);
  const hiddenCount = projects.length - VISIBLE;

  const toggleAll = () => {
    if (showAll && open !== null && open >= VISIBLE) setOpen(null);
    setShowAll(!showAll);
  };

  return (
    <div>
      <ul>
        {list.map((p, i) => {
          const isOpen = open === i;
          const buttonId = `${baseId}-btn-${i}`;
          const panelId = `${baseId}-panel-${i}`;
          return (
            <li key={p.title} className="border-b border-line/60 last:border-b-0">
              <h3>
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center gap-4 rounded-2xl px-2 py-3 text-left transition-colors hover:bg-white/5 sm:px-3"
                >
                  <Thumb project={p} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-base leading-snug font-semibold">{p.title}</span>
                    <span className="block truncate text-sm text-muted">{p.short}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`grid size-9 shrink-0 place-items-center rounded-full border border-line transition-colors ${
                      isOpen ? "bg-accent-strong text-white" : "text-ink"
                    }`}
                  >
                    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M3 8h10" />
                      {!isOpen && <path d="M8 3v10" />}
                    </svg>
                  </span>
                </button>
              </h3>
              <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen} className="px-2 pt-1 pb-5 sm:px-3">
                <Visual project={p} />
                <p className="mt-4 text-sm leading-relaxed text-ink/90">{p.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li key={t} className="chip text-xs">
                      {t}
                    </li>
                  ))}
                </ul>
                <ProjectLinks project={p} />
              </div>
            </li>
          );
        })}
      </ul>

      {hiddenCount > 0 && (
        <div className="px-2 pt-3 pb-1 sm:px-3">
          <button type="button" onClick={toggleAll} aria-expanded={showAll} className="btn btn-secondary w-full">
            {showAll ? "Show fewer" : `View all ${projects.length} projects`}
          </button>
        </div>
      )}
    </div>
  );
}

function Thumb({ project }: { project: Project }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt=""
        width={64}
        height={40}
        className="h-10 w-16 shrink-0 rounded-lg border border-line object-cover"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className="grid h-10 w-16 shrink-0 place-items-center rounded-lg border border-line bg-linear-to-br from-accent-deep/60 to-bg-2 font-mono text-[11px] font-semibold tracking-wider text-accent-2"
    >
      {project.code}
    </span>
  );
}

/** Screenshot if there is one; otherwise a panel with the project's key number. */
function Visual({ project }: { project: Project }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        width={1600}
        height={1000}
        sizes="(min-width: 1024px) 40vw, 100vw"
        className="w-full rounded-2xl border border-line"
      />
    );
  }
  return (
    <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-[radial-gradient(120%_90%_at_85%_0%,rgb(37_99_235/0.45),transparent_60%),linear-gradient(160deg,#0b1a44,#050d24)]">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgb(147_197_253/0.12)_1px,transparent_1px),linear-gradient(90deg,rgb(147_197_253/0.12)_1px,transparent_1px)] [background-size:28px_28px]"
      />
      <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6">
        <span className="font-mono text-xs tracking-[0.18em] text-accent-2 uppercase">{project.code}</span>
        <span className="mt-1 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{project.highlight.value}</span>
        <span className="mt-1 text-sm text-muted">{project.highlight.label}</span>
      </div>
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.liveUrl && !project.githubUrl) {
    return project.note ? (
      <p className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-muted">
        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="3" y="7" width="10" height="7" rx="1.5" />
          <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
        </svg>
        {project.note}
      </p>
    ) : null;
  }
  return (
    <div className="mt-5 flex flex-wrap gap-3">
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Live Site
        </a>
      )}
      {project.githubUrl && (
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          GitHub
        </a>
      )}
    </div>
  );
}
