import { contact, copyrightYear, profile } from "@/data/site";
import CopyEmailButton from "../CopyEmailButton";
import Logo from "../Logo";
import Reveal from "../Reveal";
import Section from "../Section";
import SectionLink from "../SectionLink";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Contact() {
  const showPhone = contact.showPhone && contact.phone;
  return (
    <Section id="contact">
      <Reveal className="glass">
        <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-bg/40 px-3 py-1.5 text-xs font-medium text-ink">
          <span className="status-dot size-2 rounded-full bg-green-400" aria-hidden="true" />
          {contact.availability}
        </p>
        <h2 id="contact-title" className="mt-5 font-display text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl">
          {contact.headline}
        </h2>
        <p className="mt-4 leading-relaxed text-muted">{contact.text}</p>

        <dl className="mt-6 space-y-3">
          <div>
            <dt className="font-mono text-xs tracking-[0.16em] text-muted uppercase">Email</dt>
            <dd>
              <a href={`mailto:${contact.email}`} className="text-lg font-semibold break-all text-ink underline-offset-4 hover:text-accent-2 hover:underline">
                {contact.email}
              </a>
            </dd>
          </div>
          {showPhone && (
            <div>
              <dt className="font-mono text-xs tracking-[0.16em] text-muted uppercase">Phone</dt>
              <dd>
                <a href={`tel:${contact.phone.replace(/\s+/g, "")}`} className="text-lg font-semibold text-ink underline-offset-4 hover:text-accent-2 hover:underline">
                  {contact.phone}
                </a>
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <CopyEmailButton email={contact.email} />
          <a href={`mailto:${contact.email}`} className="btn btn-secondary">
            Send Email
          </a>
          {contact.whatsapp && (
            <a href={`https://wa.me/${contact.whatsapp}`} {...external} className="btn btn-secondary">
              WhatsApp
            </a>
          )}
        </div>
      </Reveal>

      <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm text-muted">
        <div className="flex items-center gap-3">
          <Logo size="sm" />
          <span>
            © {copyrightYear} {profile.name}
          </span>
        </div>
        <nav aria-label="Social" className="flex items-center gap-1">
          <a href={contact.github} {...external} className="rounded-full px-3 py-2 hover:bg-white/5 hover:text-ink">
            GitHub
          </a>
          <a href={contact.linkedin} {...external} className="rounded-full px-3 py-2 hover:bg-white/5 hover:text-ink">
            LinkedIn
          </a>
          <SectionLink to="hero" className="rounded-full px-3 py-2 font-mono text-xs tracking-[0.16em] hover:bg-white/5 hover:text-ink">
            TOP ↑
          </SectionLink>
        </nav>
      </footer>
    </Section>
  );
}
