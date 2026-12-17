"use client";

import type { ComponentProps } from "react";
import { scrollToSection } from "@/lib/scroll";

type Props = Omit<ComponentProps<"a">, "href" | "onClick"> & {
  to: string;
  onNavigate?: () => void;
};

/** In-page link that scrolls to a section (smooth, or instant for reduced motion). */
export default function SectionLink({ to, onNavigate, children, ...rest }: Props) {
  return (
    <a
      href={`#${to}`}
      onClick={(e) => {
        e.preventDefault();
        onNavigate?.();
        scrollToSection(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
