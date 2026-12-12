import { ArrowUpRightIcon } from "lucide-react";
import { Section, SectionHeader } from "@/components/section";
import { projects } from "@/lib/site";
import type { Project } from "@/lib/site";

function ProjectCard({ project }: { project: Project }) {
  const links: Array<{ label: string; href: string }> = [];

  if (project.github) links.push({ label: "GitHub", href: project.github });
  if (project.demo) links.push({ label: "Live demo", href: project.demo });
  if (project.pypi) links.push({ label: "PyPI", href: project.pypi });

  return (
    <article className="flex flex-col rounded-xl border border-border bg-card p-6 lg:p-8">
      <header>
        <h3 className="text-lg font-semibold tracking-tight">{project.name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {project.tagline}
        </p>
      </header>

      <div className="mt-6 space-y-5 border-t border-border pt-6">
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-brand">
            Problem
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">
            {project.problem}
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-brand">
            Solution
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">
            {project.solution}
          </p>
        </div>
      </div>

      <ul
        aria-label={`${project.name} tech stack`}
        className="mt-6 flex flex-wrap gap-2 border-t border-border pt-6"
      >
        {project.stack.map((item) => (
          <li
            key={item}
            className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground"
          >
            {item}
          </li>
        ))}
      </ul>

      {links.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-6">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-foreground underline-offset-4 transition-colors hover:text-brand hover:underline"
            >
              {link.label}
              <ArrowUpRightIcon className="size-3.5" aria-hidden />
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeader
        kicker="Projects"
        title="Featured work"
        lede="A few systems I've designed, built, and shipped — each with the problem it solves, how it's solved, and the stack behind it."
      />
      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </Section>
  );
}
