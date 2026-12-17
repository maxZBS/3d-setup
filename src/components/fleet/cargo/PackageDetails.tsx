"use client";

import {
  ArrowLeftRight,
  Box,
  Diamond,
  Route,
  Scale,
  TriangleAlert
} from "lucide-react";
import { cn } from "@/components/room/shared/cn.util";
import type { CargoPackage } from "../shared/fleet.type";

interface Props {
  item: CargoPackage;
}

export function PackageDetails({ item }: Props) {
  const highRisk = item.riskScore >= 70;
  const mediumRisk = item.riskScore >= 40 && !highRisk;
  const riskLabel = highRisk ? "High" : mediumRisk ? "Medium" : "Low";

  return (
    <div className="mt-3 border-t border-white/10 pt-4">
      <dl className="grid grid-cols-2 gap-x-4 gap-y-4 text-xs">
        <div>
          <dt className="text-fleet-muted">Client</dt>
          <dd className="mt-1.5 font-medium text-fleet-text">{item.client}</dd>
        </div>
        <div>
          <dt className="text-fleet-muted">Loading order</dt>
          <dd className="mt-1.5 font-medium text-fleet-text">#{item.loadingOrder}</dd>
        </div>
        <div>
          <dt className="text-fleet-muted">Destination</dt>
          <dd className="mt-1.5 font-medium text-fleet-text">{item.destination}</dd>
        </div>
        <div>
          <dt className="text-fleet-muted">Risk score</dt>
          <dd
            className={cn(
              "mt-1.5 flex items-center gap-2 font-medium",
              highRisk && "text-fleet-critical",
              mediumRisk && "text-fleet-high",
              !highRisk && !mediumRisk && "text-fleet-normal"
            )}
          >
            {item.riskScore}%
            <span className="rounded bg-white/5 px-1.5 py-0.5">{riskLabel}</span>
          </dd>
          <div
            aria-label={`Risk score: ${item.riskScore} out of 100`}
            aria-valuemax={100}
            aria-valuemin={0}
            aria-valuenow={item.riskScore}
            className="mt-2 h-1 overflow-hidden rounded-full bg-white/5"
            role="progressbar"
          >
            <div
              className={cn(
                "h-full rounded-full",
                highRisk && "bg-fleet-critical",
                mediumRisk && "bg-fleet-high",
                !highRisk && !mediumRisk && "bg-fleet-normal"
              )}
              style={{ width: `${item.riskScore}%` }}
            />
          </div>
        </div>
      </dl>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 text-xs text-fleet-text">
          <Scale aria-hidden="true" className="text-fleet-muted" size={14} />
          {item.weight.toLocaleString()} lbs
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 text-xs text-fleet-text">
          <Box aria-hidden="true" className="text-fleet-muted" size={14} />
          {item.volume} ft³
        </div>
      </div>

      {item.fragile && (
        <div className="mt-3 rounded-xl border border-fleet-high/10 bg-fleet-high/10 p-3">
          <p className="flex items-center gap-2 text-xs font-medium text-fleet-high">
            <Diamond aria-hidden="true" size={14} />
            Fragile
          </p>
          <p className="mt-1.5 text-xs leading-5 text-fleet-muted">
            Handle with care. Shock-absorbing packaging required.
          </p>
        </div>
      )}

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          className="flex h-11 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-fleet-text transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
          type="button"
        >
          <Route aria-hidden="true" size={14} />
          View Route
        </button>
        <button
          className="flex h-11 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-fleet-text transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
          type="button"
        >
          <ArrowLeftRight aria-hidden="true" size={14} />
          Reassign
        </button>
      </div>
      {!item.fragile && (
        <p className="mt-3 flex items-center gap-2 text-xs text-fleet-muted">
          <TriangleAlert aria-hidden="true" size={13} />
          No special handling requirements.
        </p>
      )}
    </div>
  );
}
