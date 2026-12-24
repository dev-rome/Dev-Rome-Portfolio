"use client";

import { useRef, type KeyboardEvent } from "react";
import { tabs, type TabId } from "@/data/work";

type Props = {
  active: TabId;
  onChange?: (id: TabId) => void;
};

export default function WorkTabs({ active, onChange }: Props) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const last = tabs.length - 1;
    const targets: Record<string, number> = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;

    event.preventDefault();
    buttons.current[next]?.focus();
    onChange?.(tabs[next].id);
  };

  return (
    <div className="border-b border-line">
      {/* The padding leaves room for focus outlines, which scrolling would clip. */}
      <div
        role="tablist"
        aria-label="Project type"
        className="-m-1.5 flex gap-5 overflow-x-auto p-1.5 [scrollbar-width:none] sm:gap-8"
      >
        {tabs.map((tab, i) => {
          const isActive = tab.id === active;

          return (
            <button
              key={tab.id}
              ref={(node) => {
                buttons.current[i] = node;
              }}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onChange?.(tab.id)}
              onKeyDown={(event) => onKeyDown(event, i)}
              className={`shrink-0 cursor-pointer border-b-2 py-3.5 text-xs transition-colors motion-reduce:transition-none sm:text-sm ${
                isActive
                  ? "border-ink text-ink"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {tab.label}{" "}
              <span className="text-2xs text-muted">
                {tab.projects.length}
                <span className="sr-only"> projects</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
