"use client";

import { Check, CreditCard, Ticket, X } from "lucide-react";
import { MAX_SEATS } from "../shared/cinema.constant";
import { useCinemaStore } from "../shared/cinema.store";
import { getMovie, getTicket } from "../shared/cinema.util";

export function TicketSummary() {
  const selectedMovieId = useCinemaStore((state) => state.selectedMovieId);
  const selectedSeatIds = useCinemaStore((state) => state.selectedSeatIds);
  const purchaseComplete = useCinemaStore((state) => state.purchaseComplete);
  const removeTicket = useCinemaStore((state) => state.removeTicket);
  const buyTickets = useCinemaStore((state) => state.buyTickets);
  const movie = getMovie(selectedMovieId);
  const tickets = selectedSeatIds.map((seatId) => getTicket(movie, seatId));
  const total = tickets.reduce((sum, ticket) => sum + ticket.price, 0);

  return (
    <section className="rounded-3xl border border-cinema-line bg-cinema-panel p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Ticket aria-hidden="true" className="text-cinema-accent" size={18} />
          <h2 className="text-sm font-semibold text-white">Your tickets</h2>
        </div>
        <span className="rounded-full bg-cinema-elevated px-2.5 py-1 text-xs text-cinema-muted">
          {tickets.length} / {MAX_SEATS}
        </span>
      </div>

      {purchaseComplete && (
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-cinema-success/25 bg-cinema-success/10 p-3 text-cinema-success" role="status">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cinema-success/15">
            <Check aria-hidden="true" size={17} />
          </span>
          <div>
            <p className="text-sm font-semibold">Booking confirmed</p>
            <p className="text-xs text-cinema-success/75">Enjoy the movie!</p>
          </div>
        </div>
      )}

      <div className="mt-4 space-y-2">
        {tickets.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-cinema-line px-4 py-5 text-center text-xs text-cinema-muted">
            Select seats on the map to add tickets.
          </p>
        ) : (
          tickets.map((ticket) => (
            <div
              className="flex min-h-11 items-center rounded-xl bg-cinema-background/60 px-3 py-2 text-sm"
              key={ticket.id}
            >
              <span className="font-medium text-cinema-text">
                Row {ticket.row}
                <span className="mx-2 text-cinema-line">•</span>
                Seat {ticket.seat}
              </span>
              <span className="ml-auto font-semibold text-white">
                ${ticket.price.toFixed(2)}
              </span>
              <button
                aria-label={`Remove row ${ticket.row} seat ${ticket.seat}`}
                className="ml-2 grid h-11 w-11 place-items-center rounded-lg text-cinema-muted transition-colors hover:bg-cinema-danger/10 hover:text-cinema-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cinema-danger"
                onClick={() => removeTicket(ticket.id)}
                type="button"
              >
                <X aria-hidden="true" size={15} />
              </button>
            </div>
          ))
        )}
      </div>

      <div className="mt-5 border-t border-cinema-line pt-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs text-cinema-muted">Total price</p>
            <p className="mt-1 text-2xl font-bold text-white">
              ${total.toFixed(2)}
            </p>
          </div>
          <p className="text-xs text-cinema-muted">Max {MAX_SEATS} seats</p>
        </div>
        <button
          className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-cinema-accent px-5 text-sm font-bold text-white shadow-lg shadow-cinema-accent/20 transition-colors hover:bg-cinema-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cinema-accent focus-visible:ring-offset-2 focus-visible:ring-offset-cinema-panel disabled:cursor-not-allowed disabled:opacity-40"
          disabled={tickets.length === 0}
          onClick={buyTickets}
          type="button"
        >
          <CreditCard aria-hidden="true" size={18} />
          Buy tickets
        </button>
      </div>
    </section>
  );
}
