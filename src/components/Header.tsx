"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { profile, sections } from "@/data/site";
import { getProgress, subscribeProgress } from "@/lib/progress";
import { scrollToSection } from "@/lib/scroll";
import Logo from "./Logo";

// Only the rounded index is a React snapshot, so the header re-renders when the
// active section changes, not on every animation frame.
const getActive = () => Math.round(getProgress());
const getServerActive = () => 0;

export default function Header() {
  const active = useSyncExternalStore(subscribeProgress, getActive, getServerActive);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const last = sections.length - 1;

  // Progress line: written straight to the DOM.
  useEffect(() => {
    const update = (p: number) => {
      if (barRef.current) barRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, p / last))})`;
    };
    update(getProgress());
    return subscribeProgress(update);
  }, [last]);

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
      <div className="relative mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-full border border-line bg-bg/60 px-2 shadow-[0_10px_30px_rgb(2_8_30/0.5)] backdrop-blur-xl">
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
                    active === i ? "bg-accent-strong text-white" : "text-muted hover:bg-white/5 hover:text-ink"
                  }`}
                >
                  {s.navLabel}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contact" onClick={(e) => go(e, "contact")} className="btn btn-primary h-11 px-4 text-sm">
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
            className="h-full origin-left bg-linear-to-r from-accent-2 to-accent"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        {open && (
          <div id="mobile-menu" className="glass absolute inset-x-0 top-[calc(100%+8px)] bg-bg/95 p-2 md:hidden">
            <nav aria-label="Mobile">
              <ul className="flex flex-col">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      onClick={(e) => go(e, s.id)}
                      aria-current={active === i ? "true" : undefined}
                      className={`flex min-h-12 items-center justify-between rounded-2xl px-4 text-base font-medium ${
                        active === i ? "bg-accent-strong text-white" : "text-ink hover:bg-white/5"
                      }`}
                    >
                      {s.navLabel}
                      <span className="font-mono text-xs opacity-70">{String(i + 1).padStart(2, "0")}</span>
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
