import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Shared editorial section wrapper: hairline top border, generous whitespace. */
export function Section({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("border-t border-border", className)}>
      <div className="mx-auto w-full max-w-5xl px-6 py-20 lg:px-8 lg:py-28">
        {children}
      </div>
    </section>
  );
}

/** Kicker + title + optional lede, used by every section. */
export function SectionHeader({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede?: string;
}) {
  return (
    <header className="max-w-2xl">
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-brand">
        {kicker}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance lg:text-4xl">
        {title}
      </h2>
      {lede && (
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground lg:text-base">
          {lede}
        </p>
      )}
    </header>
  );
}
