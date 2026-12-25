import type { Project } from "@/data/work";

type Props = {
  project: Project;
  liveLabel?: string;
};

export default function ProjectLinks({
  project,
  liveLabel = "Live site",
}: Props) {
  const links = [
    { label: liveLabel, href: project.liveUrl },
    { label: "Code", href: project.codeUrl },
    { label: "Case study", href: project.caseStudyUrl },
  ].filter((link) => link.href);

  if (links.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-x-6 text-sm">
      {links.map(({ label, href }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-2 underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent motion-reduce:transition-none"
          >
            <span className="sr-only">{project.name} </span>
            {label}
            <span aria-hidden> ↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
