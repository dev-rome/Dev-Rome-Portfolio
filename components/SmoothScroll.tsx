"use client";

import { ReactLenis } from "lenis/react";
import { useHoverEffects } from "@/hooks/useHoverEffects";

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const enabled = useHoverEffects();

  // Lenis sits beside the page, not around it: wrapping the page once hover
  // support is known would remount it and restart the entrance animations.
  return (
    <>
      {children}
      {enabled && <ReactLenis root options={{ lerp: 0.1, anchors: true }} />}
    </>
  );
}
