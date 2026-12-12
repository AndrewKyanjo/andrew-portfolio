import { Section, SectionHeader } from "@/components/section";
import { stackGroups } from "@/lib/site";

export function Stack() {
  return (
    <Section id="stack">
      <SectionHeader
        kicker="Stack"
        title="Tools I reach for"
        lede="Grouped by where they live in the work — no progress bars, just what gets used in production."
      />
      <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {stackGroups.map((group) => (
          <div key={group.title} className="bg-card p-6 lg:p-8">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-brand">
              {group.title}
            </h3>
            <ul className="mt-5 space-y-2.5">
              {group.items.map((item) => (
                <li key={item} className="font-mono text-sm text-foreground/85">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
