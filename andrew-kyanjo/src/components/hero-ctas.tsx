import { ArrowRightIcon } from "lucide-react";

/**
 * The hero's closing band: the two clean CTAs ("View Projects" / "Get in Touch"),
 * on the same ink page as the hero so they read as one block.
 *
 * These reuse the hero's own button design (`ea-cta` classes from the Elias
 * component's injected stylesheet) so the two CTAs match the hero's nav button
 * exactly. Keep this component next to the hero on the page.
 */
export function HeroCtas() {
  return (
    <section
      aria-label="Start here"
      className="border-b border-brand-ink/10 bg-brand-page"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-16 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-20">
        <p className="max-w-md text-[15px] leading-relaxed text-[#77716e]">
          Selected work below — or start a conversation about pipelines, graphs,
          and machine learning in production.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a href="#projects" className="ea-cta">
            <span className="ea-cta-label">View Projects</span>
            <span aria-hidden className="ea-cta-mark">
              <ArrowRightIcon className="ea-cta-arrow ea-cta-arrow-out" strokeWidth={2} />
              <ArrowRightIcon className="ea-cta-arrow ea-cta-arrow-in" strokeWidth={2} />
            </span>
          </a>
          <a href="#contact" className="ea-cta">
            <span className="ea-cta-label">Get in Touch</span>
            <span aria-hidden className="ea-cta-mark">
              <ArrowRightIcon className="ea-cta-arrow ea-cta-arrow-out" strokeWidth={2} />
              <ArrowRightIcon className="ea-cta-arrow ea-cta-arrow-in" strokeWidth={2} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
