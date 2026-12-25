/**
 * Keeps an element at its current height on screen while content above it
 * resizes, by scrolling to match on every frame. Gives way as soon as the
 * visitor scrolls. Returns a function that stops it early.
 */
export function holdInPlace(element: Element, durationMs: number): () => void {
  const top = element.getBoundingClientRect().top;
  const start = performance.now();
  let frame = requestAnimationFrame(adjust);

  function adjust(now: number) {
    const moved = element.getBoundingClientRect().top - top;
    if (moved !== 0) window.scrollBy({ top: moved, behavior: "instant" });

    if (now - start < durationMs) frame = requestAnimationFrame(adjust);
    else stop();
  }

  function stop() {
    cancelAnimationFrame(frame);
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchmove", stop);
  }

  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchmove", stop, { passive: true });
  return stop;
}
