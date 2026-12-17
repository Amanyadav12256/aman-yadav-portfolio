import { credentials, credentialsIntro } from "@/data/site";
import Reveal from "../Reveal";
import Section, { SectionHeading } from "../Section";

export default function Credentials() {
  return (
    <Section id="credentials">
      <SectionHeading id="credentials" eyebrow="Experience" title="Track record & credentials" intro={credentialsIntro} />
      <div className="flex flex-col gap-4">
        {credentials.map((c, i) => (
          <Reveal key={`${c.title}-${c.date}`} className="glass" delay={Math.min(i, 3) * 60}>
            <article>
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-semibold tracking-[0.16em] text-accent-2 uppercase">{c.label}</p>
                {c.date && <p className="shrink-0 font-mono text-xs text-muted">{c.date}</p>}
              </div>
              <h3 className="mt-3 font-display text-xl leading-snug font-semibold tracking-tight">{c.title}</h3>
              {c.issuer && <p className="mt-1 text-sm text-muted">{c.issuer}</p>}
              {c.description && <p className="mt-3 text-sm leading-relaxed text-ink/85">{c.description}</p>}
              {c.items && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {c.items.map((item) => (
                    <li key={item} className="chip text-xs">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {(c.pdfUrl || c.verifyUrl) && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {c.pdfUrl && (
                    <>
                      <a href={c.pdfUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                        View PDF
                      </a>
                      <a href={c.pdfUrl} download className="btn btn-secondary">
                        Download
                      </a>
                    </>
                  )}
                  {c.verifyUrl && (
                    <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                      Verify
                    </a>
                  )}
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
