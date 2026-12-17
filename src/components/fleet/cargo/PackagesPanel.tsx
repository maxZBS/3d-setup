"use client";

import { Package, SlidersHorizontal } from "lucide-react";
import { PACKAGES } from "../shared/package.constant";
import { useFleetStore } from "../shared/fleet.store";
import { getLoadedWeight } from "../shared/fleet.util";
import { PackageRow } from "./PackageRow";

export function PackagesPanel() {
  const selectedPackageId = useFleetStore((state) => state.selectedPackageId);
  const selectPackage = useFleetStore((state) => state.selectPackage);

  return (
    <aside className="fleet-card flex min-h-0 flex-col overflow-hidden" aria-label="Cargo packages">
      <div className="border-b border-fleet-line px-4 py-4">
        <div className="flex items-center gap-2">
          <Package aria-hidden="true" className="text-fleet-muted" size={17} />
          <h2 className="text-sm font-semibold text-fleet-text">Packages</h2>
          <button
            aria-label="Filter packages"
            className="ml-auto grid h-11 w-11 place-items-center rounded-full border border-fleet-line bg-white/5 text-fleet-muted transition-colors hover:text-fleet-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
            type="button"
          >
            <SlidersHorizontal aria-hidden="true" size={15} />
          </button>
        </div>
        <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-fleet-muted">
          <span>
            Total: <strong className="font-medium text-fleet-text">{PACKAGES.length}/{PACKAGES.length} items</strong>
          </span>
          <span>
            Total weight: <strong className="font-medium text-fleet-text">{getLoadedWeight().toLocaleString()} lbs</strong>
          </span>
        </div>
      </div>
      <div className="fleet-package-list min-h-0 flex-1 space-y-2 overflow-y-auto p-3">
        {PACKAGES.map((item) => (
          <PackageRow
            item={item}
            key={item.id}
            onSelect={selectPackage}
            selected={item.id === selectedPackageId}
          />
        ))}
      </div>
    </aside>
  );
}
