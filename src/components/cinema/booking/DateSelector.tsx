"use client";

import { CalendarDays } from "lucide-react";
import { DATES } from "../shared/cinema.constant";
import { useCinemaStore } from "../shared/cinema.store";
import { cn } from "@/components/room/shared/cn.util";

export function DateSelector() {
  const selectedDate = useCinemaStore((state) => state.selectedDate);
  const setDate = useCinemaStore((state) => state.setDate);

  return (
    <section aria-labelledby="date-heading" className="mt-8">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CalendarDays
            aria-hidden="true"
            className="text-cinema-accent"
            size={18}
          />
          <h2 className="text-sm font-semibold text-white" id="date-heading">
            Select a date
          </h2>
        </div>
        <span className="text-xs text-cinema-muted">December 2026</span>
      </div>
      <div className="grid grid-cols-7 gap-2 overflow-x-auto pb-2 sm:gap-3">
        {DATES.map((date) => {
          const selected = date.value === selectedDate;
          return (
            <button
              aria-pressed={selected}
              className={cn(
                "flex min-w-20 flex-col items-center rounded-2xl border px-3 py-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cinema-accent",
                selected
                  ? "border-cinema-accent bg-cinema-accent text-white shadow-lg shadow-cinema-accent/20"
                  : "border-cinema-line bg-cinema-panel text-cinema-muted hover:border-cinema-accent/60 hover:bg-cinema-elevated"
              )}
              key={date.value}
              onClick={() => setDate(date.value)}
              type="button"
            >
              <span
                className={cn(
                  "text-xs",
                  selected ? "text-white/75" : "text-cinema-muted"
                )}
              >
                {date.day}
              </span>
              <span className="mt-1 text-xl font-bold">{date.date}</span>
              <span
                className={cn(
                  "mt-0.5 text-xs",
                  selected ? "text-white/75" : "text-cinema-muted"
                )}
              >
                {date.month}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
