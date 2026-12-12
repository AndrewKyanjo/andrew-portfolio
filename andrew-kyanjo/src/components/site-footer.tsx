import { cacheLife } from "next/cache";
import { site } from "@/lib/site";

/**
 * The current year, cached for a year: reading `new Date()` during prerender is
 * a blocking value under Next 16 Cache Components, and the year only needs to
 * refresh around New Year anyway (stale: 365d, then revalidate within 30d).
 */
export async function getCopyrightYear(): Promise<number> {
  "use cache";
  cacheLife({ stale: 31536000, revalidate: 2592000 });
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCopyrightYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <p className="font-mono text-xs text-muted-foreground">
          © {year} {site.name} — {site.location}
        </p>
        <nav aria-label="Footer" className="flex items-center gap-6">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            GitHub
          </a>
          <a
            href={site.impactGraph}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            impact.andrewkyanjo.xyz
          </a>
        </nav>
      </div>
    </footer>
  );
}
