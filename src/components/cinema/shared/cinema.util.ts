import {
  BOOKED_SEAT_CHANCE,
  MOVIES,
  PREMIUM_ROWS,
  PREMIUM_SURCHARGE,
  ROWS,
  SEATS_PER_ROW
} from "./cinema.constant";
import type { Genre, Movie, PriceFilter, Ticket } from "./cinema.type";

function hashSeed(value: string): number {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function createRandom(seed: number): () => number {
  let value = seed;
  return () => {
    value += 0x6d2b79f5;
    let result = value;
    result = Math.imul(result ^ (result >>> 15), result | 1);
    result ^= result + Math.imul(result ^ (result >>> 7), result | 61);
    return ((result ^ (result >>> 14)) >>> 0) / 4294967296;
  };
}

export function getBookedSeats(
  movieId: string,
  date: string,
  time: string
): Set<string> {
  const random = createRandom(hashSeed(`${movieId}-${date}-${time}`));
  const bookedSeats = new Set<string>();

  ROWS.forEach((row) => {
    for (let seat = 1; seat <= SEATS_PER_ROW; seat += 1) {
      if (random() < BOOKED_SEAT_CHANCE) {
        bookedSeats.add(`${row}${seat}`);
      }
    }
  });

  return bookedSeats;
}

export function getMovie(movieId: string): Movie {
  return MOVIES.find((movie) => movie.id === movieId) ?? MOVIES[0];
}

export function getTicket(movie: Movie, seatId: string): Ticket {
  const row = seatId.charAt(0);
  const seat = Number(seatId.slice(1));
  const surcharge = PREMIUM_ROWS.includes(row) ? PREMIUM_SURCHARGE : 0;
  return { id: seatId, row, seat, price: movie.price + surcharge };
}

export function matchesPrice(movie: Movie, filter: PriceFilter): boolean {
  if (filter === "under-12") {
    return movie.price < 12;
  }
  if (filter === "12-plus") {
    return movie.price >= 12;
  }
  return true;
}

export function getGenreFilter(value: string): Genre | "all" {
  if (value === "Sci-Fi" || value === "Drama" || value === "Action") {
    return value;
  }
  return "all";
}

export function getPriceFilter(value: string): PriceFilter {
  if (value === "under-12" || value === "12-plus") {
    return value;
  }
  return "all";
}
