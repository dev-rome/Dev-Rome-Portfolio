"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useLetterLean } from "@/hooks/useLetterLean";
import { EASE } from "@/lib/motion";

type Props = {
  /** Letters between asterisks are accented italics. */
  text: string;
  className?: string;
};

const STAGGER = 0.022;
const BASE_DELAY = 0.1;

/** Splits the text into words of letters, each numbered by its place overall. */
function parseWords(text: string) {
  let index = 0;

  return text
    .split(" ")
    .map((word) =>
      word
        .split("*")
        .flatMap((part, i) =>
          [...part].map((char) => ({
            char,
            accent: i % 2 === 1,
            index: index++,
          })),
        ),
    );
}

export default function KineticHeading({ text, className }: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLHeadingElement>(null);
  useLetterLean(ref);

  return (
    <h1 ref={ref} className={className} aria-label={text.replaceAll("*", "")}>
      <span aria-hidden>
        {parseWords(text).map((word) => (
          <span
            key={word[0].index}
            className="me-[0.2em] inline-block whitespace-nowrap"
          >
            {word.map(({ char, accent, index }) => (
              <span
                key={index}
                data-letter
                className="inline-block align-bottom"
              >
                {/* The padding leaves room for letters wider than their own
                    space, such as "f", which the overflow would clip. */}
                <span className="-mx-[0.1em] inline-block overflow-hidden px-[0.1em] align-bottom">
                  <motion.span
                    data-animate
                    className={`inline-block ${accent ? "px-[0.03em] text-accent italic" : ""}`}
                    initial={reduce ? false : { y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 0.8,
                      ease: EASE,
                      delay: reduce ? 0 : BASE_DELAY + index * STAGGER,
                    }}
                  >
                    {char}
                  </motion.span>
                </span>
              </span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
}
