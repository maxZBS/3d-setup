"use client";

import {
  ChevronRight,
  MoreHorizontal,
  Play,
  Power,
  Square,
  Wrench
} from "lucide-react";
import { cn } from "@/components/room/shared/cn.util";
import { TRUCK_ID } from "../shared/fleet.constant";
import { useFleetStore } from "../shared/fleet.store";

export function FleetHeader() {
  const offline = useFleetStore((state) => state.offline);
  const routeActive = useFleetStore((state) => state.routeActive);
  const setActiveTab = useFleetStore((state) => state.setActiveTab);
  const toggleOffline = useFleetStore((state) => state.toggleOffline);
  const toggleRoute = useFleetStore((state) => state.toggleRoute);
  const status = offline ? "Offline" : routeActive ? "En route" : "Idle";

  return (
    <header>
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-xs text-fleet-muted"
      >
        <span>Dashboard</span>
        <ChevronRight aria-hidden="true" size={12} />
        <span>Fleet Vehicles</span>
        <ChevronRight aria-hidden="true" size={12} />
        <span className="text-fleet-text">{TRUCK_ID}</span>
      </nav>
      <div className="mt-3 flex items-center gap-4">
        <div className="mr-auto">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-medium tracking-tight text-fleet-text">
              {TRUCK_ID}
            </h1>
            <span
              className={cn(
                "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs",
                offline
                  ? "bg-white/5 text-fleet-muted"
                  : "bg-fleet-low/10 text-fleet-low"
              )}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              {status}
            </span>
          </div>
          <p className="mt-1.5 text-xs text-fleet-muted">Kenworth T680</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="flex h-11 items-center gap-2 rounded-full border border-white/10 bg-fleet-panel px-4 text-xs font-medium text-fleet-text transition-colors hover:bg-fleet-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
            onClick={() => setActiveTab("maintenance")}
            type="button"
          >
            <Wrench aria-hidden="true" size={15} />
            Maintenance
          </button>
          <button
            className="flex h-11 items-center gap-2 rounded-full border border-white/10 bg-fleet-panel px-4 text-xs font-medium text-fleet-text transition-colors hover:bg-fleet-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
            onClick={toggleOffline}
            type="button"
          >
            <Power aria-hidden="true" size={15} />
            {offline ? "Bring Online" : "Take Offline"}
          </button>
          <button
            className="flex h-11 items-center gap-2 rounded-full bg-fleet-accent px-5 text-xs font-semibold text-fleet-background transition-colors hover:bg-fleet-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fleet-accent focus-visible:ring-offset-2 focus-visible:ring-offset-fleet-background"
            onClick={toggleRoute}
            type="button"
          >
            {routeActive ? (
              <Square aria-hidden="true" size={14} />
            ) : (
              <Play aria-hidden="true" size={14} />
            )}
            {routeActive ? "Deactivate Route" : "Activate Route"}
          </button>
          <button
            aria-label="More truck actions"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-fleet-panel text-fleet-muted transition-colors hover:text-fleet-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
            type="button"
          >
            <MoreHorizontal aria-hidden="true" size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
