import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import WorkSection from "@/components/work/WorkSection";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Tells search engines who the page is about. */
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: siteUrl,
  address: { "@type": "PostalAddress", addressLocality: site.location },
  sameAs: [site.github, site.linkedin],
};

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 sm:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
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
