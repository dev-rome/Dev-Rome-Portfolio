import MagneticLink from "@/components/MagneticLink";
import Reveal from "@/components/Reveal";
import { site } from "@/data/site";

const links = [
  { label: "LinkedIn", alt: "connect", href: site.linkedin, external: true },
  {
    label: "Email",
    alt: "say hi",
    href: `mailto:${site.email}`,
    external: false,
  },
  ...(site.resume
    ? [{ label: "Résumé", alt: "view PDF", href: site.resume, external: true }]
    : []),
  { label: "GitHub", alt: "@dev-rome", href: site.github, external: true },
];

export default function Footer() {
  return (
    <footer className="border-t border-line py-20 sm:py-24">
      <Reveal>
        <p className="mb-8 font-mono text-xs uppercase tracking-[0.18em] text-muted">
          Get in touch
        </p>
        <p className="mb-10 max-w-[30ch] font-serif leading-snug text-[clamp(1.125rem,3vw,1.625rem)]">
          Hiring for a front-end role? I&rsquo;d like to hear about it.
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <div className="flex flex-wrap gap-4">
          {links.map((link) => (
            <MagneticLink
              key={link.label}
              href={link.href}
              label={link.label}
              alt={link.alt}
              external={link.external}
            />
          ))}
        </div>
      </Reveal>
      <Reveal delay={0.16}>
        <p className="mt-8 font-mono text-xs text-muted">
          Also taking on select freelance work.
        </p>
        <p className="mt-12 font-mono text-2xs tracking-wide text-muted">
          © {new Date().getFullYear()} {site.name}
        </p>
      </Reveal>
    </footer>
  );
}
