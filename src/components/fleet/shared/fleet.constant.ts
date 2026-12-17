import type { Priority } from "./fleet.type";

export const TRUCK_ID = "TX-9913-HX";
export const MAX_WEIGHT = 44000;
export const MAX_VOLUME = 2400;

export const PRIORITY_STYLES: Record<
  Priority,
  { color: string; badgeClassName: string; labelClassName: string }
> = {
  Critical: {
    color: "#d89090",
    badgeClassName:
      "border-fleet-critical/10 bg-fleet-critical/10 text-fleet-critical",
    labelClassName: "border-fleet-critical/10 text-fleet-critical"
  },
  High: {
    color: "#d3ad72",
    badgeClassName: "border-fleet-high/10 bg-fleet-high/10 text-fleet-high",
    labelClassName: "border-fleet-high/10 text-fleet-high"
  },
  Normal: {
    color: "#a9b47c",
    badgeClassName:
      "border-fleet-normal/10 bg-fleet-normal/10 text-fleet-normal",
    labelClassName: "border-fleet-normal/10 text-fleet-normal"
  },
  Low: {
    color: "#82a0bd",
    badgeClassName: "border-fleet-low/10 bg-fleet-low/10 text-fleet-low",
    labelClassName: "border-fleet-low/10 text-fleet-low"
  }
};
