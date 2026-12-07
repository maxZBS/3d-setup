import type { KeyboardEvent } from "react";
import { cn } from "../shared/cn.util";
import { useSetupStore } from "../shared/setup.store";
import type { PanelTab } from "../shared/setup.type";

const TABS: Array<{ id: PanelTab; label: string }> = [
  { id: "style", label: "Style" },
  { id: "display", label: "Display" },
  { id: "lighting", label: "Lighting" },
  { id: "extras", label: "Extras" }
];

export function ConfigTabs() {
  const activeTab = useSetupStore((state) => {
    return state.activeTab;
  });
  const setActiveTab = useSetupStore((state) => {
    return state.setActiveTab;
  });

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + TABS.length) % TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = TABS.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActiveTab(TABS[nextIndex].id);
    const buttons = event.currentTarget.parentElement?.querySelectorAll(
      "[data-config-tab]",
    );
    const nextButton = buttons?.[nextIndex];
    if (nextButton instanceof HTMLButtonElement) {
      nextButton.focus();
    }
  };

  return (
    <div
      aria-label="Configurator sections"
      className="flex items-center justify-between border-b border-white/10"
      role="tablist"
    >
      {TABS.map((tab, index) => {
        return (
          <button
            aria-controls={`panel-${tab.id}`}
            aria-selected={activeTab === tab.id}
            className={cn(
              "-mb-px min-h-11 border-b border-transparent px-0 text-xs font-medium text-white/40 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-lavender",
              activeTab === tab.id && "border-lavender text-lavender",
            )}
            data-config-tab
            id={`tab-${tab.id}`}
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
            }}
            onKeyDown={(event) => {
              onKeyDown(event, index);
            }}
            role="tab"
            tabIndex={activeTab === tab.id ? 0 : -1}
            type="button"
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
