import Reveal from "@/components/Reveal";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section className="py-12 sm:py-16">
      <Reveal>
        <h2 className="mb-7 font-serif tracking-tight text-section">
          Where <span className="text-faint">I&rsquo;ve&nbsp;been</span>
        </h2>
      </Reveal>
      <Reveal delay={0.08}>
        <ul>
          {experience.map((item) => (
            <li
              key={item.role}
              className="flex justify-between gap-6 border-t border-line py-3.5 text-sm tracking-wide"
            >
              <span>{item.role}</span>
              <span className="shrink-0 whitespace-nowrap text-muted">
                {item.years}
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
