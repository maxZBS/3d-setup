"use client";

import { Armchair, Info } from "lucide-react";
import {
  MAX_SEATS,
  ROWS,
  SEATS_PER_ROW
} from "../shared/cinema.constant";
import { useCinemaStore } from "../shared/cinema.store";
import { getBookedSeats, getMovie } from "../shared/cinema.util";
import { SeatButton } from "./SeatButton";

const seatNumbers = Array.from(
  { length: SEATS_PER_ROW },
  (_, index) => index + 1
);

export function SeatMap() {
  const selectedMovieId = useCinemaStore((state) => state.selectedMovieId);
  const selectedDate = useCinemaStore((state) => state.selectedDate);
  const selectedTime = useCinemaStore((state) => state.selectedTime);
  const selectedSeatIds = useCinemaStore((state) => state.selectedSeatIds);
  const toggleSeat = useCinemaStore((state) => state.toggleSeat);
  const movie = getMovie(selectedMovieId);
  const bookedSeats = getBookedSeats(
    selectedMovieId,
    selectedDate,
    selectedTime
  );
  const legend = [
    { id: "available", label: "Available", style: "border-cinema-line bg-cinema-elevated" },
    { id: "selected", label: "Selected", style: "border-cinema-accent bg-cinema-accent" },
    { id: "booked", label: "Booked", style: "border-cinema-seat-booked bg-cinema-seat-booked" }
  ];

  return (
    <section className="rounded-3xl border border-cinema-line bg-cinema-panel p-5 shadow-xl shadow-black/10 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Choose your seats</h2>
          <p className="mt-1 text-xs text-cinema-muted">
            {movie.title} <span className="mx-1 text-cinema-line">•</span> {selectedTime}
          </p>
        </div>
        <span className="flex items-center gap-2 rounded-full bg-cinema-elevated px-3 py-2 text-xs text-cinema-muted">
          <Armchair aria-hidden="true" size={15} />
          {selectedSeatIds.length} of {MAX_SEATS} selected
        </span>
      </div>

      <div className="mx-auto mt-8 max-w-2xl">
        <div className="cinema-screen" />
        <p className="mt-3 text-center text-xs font-medium uppercase tracking-widest text-cinema-muted">
          Screen
        </p>
      </div>

      <div className="mt-8 overflow-x-auto pb-4">
        <div className="mx-auto flex w-fit flex-col gap-2">
          {ROWS.map((row) => (
            <div className="flex items-center gap-2" key={row}>
              <span className="w-4 text-center text-xs font-semibold text-cinema-muted">
                {row}
              </span>
              <div
                className="grid gap-0.5"
                style={{
                  gridTemplateColumns: `repeat(${SEATS_PER_ROW}, minmax(0, 1fr))`
                }}
              >
                {seatNumbers.map((seatNumber) => {
                  const seatId = `${row}${seatNumber}`;
                  return (
                    <SeatButton
                      booked={bookedSeats.has(seatId)}
                      key={seatId}
                      onToggle={toggleSeat}
                      seatId={seatId}
                      seatNumber={seatNumber}
                      selected={selectedSeatIds.includes(seatId)}
                    />
                  );
                })}
              </div>
              <span className="w-4 text-center text-xs font-semibold text-cinema-muted">
                {row}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-cinema-line pt-5">
        {legend.map((item) => (
          <div className="flex items-center gap-2" key={item.id}>
            <span
              aria-hidden="true"
              className={`h-4 w-4 rounded-t-md rounded-b-sm border ${item.style}`}
            />
            <span className="text-xs text-cinema-muted">{item.label}</span>
          </div>
        ))}
      </div>
      <p className="mt-5 flex items-center justify-center gap-2 text-xs text-cinema-muted">
        <Info aria-hidden="true" size={14} />
        Rows E–G include a $2 premium seat surcharge.
      </p>
    </section>
  );
}
