"use client";

import { Clock3 } from "lucide-react";
import { cn } from "@/components/room/shared/cn.util";
import { SHOWTIMES } from "../shared/cinema.constant";
import { useCinemaStore } from "../shared/cinema.store";

export function ShowtimePicker() {
  const selectedTime = useCinemaStore((state) => state.selectedTime);
  const setTime = useCinemaStore((state) => state.setTime);

  return (
    <section className="rounded-3xl border border-cinema-line bg-cinema-panel p-5">
      <div className="mb-4 flex items-center gap-2">
        <Clock3 aria-hidden="true" className="text-cinema-accent" size={18} />
        <h2 className="text-sm font-semibold text-white">Showtimes</h2>
      </div>
      <div className="flex flex-wrap gap-2">
        {SHOWTIMES.map((time) => {
          const selected = time === selectedTime;
          return (
            <button
              aria-pressed={selected}
              className={cn(
                "min-h-11 rounded-xl border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cinema-accent",
                selected
                  ? "border-cinema-accent bg-cinema-accent/15 text-cinema-accent"
                  : "border-cinema-line bg-cinema-background/50 text-cinema-muted hover:border-cinema-accent/60 hover:text-white"
              )}
              key={time}
              onClick={() => setTime(time)}
              type="button"
            >
              {time}
            </button>
          );
        })}
      </div>
    </section>
  );
}
