import type { ReactNode } from "react";
import { sections, type SectionId } from "@/data/site";

type Props = { id: SectionId; children: ReactNode };

/**
 * Full-height section. Content sits in the left ~44% on desktop and is centred
 * on mobile, with bottom padding that matches the portrait's height at each
 * breakpoint (see ScrollPortrait) so text rests above the face.
 */
export default function Section({ id, children }: Props) {
  const caption = sections.find((s) => s.id === id)?.poseCaption;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative flex min-h-[100dvh] items-center pt-24 pb-[44dvh] sm:pb-[50dvh] md:pb-[54dvh] lg:min-h-[112vh] lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mx-auto w-full max-w-xl lg:mx-0 lg:w-[44%] lg:max-w-none">
          {caption && (
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{caption}</p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({ id, eyebrow, title, intro }: { id: SectionId; eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="mb-6">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={`${id}-title`} className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-3 leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}
