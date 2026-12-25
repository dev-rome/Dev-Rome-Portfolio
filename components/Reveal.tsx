"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE } from "@/lib/motion";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Where the entrance starts from. Rises 16px by default. */
  from?: { y?: number; scale?: number };
};

/**
 * Fades content in as it enters the screen. globals.css shows it straight away
 * for reduced motion and without JavaScript, because the server always sends the
 * hidden starting state.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  from = { y: 16 },
}: Props) {
  return (
    <motion.div
      data-animate
      className={className}
      initial={{ opacity: 0, ...from }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
