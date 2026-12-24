import { Suspense } from "react";
import Reveal from "@/components/Reveal";
import WorkPanels, { WorkPanelsFromUrl } from "@/components/work/WorkPanels";

export default function WorkSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-12 sm:py-16"
    >
      <Reveal>
        <h2
          id="work-heading"
          className="mb-6 font-serif tracking-tight text-section"
        >
          Selected<span className="text-faint">&nbsp;Work</span>
        </h2>
      </Reveal>

      <Reveal delay={0.08}>
        {/* The page is static, so the URL is only known in the browser. Until
            then, and without JavaScript, the Personal tab is shown. */}
        <Suspense fallback={<WorkPanels active="personal" />}>
          <WorkPanelsFromUrl />
        </Suspense>
      </Reveal>
    </section>
  );
}
