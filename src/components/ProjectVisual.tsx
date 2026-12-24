import type { ReactNode } from "react";
import type { Project } from "@/data/site";

/** Small diagrams that stand in for screenshots of private work. */
export default function ProjectVisual({ kind }: { kind: NonNullable<Project["visual"]> }) {
  return (
    <div className="flex min-h-52 flex-col justify-center rounded-xl border border-line bg-bg p-4 sm:p-5">
      {kind === "database" && <Database />}
      {kind === "etl" && <Etl />}
      {kind === "benchmark" && <Benchmark />}
    </div>
  );
}

function Node({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return (
    <div
      className={`rounded-lg border px-3 py-2.5 text-center text-xs leading-snug sm:text-sm ${
        accent ? "border-accent-2/40 bg-accent/15 text-ink" : "border-line bg-bg-2 text-ink"
      }`}
    >
      {children}
    </div>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 12" className="my-1.5 w-6 shrink-0 rotate-90 self-center text-muted sm:my-0 sm:rotate-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 6h21M17 1.5 22 6l-5 4.5" />
    </svg>
  );
}

function Database() {
  return (
    <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-3">
      <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-1">
        <Node>psql</Node>
        <Node>DBeaver</Node>
      </div>
      <Arrow />
      <div className="min-w-0 sm:flex-1">
        <Node>PostgreSQL wire protocol</Node>
      </div>
      <Arrow />
      <div className="min-w-0 sm:flex-1">
        <Node accent>One encrypted columnar file</Node>
      </div>
    </div>
  );
}

function Etl() {
  return (
    <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-3">
      <div className="min-w-0 sm:flex-1">
        <Node>PostgreSQL</Node>
      </div>
      <Arrow />
      <div className="min-w-0 sm:flex-[1.3] rounded-lg border border-accent-2/40 bg-accent/15 p-3">
        <div className="grid grid-cols-6 gap-1" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => (
            <span key={i} className={`h-3 rounded-[3px] ${i < 12 ? "bg-accent-2" : "bg-white/15"}`} />
          ))}
        </div>
        <p className="mt-2.5 text-center text-xs leading-snug sm:text-sm">Chunks with checkpoints and resume</p>
      </div>
      <Arrow />
      <div className="min-w-0 sm:flex-1">
        <Node>SQL Server</Node>
      </div>
    </div>
  );
}

/** Bar lengths are to scale: 1 vs 6.4. */
function Benchmark() {
  return (
    <div>
      <p className="text-xs text-muted sm:text-sm">Relative file size</p>
      <div className="mt-4 space-y-4 text-sm">
        <div>
          <p className="flex justify-between">
            SQLite <span className="text-muted">6.4×</span>
          </p>
          <div className="mt-1.5 h-4 rounded bg-white/20" />
        </div>
        <div>
          <p className="flex justify-between">
            Our database, fully encrypted <span className="text-accent-2">1×</span>
          </p>
          <div className="mt-1.5 h-4 w-[15.6%] rounded bg-accent-2" />
        </div>
      </div>
    </div>
  );
}
