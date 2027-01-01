import Image from "next/image";
import Reveal from "@/components/Reveal";
import ProjectLinks from "@/components/work/ProjectLinks";
import type { Project } from "@/data/work";

type Props = {
  projects: Project[];
  intro?: string;
};

export default function ProjectGrid({ projects, intro }: Props) {
  return (
    <div className="py-8">
      {intro && (
        <p className="mb-8 max-w-2xl text-sm leading-relaxed text-muted">
          {intro}
        </p>
      )}
      <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <div className="relative mb-4 aspect-8/5 overflow-hidden rounded-lg bg-line">
              <Reveal className="absolute inset-0" from={{ scale: 1.04 }}>
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  sizes="(min-width: 1024px) 464px, (min-width: 640px) 45vw, 90vw"
                  className="object-cover"
                />
              </Reveal>
            </div>
            <h3 className="font-serif text-2xl">{project.name}</h3>
            {project.label && (
              <p className="mt-1 text-2xs tracking-wider text-muted uppercase">
                {project.label}
              </p>
            )}
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {project.summary}
            </p>
            <p className="mt-2 mb-1 text-xs text-muted">
              {project.stack.join(" · ")}
            </p>
            <ProjectLinks project={project} liveLabel="Live demo" />
          </li>
        ))}
      </ul>
    </div>
  );
}
