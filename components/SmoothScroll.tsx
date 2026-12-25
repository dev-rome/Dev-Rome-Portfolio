"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { useCanHover } from "@/hooks/useMediaQuery";

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const canHover = useCanHover();

  // Lenis sits beside the page, not around it: wrapping the page once hover
  // support is known would remount it and restart the entrance animations.
  return (
    <>
      {children}
      {canHover && !reduce && (
        <ReactLenis root options={{ lerp: 0.1, anchors: true }} />
      )}
    </>
  );
}
