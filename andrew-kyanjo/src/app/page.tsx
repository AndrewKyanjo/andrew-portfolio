import Elias from "@/components/elias-author-hero";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { HeroCtas } from "@/components/hero-ctas";
import { Projects } from "@/components/projects";
import { SiteFooter } from "@/components/site-footer";
import { Stack } from "@/components/stack";
import { heroProps } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Elias {...heroProps} />
      <HeroCtas />
      <main>
        <About />
        <Projects />
        <Stack />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
