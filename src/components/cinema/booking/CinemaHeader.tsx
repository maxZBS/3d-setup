"use client";

import {
  Bell,
  ChevronDown,
  CircleUserRound,
  Clapperboard,
  Film,
  SlidersHorizontal,
  Tags
} from "lucide-react";
import Link from "next/link";
import { MOVIES } from "../shared/cinema.constant";
import { useCinemaStore } from "../shared/cinema.store";
import {
  getGenreFilter,
  getPriceFilter,
  matchesPrice
} from "../shared/cinema.util";

export function CinemaHeader() {
  const selectedMovieId = useCinemaStore((state) => state.selectedMovieId);
  const genreFilter = useCinemaStore((state) => state.genreFilter);
  const priceFilter = useCinemaStore((state) => state.priceFilter);
  const setMovie = useCinemaStore((state) => state.setMovie);
  const setGenre = useCinemaStore((state) => state.setGenre);
  const setPriceFilter = useCinemaStore((state) => state.setPriceFilter);
  const visibleMovies = MOVIES.filter((movie) => {
    return (
      (genreFilter === "all" || movie.genre === genreFilter) &&
      matchesPrice(movie, priceFilter)
    );
  });
  const hasSciFi = MOVIES.some((movie) => {
    return movie.genre === "Sci-Fi" && matchesPrice(movie, priceFilter);
  });
  const hasDrama = MOVIES.some((movie) => {
    return movie.genre === "Drama" && matchesPrice(movie, priceFilter);
  });
  const hasAction = MOVIES.some((movie) => {
    return movie.genre === "Action" && matchesPrice(movie, priceFilter);
  });
  const hasUnder12 = MOVIES.some((movie) => {
    return (
      (genreFilter === "all" || movie.genre === genreFilter) &&
      matchesPrice(movie, "under-12")
    );
  });
  const has12Plus = MOVIES.some((movie) => {
    return (
      (genreFilter === "all" || movie.genre === genreFilter) &&
      matchesPrice(movie, "12-plus")
    );
  });

  return (
    <header className="flex flex-wrap items-center gap-4 border-b border-cinema-line/70 pb-6">
      <Link
        className="mr-auto flex min-h-11 items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cinema-accent"
        href="/"
      >
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-cinema-accent text-white shadow-lg shadow-cinema-accent/20">
          <Clapperboard aria-hidden="true" size={21} />
        </span>
        <span>
          <span className="block text-sm font-bold tracking-widest text-white">
            NOVA
          </span>
          <span className="block text-xs tracking-widest text-cinema-muted">
            CINEMA
          </span>
        </span>
      </Link>

      <div className="flex flex-wrap items-center gap-2">
        <label className="relative flex h-11 items-center rounded-xl border border-cinema-line bg-cinema-panel text-sm text-cinema-text focus-within:ring-2 focus-within:ring-cinema-accent">
          <Film
            aria-hidden="true"
            className="pointer-events-none absolute left-3 text-cinema-muted"
            size={16}
          />
          <span className="sr-only">Filter by genre</span>
          <select
            className="h-full appearance-none bg-transparent pl-9 pr-9 outline-none"
            onChange={(event) => setGenre(getGenreFilter(event.target.value))}
            value={genreFilter}
          >
            <option value="all">All genres</option>
            <option disabled={!hasSciFi} value="Sci-Fi">
              Sci-Fi
            </option>
            <option disabled={!hasDrama} value="Drama">
              Drama
            </option>
            <option disabled={!hasAction} value="Action">
              Action
            </option>
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3 text-cinema-muted"
            size={15}
          />
        </label>

        <label className="relative flex h-11 items-center rounded-xl border border-cinema-line bg-cinema-panel text-sm text-cinema-text focus-within:ring-2 focus-within:ring-cinema-accent">
          <Tags
            aria-hidden="true"
            className="pointer-events-none absolute left-3 text-cinema-muted"
            size={16}
          />
          <span className="sr-only">Filter by price</span>
          <select
            className="h-full appearance-none bg-transparent pl-9 pr-9 outline-none"
            onChange={(event) => {
              setPriceFilter(getPriceFilter(event.target.value));
            }}
            value={priceFilter}
          >
            <option value="all">All prices</option>
            <option disabled={!hasUnder12} value="under-12">
              Under $12
            </option>
            <option disabled={!has12Plus} value="12-plus">
              $12 & up
            </option>
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3 text-cinema-muted"
            size={15}
          />
        </label>

        <label className="relative flex h-11 items-center rounded-xl border border-cinema-line bg-cinema-panel text-sm text-cinema-text focus-within:ring-2 focus-within:ring-cinema-accent">
          <SlidersHorizontal
            aria-hidden="true"
            className="pointer-events-none absolute left-3 text-cinema-muted"
            size={16}
          />
          <span className="sr-only">Choose a movie</span>
          <select
            className="h-full max-w-48 appearance-none bg-transparent pl-9 pr-9 outline-none"
            onChange={(event) => setMovie(event.target.value)}
            value={selectedMovieId}
          >
            {visibleMovies.map((movie) => (
              <option key={movie.id} value={movie.id}>
                {movie.title}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3 text-cinema-muted"
            size={15}
          />
        </label>
      </div>

      <div className="flex items-center gap-1">
        <button
          aria-label="Notifications"
          className="relative grid h-11 w-11 place-items-center rounded-xl text-cinema-muted transition-colors hover:bg-cinema-panel hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cinema-accent"
          type="button"
        >
          <Bell aria-hidden="true" size={19} />
          <span className="absolute right-3 top-3 h-1.5 w-1.5 rounded-full bg-cinema-accent" />
        </button>
        <button
          aria-label="Your profile"
          className="grid h-11 w-11 place-items-center rounded-xl text-cinema-muted transition-colors hover:bg-cinema-panel hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cinema-accent"
          type="button"
        >
          <CircleUserRound aria-hidden="true" size={21} />
        </button>
      </div>
    </header>
  );
}
