import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import WorkSection from "@/components/work/WorkSection";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { site } from "@/data/site";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 sm:px-8">
      <Reveal>
        <header className="flex flex-col gap-2 border-b border-line py-6 font-mono text-xs tracking-wide text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            <b className="font-medium text-ink">{site.name}</b> — {site.role}
          </span>
          <span className="flex items-center gap-2">
            <span className="size-1.75 rounded-full bg-accent" />
            {site.status}
          </span>
          <span>{site.location}</span>
        </header>
      </Reveal>
      <main>
        <Hero />
        <Experience />
        <WorkSection />
      </main>
      <Footer />
    </div>
  );
}
