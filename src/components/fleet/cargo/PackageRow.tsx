"use client";

import { Box, ChevronDown, Diamond, Package, Scale } from "lucide-react";
import { useEffect, useRef } from "react";
import { cn } from "@/components/room/shared/cn.util";
import { PRIORITY_STYLES } from "../shared/fleet.constant";
import type { CargoPackage } from "../shared/fleet.type";
import { PackageDetails } from "./PackageDetails";

interface Props {
  item: CargoPackage;
  selected: boolean;
  onSelect: (packageId: string) => void;
}

export function PackageRow({ item, selected, onSelect }: Props) {
  const rowRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!selected) {
      return;
    }
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    rowRef.current?.scrollIntoView({
      block: "nearest",
      behavior: reducedMotion ? "auto" : "smooth"
    });
  }, [selected]);

  return (
    <article
      className={cn(
        "rounded-2xl border transition-colors",
        selected
          ? "border-white/20 bg-white/5"
          : "border-fleet-line bg-fleet-background/40 hover:border-white/10"
      )}
      ref={rowRef}
    >
      <button
        aria-expanded={selected}
        className="w-full rounded-2xl p-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
        onClick={() => onSelect(item.id)}
        type="button"
      >
        <div className="flex items-start gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-fleet-line bg-white/5 text-fleet-muted">
            <Package aria-hidden="true" size={23} strokeWidth={1.25} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-fleet-text">
                {item.id}
              </span>
              <span
                className={cn(
                  "ml-auto rounded-full border px-2 py-0.5 text-xs",
                  PRIORITY_STYLES[item.priority].badgeClassName
                )}
              >
                {item.priority}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "shrink-0 text-fleet-muted transition-transform",
                  selected && "rotate-180"
                )}
                size={13}
              />
            </span>
            <span className="mt-1.5 block truncate text-xs text-fleet-muted">
              {item.contents}
            </span>
            <span className="mt-2.5 flex flex-wrap gap-1.5">
              <span className="flex items-center gap-1 rounded-full bg-white/5 px-2 py-1 text-xs text-fleet-muted">
                <Scale aria-hidden="true" size={11} />
                {item.weight.toLocaleString()} lbs
              </span>
              <span className="flex items-center gap-1 rounded-full bg-white/5 px-2 py-1 text-xs text-fleet-muted">
                <Box aria-hidden="true" size={11} />
                {item.volume} ft³
              </span>
              {item.fragile && (
                <span className="flex items-center gap-1 rounded-full bg-fleet-high/10 px-2 py-1 text-xs text-fleet-high">
                  <Diamond aria-hidden="true" size={10} />
                  Fragile
                </span>
              )}
            </span>
          </span>
        </div>
      </button>
      {selected && (
        <div className="px-3 pb-3">
          <PackageDetails item={item} />
        </div>
      )}
    </article>
  );
}
