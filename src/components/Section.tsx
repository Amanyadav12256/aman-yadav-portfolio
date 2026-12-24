import type { ReactNode } from "react";
import type { SectionId } from "@/data/site";

type Props = { id: SectionId; children: ReactNode };

export default function Section({ id, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-12 sm:scroll-mt-4 py-14 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  );
}

export function SectionHeading({ id, title, intro }: { id: SectionId; title: string; intro?: string }) {
  return (
    <div className="mb-8 max-w-2xl sm:mb-10">
      <h2 id={`${id}-title`} className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-3 leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}
