"use client";

import type { MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useHoverEffects } from "@/hooks/useHoverEffects";

type Props = {
  href: string;
  label: string;
  alt: string;
  external?: boolean;
};

const SPRING = { stiffness: 200, damping: 20, mass: 0.5 };

export default function MagneticLink({ href, label, alt, external }: Props) {
  const enabled = useHoverEffects();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);
  // The label moves further than its button, which gives the pull some depth.
  const labelX = useTransform(springX, (value) => value * 0.43);
  const labelY = useTransform(springY, (value) => value * 0.4);

  const onMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!enabled) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * 0.35);
    y.set((event.clientY - (rect.top + rect.height / 2)) * 0.5);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: springX, y: springY }}
      className="group relative inline-block overflow-hidden rounded-full border border-line px-6 py-3 font-serif text-2xl text-ink transition-colors duration-300 hover:border-ink focus-visible:border-ink"
    >
      <span className="absolute inset-0 z-0 translate-y-full bg-ink transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none" />
      <motion.span
        style={{ x: labelX, y: labelY }}
        className="relative z-10 inline-block"
      >
        <span className="inline-block h-[1.25em] overflow-hidden align-bottom">
          <span className="flex flex-col text-center transition-transform duration-500 ease-fluid group-hover:-translate-y-1/2 group-focus-visible:-translate-y-1/2 motion-reduce:transition-none">
            <span className="whitespace-nowrap leading-tight">{label}</span>
            <span
              aria-hidden
              className="whitespace-nowrap leading-tight text-stone"
            >
              {alt}
            </span>
          </span>
        </span>
      </motion.span>
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </motion.a>
  );
}
