"use client";

import { Box, Layers3, Minus, Plus, RotateCcw, Weight } from "lucide-react";
import dynamic from "next/dynamic";
import { MAX_VOLUME, MAX_WEIGHT } from "../shared/fleet.constant";
import {
  getCapacityPercent,
  getLoadedVolume,
  getLoadedWeight
} from "../shared/fleet.util";
import { useTruckView } from "../shared/useTruckView";
import { TruckSceneSkeleton } from "../scene/TruckSceneSkeleton";

const LazyTruckScene = dynamic(
  () => {
    return import("../scene/TruckScene").then((module) => {
      return module.TruckScene;
    });
  },
  {
    ssr: false,
    loading: () => {
      return <TruckSceneSkeleton />;
    }
  }
);

export function CargoWorkspace() {
  const view = useTruckView();
  const weight = getLoadedWeight();
  const volume = getLoadedVolume();
  const capacities = [
    {
      id: "weight",
      label: "Weight capacity",
      value: `${weight.toLocaleString()} / ${MAX_WEIGHT.toLocaleString()} lbs`,
      percent: getCapacityPercent(weight, MAX_WEIGHT),
      icon: Weight
    },
    {
      id: "volume",
      label: "Volume capacity",
      value: `${volume.toLocaleString()} / ${MAX_VOLUME.toLocaleString()} ft³`,
      percent: getCapacityPercent(volume, MAX_VOLUME),
      icon: Box
    }
  ];

  return (
    <section className="fleet-card col-span-2 flex min-h-0 flex-col overflow-hidden">
      <div className="flex items-center gap-5 border-b border-fleet-line px-5 py-4">
        <div className="min-w-40">
          <div className="flex items-center gap-2">
            <Layers3 aria-hidden="true" className="text-fleet-muted" size={17} />
            <h2 className="text-sm font-semibold text-fleet-text">Cargo Layout</h2>
          </div>
          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-fleet-critical/10 px-2 py-1 text-xs text-fleet-critical">
            <span className="h-1 w-1 rounded-full bg-current" />
            Fully loaded
          </span>
        </div>
        {capacities.map((capacity) => {
          const Icon = capacity.icon;
          return (
            <div className="min-w-0 flex-1 border-l border-fleet-line pl-5" key={capacity.id}>
              <div className="flex items-center gap-2 text-xs">
                <Icon aria-hidden="true" className="text-fleet-muted" size={14} />
                <span className="font-medium text-fleet-text">{capacity.value}</span>
                <span className="ml-auto text-fleet-muted">{capacity.percent}%</span>
              </div>
              <div
                aria-label={`${capacity.label}: ${capacity.percent}%`}
                aria-valuemax={100}
                aria-valuemin={0}
                aria-valuenow={capacity.percent}
                className="mt-2.5 h-1 overflow-hidden rounded-full bg-white/5"
                role="progressbar"
              >
                <div
                  className="h-full rounded-full bg-fleet-normal"
                  style={{ width: `${capacity.percent}%` }}
                />
              </div>
              <p className="mt-1.5 text-xs text-fleet-muted">{capacity.label}</p>
            </div>
          );
        })}
        <button
          aria-label="Reset truck view"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 text-fleet-muted transition-colors hover:text-fleet-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
          onClick={view.resetView}
          type="button"
        >
          <RotateCcw aria-hidden="true" size={16} />
        </button>
      </div>
      <div className="relative min-h-0 flex-1">
        <LazyTruckScene resetVersion={view.resetVersion} zoom={view.zoom} />
        <div className="absolute right-4 top-1/2 z-10 flex -translate-y-1/2 flex-col gap-2">
          <button
            aria-label="Zoom in"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-fleet-panel/90 text-fleet-muted transition-colors hover:text-fleet-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 disabled:opacity-30"
            disabled={!view.canZoomIn}
            onClick={view.zoomIn}
            type="button"
          >
            <Plus aria-hidden="true" size={17} />
          </button>
          <button
            aria-label="Zoom out"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-fleet-panel/90 text-fleet-muted transition-colors hover:text-fleet-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 disabled:opacity-30"
            disabled={!view.canZoomOut}
            onClick={view.zoomOut}
            type="button"
          >
            <Minus aria-hidden="true" size={17} />
          </button>
        </div>
        <p className="pointer-events-none absolute bottom-4 left-5 text-xs text-fleet-muted">
          Drag to inspect · 12 packages
        </p>
      </div>
    </section>
  );
}
