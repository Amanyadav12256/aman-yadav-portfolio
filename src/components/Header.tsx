"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { profile, sections } from "@/data/site";
import { scrollToSection } from "@/lib/scroll";
import Logo from "./Logo";

export default function Header() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  // Active link and progress line. The line is written straight to the DOM; React
  // only re-renders when the active section changes.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, y / max)) : 0})`;
      let current = 0;
      sections.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = i;
      });
      setActive(max > 0 && y >= max - 2 ? sections.length - 1 : current);
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  // Mobile menu: close on Escape (focus back to the button) and on outside clicks.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButtonRef.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-3 z-40 px-3 sm:top-4 sm:px-4">
      <div className="relative mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-full border border-line bg-bg-2/80 px-2 backdrop-blur-xl">
        <a href="#hero" onClick={(e) => go(e, "hero")} className="flex items-center gap-2.5 rounded-full pr-2">
          <Logo />
          <span className="font-display text-[15px] font-semibold tracking-tight md:hidden lg:inline">
            {profile.name}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={(e) => go(e, s.id)}
                  aria-current={active === i ? "true" : undefined}
                  className={`block rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                    active === i ? "bg-white/10 text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {s.navLabel}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contact" onClick={(e) => go(e, "contact")} className="btn btn-light h-11 px-4 text-sm">
            Let&apos;s Talk
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-white/5 md:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 bottom-0 h-0.5 overflow-hidden rounded-full bg-white/5">
          <div
            ref={barRef}
            className="h-full origin-left bg-accent"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        {open && (
          <div id="mobile-menu" className="card absolute inset-x-0 top-[calc(100%+8px)] p-2 md:hidden">
            <nav aria-label="Mobile">
              <ul className="flex flex-col">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      onClick={(e) => go(e, s.id)}
                      aria-current={active === i ? "true" : undefined}
                      className={`flex min-h-12 items-center justify-between rounded-2xl px-4 text-base font-medium ${
                        active === i ? "bg-white/10 text-ink" : "text-ink hover:bg-white/5"
                      }`}
                    >
                      {s.navLabel}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
