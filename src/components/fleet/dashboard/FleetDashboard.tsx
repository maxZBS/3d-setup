"use client";

import { CargoWorkspace } from "../cargo/CargoWorkspace";
import { PackagesPanel } from "../cargo/PackagesPanel";
import { useFleetStore } from "../shared/fleet.store";
import { FleetHeader } from "./FleetHeader";
import { FleetTabs } from "./FleetTabs";

export function FleetDashboard() {
  const activeTab = useFleetStore((state) => state.activeTab);

  return (
    <main className="flex h-screen flex-col overflow-hidden bg-fleet-background text-fleet-text">
      <div className="flex min-h-0 flex-1 flex-col px-5 pb-5 pt-4 lg:px-7">
        <FleetHeader />
        <FleetTabs />
        <div className="grid min-h-0 flex-1 grid-cols-3 gap-4 pt-4">
          {activeTab === "cargo" ? (
            <>
              <CargoWorkspace />
              <PackagesPanel />
            </>
          ) : (
            <div className="fleet-card col-span-3 flex items-center justify-center">
              <p className="text-sm text-fleet-muted">
                Cargo is the available view in this demo.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
