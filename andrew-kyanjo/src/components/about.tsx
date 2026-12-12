import { Section, SectionHeader } from "@/components/section";
import { aboutParagraphs, facts } from "@/lib/site";

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <SectionHeader
          kicker="About"
          title="Data infrastructure that doesn't need babysitting."
        />
        <div className="max-w-xl">
          {aboutParagraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="mb-5 text-[15px] leading-relaxed text-foreground/85 lg:text-base"
            >
              {paragraph}
            </p>
          ))}
          <dl className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.term} className="bg-card px-5 py-4">
                <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-brand">
                  {fact.term}
                </dt>
                <dd className="mt-1.5 text-sm text-foreground/85">{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
