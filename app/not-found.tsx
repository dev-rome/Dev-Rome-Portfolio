import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `Page not found — ${site.name}`,
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-5xl flex-col items-start justify-center px-6 py-24 sm:px-8">
      <p className="mb-7 text-xs tracking-[0.2em] text-muted uppercase">
        Error 404
      </p>
      <h1 className="font-serif text-[clamp(2.875rem,9vw,6rem)] leading-[0.94]">
        This page doesn&rsquo;t exist.
      </h1>
      <p className="mt-8 max-w-[52ch] text-sm leading-relaxed text-muted">
        The link may be out of date, or the address may have a typo. My work and
        contact details are on the home page.
      </p>
      <Link
        href="/"
        className="mt-8 border-b border-ink py-1 text-sm transition-colors duration-300 hover:border-accent hover:text-muted motion-reduce:transition-none"
      >
        Go to the home page
      </Link>
    </main>
  );
}
