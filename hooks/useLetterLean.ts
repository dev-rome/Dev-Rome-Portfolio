import { useEffect, type RefObject } from "react";
import { useHoverEffects } from "@/hooks/useHoverEffects";

/** How close the pointer must be to move a letter, in pixels. */
const RADIUS = 160;
/** The furthest a letter can move, in pixels. */
const STRENGTH = 10;
/** The share of the remaining distance covered each frame. */
const SMOOTHING = 0.18;

/** Leans every `[data-letter]` inside the element toward the pointer. */
export function useLetterLean(ref: RefObject<HTMLElement | null>) {
  const enabled = useHoverEffects();

  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element) return;

    const letters = [
      ...element.querySelectorAll<HTMLElement>("[data-letter]"),
    ].map((node) => ({ node, x: 0, y: 0 }));
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;

    const reset = () => {
      for (const { node } of letters) node.style.transform = "";
    };

    const tick = () => {
      // Read every position before writing, so the browser lays out only once.
      const rects = letters.map(({ node }) => node.getBoundingClientRect());
      let moving = false;

      letters.forEach((letter, i) => {
        let targetX = 0;
        let targetY = 0;

        if (pointer) {
          const rect = rects[i];
          const dx = pointer.x - (rect.left + rect.width / 2 - letter.x);
          const dy = pointer.y - (rect.top + rect.height / 2 - letter.y);
          const distance = Math.hypot(dx, dy);

          if (distance > 0 && distance < RADIUS) {
            const pull = (1 - distance / RADIUS) * STRENGTH;
            targetX = (dx / distance) * pull;
            targetY = (dy / distance) * pull;
          }
        }

        letter.x += (targetX - letter.x) * SMOOTHING;
        letter.y += (targetY - letter.y) * SMOOTHING;
        letter.node.style.transform = `translate(${letter.x}px, ${letter.y}px)`;
        if (Math.abs(letter.x) > 0.1 || Math.abs(letter.y) > 0.1) moving = true;
      });

      if (pointer || moving) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
        reset();
      }
    };

    const follow = (event: MouseEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const release = () => {
      pointer = null;
    };

    element.addEventListener("mouseenter", follow);
    element.addEventListener("mousemove", follow);
    element.addEventListener("mouseleave", release);

    return () => {
      cancelAnimationFrame(frame);
      reset();
      element.removeEventListener("mouseenter", follow);
      element.removeEventListener("mousemove", follow);
      element.removeEventListener("mouseleave", release);
    };
  }, [enabled, ref]);
}
