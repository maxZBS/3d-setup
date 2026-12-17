"use client";

import { CinemaHeader } from "./CinemaHeader";
import { DateSelector } from "./DateSelector";
import { MovieDetails } from "./MovieDetails";
import { SeatMap } from "./SeatMap";
import { ShowtimePicker } from "./ShowtimePicker";
import { TicketSummary } from "./TicketSummary";

export function CinemaBooking() {
  return (
    <main className="min-h-screen bg-cinema-background text-cinema-text">
      <div className="mx-auto max-w-screen-2xl px-4 py-5 sm:px-6 sm:py-7 lg:px-10">
        <h1 className="sr-only">Cinema ticket booking</h1>
        <CinemaHeader />
        <DateSelector />
        <div className="mt-6 grid items-start gap-6 xl:grid-cols-3">
          <div className="space-y-5">
            <MovieDetails />
            <ShowtimePicker />
            <TicketSummary />
          </div>
          <div className="xl:col-span-2">
            <SeatMap />
          </div>
        </div>
      </div>
    </main>
  );
}
