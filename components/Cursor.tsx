"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useHoverEffects } from "@/hooks/useHoverEffects";

type Mode = "default" | "link" | "view";

const MODE_CLASSES: Record<Mode, string> = {
  default: "size-2.5 bg-accent",
  link: "size-2.5 bg-ink",
  view: "size-14 bg-ink",
};

export default function Cursor() {
  const enabled = useHoverEffects();
  const [mode, setMode] = useState<Mode>("default");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 350, damping: 30, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 350, damping: 30, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const update = (target: Element | null) => {
      if (target?.closest('[data-cursor="view"]')) setMode("view");
      else if (target?.closest("a, button")) setMode("link");
      else setMode("default");
    };
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) =>
      update(e.target instanceof Element ? e.target : null);
    // A press can change what is under a still pointer, such as opening a row.
    const click = (e: MouseEvent) =>
      requestAnimationFrame(() =>
        update(document.elementFromPoint(e.clientX, e.clientY)),
      );

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    document.addEventListener("click", click);

    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("click", click);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed left-0 top-0 z-9999"
    >
      <div
        className={`grid -translate-x-1/2 -translate-y-1/2 place-items-center overflow-hidden rounded-full transition-[width,height,background-color] duration-300 ease-fluid ${MODE_CLASSES[mode]}`}
      >
        <span
          className={`text-2xs text-stone transition-opacity duration-200 ${
            mode === "view" ? "opacity-100" : "opacity-0"
          }`}
        >
          View
        </span>
      </div>
    </motion.div>
  );
}
