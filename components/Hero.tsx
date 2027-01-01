"use client";

import { motion, useReducedMotion } from "motion/react";
import KineticHeading from "@/components/KineticHeading";
import { site } from "@/data/site";
import { EASE } from "@/lib/motion";

const linkClass =
  "border-b border-ink py-1 transition-colors duration-300 hover:border-accent hover:text-muted motion-reduce:transition-none";

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay: reduce ? 0 : delay },
  });

  return (
    <section className="py-24 sm:py-28">
      <motion.p
        {...fade(0)}
        data-animate
        className="mb-7 text-xs uppercase tracking-[0.2em] text-muted"
      >
        Hello — I&rsquo;m Rome
      </motion.p>

      <KineticHeading
        text="I b*u*ild fr*o*nt*e*nd th*a*t f*ee*ls."
        className="font-serif font-normal leading-[0.94] text-[clamp(2.875rem,11.5vw,8.875rem)]"
      />

      <motion.p
        {...fade(0.6)}
        data-animate
        className="mt-11 max-w-[52ch] text-sm leading-relaxed text-muted"
      >
        I&rsquo;m a front-end engineer working in React, Next.js and TypeScript.
        I care about the details people feel: interaction, performance and
        accessibility.
      </motion.p>

      <motion.div
        {...fade(0.7)}
        data-animate
        className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm"
      >
        <a href="#work" className={linkClass}>
          View work
        </a>
        {site.resume && (
          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Résumé
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </motion.div>
    </section>
  );
}
