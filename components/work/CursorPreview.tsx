"use client";

import Image from "next/image";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useCanHover } from "@/hooks/useMediaQuery";
import { EASE } from "@/lib/motion";
import type { Project } from "@/data/work";

const SPRING = { stiffness: 150, damping: 20, mass: 0.5 };

export default function CursorPreview({
  project,
}: {
  project: Project | null;
}) {
  const reduce = useReducedMotion();
  const canHover = useCanHover();
  const enabled = canHover && !reduce;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);

  useEffect(() => {
    if (!enabled) return;

    let placed = false;
    const follow = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      // Start under the pointer rather than flying in from the corner.
      if (!placed) {
        springX.jump(event.clientX);
        springY.jump(event.clientY);
        placed = true;
      }
    };
    // Scrolling a row under a still pointer fires mouseover, not mousemove.
    window.addEventListener("mousemove", follow, { passive: true });
    window.addEventListener("mouseover", follow, { passive: true });
    return () => {
      window.removeEventListener("mousemove", follow);
      window.removeEventListener("mouseover", follow);
    };
  }, [enabled, x, y, springX, springY]);

  if (!enabled) return null;

  // Rendered on the body: an animated ancestor would break fixed positioning.
  return createPortal(
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-50"
      style={{ x: springX, y: springY }}
    >
      <AnimatePresence>
        {project && (
          <motion.div
            key="preview"
            className="relative aspect-8/5 w-72 overflow-hidden rounded-lg bg-ink shadow-2xl"
            style={{ x: "-50%", y: "-50%" }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <Image
              src={project.image.src}
              alt=""
              loading="eager"
              fill
              sizes="288px"
              className="object-cover object-top-left"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>,
    document.body,
  );
}
