"use client";

import { cn } from "@/components/room/shared/cn.util";
import { useFleetStore } from "../shared/fleet.store";

const tabs = [
  { id: "overview", label: "Overview", count: null },
  { id: "cargo", label: "Cargo", count: null },
  { id: "trips", label: "Trips", count: 2 },
  { id: "maintenance", label: "Maintenance", count: 3 },
  { id: "alerts", label: "Alerts", count: 0 }
] as const;

export function FleetTabs() {
  const activeTab = useFleetStore((state) => state.activeTab);
  const setActiveTab = useFleetStore((state) => state.setActiveTab);

  return (
    <nav
      aria-label="Truck sections"
      className="mt-4 flex gap-1 border-b border-fleet-line"
    >
      {tabs.map((tab) => {
        const active = activeTab === tab.id;
        return (
          <button
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex h-11 items-center gap-2 px-5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/30",
              active ? "text-fleet-text" : "text-fleet-muted hover:text-fleet-text"
            )}
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            type="button"
          >
            {tab.label}
            {tab.count !== null && (
              <span className="rounded-full bg-white/5 px-1.5 py-0.5 text-xs text-fleet-muted">
                {tab.count}
              </span>
            )}
            {active && (
              <span className="absolute inset-x-4 bottom-0 h-0.5 bg-fleet-accent" />
            )}
          </button>
        );
      })}
    </nav>
  );
}
