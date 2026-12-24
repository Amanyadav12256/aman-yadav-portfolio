import { credentials, credentialsIntro } from "@/data/site";
import Reveal from "../Reveal";
import Section, { SectionHeading } from "../Section";

export default function Credentials() {
  return (
    <Section id="credentials">
      <SectionHeading id="credentials" title="Track record & credentials" intro={credentialsIntro} />
      <div className="grid gap-4 lg:grid-cols-2">
        {credentials.map((c, i) => (
          <Reveal key={`${c.title}-${c.date}`} className={`card ${i === 0 ? "lg:col-span-2" : ""}`}>
            <article>
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                <h3 className="font-display text-xl leading-snug font-semibold tracking-tight">{c.title}</h3>
                {c.date && <p className="chip shrink-0 text-muted">{c.date}</p>}
              </div>
              {c.issuer && (
                <p className="mt-1 text-sm">
                  <span className="text-accent-2">{c.issuer}</span>
                  <span className="text-muted"> · {c.label}</span>
                </p>
              )}
              {c.points && (
                <ul className={`mt-4 grid gap-x-10 gap-y-2.5 text-sm leading-relaxed text-muted ${i === 0 ? "lg:grid-cols-2" : ""}`}>
                  {c.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-2" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
              {c.items && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {c.items.map((item) => (
                    <li key={item} className="chip">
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
