"use client";

import Image from "next/image";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import CursorPreview from "@/components/work/CursorPreview";
import ProjectLinks from "@/components/work/ProjectLinks";
import type { Project } from "@/data/work";
import { holdInPlace } from "@/lib/holdInPlace";

/** Matches the duration-400 class on the row details. */
const ROW_DURATION_MS = 400;

export default function ProjectRows({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState<string | null>(projects[0].slug);
  const [hovered, setHovered] = useState<string | null>(null);
  const stopHolding = useRef<(() => void) | null>(null);
  const lenis = useLenis();

  // An open row already shows its screenshot, so only closed rows preview it.
  const previewed =
    projects.find(({ slug }) => slug === hovered && slug !== open) ?? null;

  useEffect(() => () => stopHolding.current?.(), []);

  // Closing a row above the pressed one would push it off a phone screen, so
  // it holds its place while the heights change.
  const toggle = (button: HTMLButtonElement, slug: string) => {
    stopHolding.current?.();
    lenis?.scrollTo(window.scrollY, { immediate: true });
    stopHolding.current = holdInPlace(button, ROW_DURATION_MS + 50);
    setOpen(slug === open ? null : slug);
  };

  return (
    <>
      <ul className="[overflow-anchor:none]">
        {projects.map((project, i) => {
          const isOpen = project.slug === open;
          const isPreviewed = project === previewed;

          return (
            <li key={project.slug} className="border-b border-line">
              <h3>
                <button
                  type="button"
                  id={`${project.slug}-header`}
                  data-cursor={isOpen ? undefined : "view"}
                  aria-expanded={isOpen}
                  aria-controls={`${project.slug}-details`}
                  onClick={(event) => toggle(event.currentTarget, project.slug)}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setHovered(project.slug);
                  }}
                  onPointerLeave={() => setHovered(null)}
                  className={`flex w-full cursor-pointer items-baseline gap-5 py-6 text-left transition-opacity duration-500 ease-fluid motion-reduce:transition-none ${
                    previewed && !isPreviewed ? "opacity-60" : ""
                  }`}
                >
                  <span
                    aria-hidden
                    className="hidden w-8 shrink-0 text-xs text-muted sm:block"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`min-w-0 font-serif text-[clamp(1.5rem,7vw,3.75rem)] leading-[1.05] transition-transform duration-500 ease-fluid motion-reduce:transition-none ${
                      isPreviewed ? "motion-safe:translate-x-6" : ""
                    }`}
                  >
                    {project.name}
                  </span>
                  <span className="ml-auto shrink-0 text-2xs tracking-wider text-muted">
                    {project.year}
                  </span>
                  <span aria-hidden className="w-3 shrink-0 text-center">
                    {isOpen ? "–" : "+"}
                  </span>
                </button>
              </h3>

              <div
                id={`${project.slug}-details`}
                data-collapsed={isOpen ? undefined : ""}
                className="group grid grid-rows-[1fr] transition-[grid-template-rows,visibility] duration-400 ease-fluid data-collapsed:invisible data-collapsed:grid-rows-[0fr] motion-reduce:transition-none"
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="grid gap-6 pb-10 sm:pl-13 md:grid-cols-2 md:gap-8">
                    <div className="relative aspect-8/5 overflow-hidden rounded-lg bg-line">
                      <Image
                        src={project.image.src}
                        alt={project.image.alt}
                        fill
                        sizes="(min-width: 1024px) 440px, (min-width: 768px) 45vw, 90vw"
                        className="object-cover object-top-left transition-[opacity,scale] duration-700 ease-fluid group-data-collapsed:scale-104 group-data-collapsed:opacity-0 motion-reduce:transition-none"
                      />
                    </div>
                    <div className="flex flex-col items-start gap-4">
                      {project.label && (
                        <p className="text-2xs tracking-wider text-muted uppercase">
                          {project.label}
                        </p>
                      )}
                      <p className="text-sm leading-relaxed">
                        {project.summary}
                      </p>
                      <p className="text-xs leading-relaxed text-muted">
                        {project.stack.join(" · ")}
                      </p>
                      <ProjectLinks project={project} />
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <CursorPreview project={previewed} />
    </>
  );
}
