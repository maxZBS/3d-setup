"use client";

import { cn } from "@/components/room/shared/cn.util";

interface Props {
  seatId: string;
  seatNumber: number;
  booked: boolean;
  selected: boolean;
  onToggle: (seatId: string) => void;
}

export function SeatButton({
  seatId,
  seatNumber,
  booked,
  selected,
  onToggle
}: Props) {
  const status = booked ? "booked" : selected ? "selected" : "available";

  return (
    <button
      aria-label={`Seat ${seatId}, ${status}`}
      aria-pressed={selected}
      className={cn(
        "h-11 w-11 rounded-t-xl rounded-b-md border text-xs font-medium transition-colors focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cinema-accent",
        booked &&
          "cursor-not-allowed border-cinema-seat-booked bg-cinema-seat-booked text-cinema-muted/35",
        !booked &&
          !selected &&
          "border-cinema-line bg-cinema-elevated/70 text-cinema-muted hover:border-cinema-accent hover:bg-cinema-accent/10 hover:text-cinema-accent",
        selected &&
          "border-cinema-accent bg-cinema-accent text-white shadow-md shadow-cinema-accent/25"
      )}
      disabled={booked}
      onClick={() => onToggle(seatId)}
      type="button"
    >
      {seatNumber}
    </button>
  );
}
