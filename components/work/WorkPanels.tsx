"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import ProjectGrid from "@/components/work/ProjectGrid";
import ProjectRows from "@/components/work/ProjectRows";
import WorkTabs from "@/components/work/WorkTabs";
import { parseTab, tabs, type TabId } from "@/data/work";

type Props = {
  active: TabId;
  onChange?: (id: TabId) => void;
};

export default function WorkPanels({ active, onChange }: Props) {
  // Panels fade in once the visitor changes tab, but not on the first load.
  const [initial] = useState(active);
  const [hasChanged, setHasChanged] = useState(false);
  if (!hasChanged && active !== initial) setHasChanged(true);

  return (
    <>
      <WorkTabs active={active} onChange={onChange} />

      {tabs.map((tab) => {
        const isActive = tab.id === active;

        return (
          <div
            key={tab.id}
            id={`panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab.id}`}
            hidden={!isActive}
            className={hasChanged ? "motion-safe:animate-rise" : undefined}
          >
            {tab.layout === "rows" ? (
              // A new key resets the rows, so a tab always opens on its first.
              <ProjectRows
                key={isActive ? "active" : "hidden"}
                projects={tab.projects}
              />
            ) : (
              <ProjectGrid projects={tab.projects} intro={tab.intro} />
            )}
          </div>
        );
      })}
    </>
  );
}

export function WorkPanelsFromUrl() {
  const active = parseTab(useSearchParams().get("tab"));

  const selectTab = (id: TabId) => {
    const url = new URL(window.location.href);
    url.searchParams.set("tab", id);
    window.history.replaceState(null, "", url);
  };

  return <WorkPanels active={active} onChange={selectTab} />;
}
