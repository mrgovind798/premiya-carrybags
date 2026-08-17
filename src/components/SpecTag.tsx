import type { ReactNode } from "react";

interface SpecTagProps {
  children: ReactNode;
  className?: string;
}

/**
 * A small hang-tag shape echoing the physical swing tags attached to
 * finished bags — used throughout the site for eyebrows, badges and labels.
 */
export function SpecTag({ children, className = "" }: SpecTagProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-sm border border-bronze/40 bg-paper px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-forest ${className}`}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full border border-bronze" />
      {children}
    </span>
  );
}
