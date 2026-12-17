"use client";

import { Clock3, Play } from "lucide-react";
import Image from "next/image";
import { useCinemaStore } from "../shared/cinema.store";
import { getMovie } from "../shared/cinema.util";

export function MovieDetails() {
  const selectedMovieId = useCinemaStore((state) => state.selectedMovieId);
  const movie = getMovie(selectedMovieId);
  const ratings = [
    { id: "imdb", label: "IMDb", value: movie.imdb.toFixed(1) },
    {
      id: "letterboxd",
      label: "Letterboxd",
      value: movie.letterboxd.toFixed(1)
    },
    { id: "critic", label: "Critic score", value: `${movie.critic}%` }
  ];

  return (
    <section className="rounded-3xl border border-cinema-line bg-cinema-panel p-5 shadow-xl shadow-black/10">
      <div className="flex gap-5">
        <div className="relative aspect-2/3 w-28 shrink-0 overflow-hidden rounded-2xl bg-cinema-elevated sm:w-32 xl:w-28 2xl:w-32">
          <Image
            alt={`${movie.title} poster`}
            className="object-cover"
            fill
            sizes="128px"
            src={movie.poster}
          />
          <button
            aria-label={`Play ${movie.title} trailer`}
            className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-md transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            type="button"
          >
            <Play aria-hidden="true" className="ml-0.5" fill="currentColor" size={18} />
          </button>
        </div>
        <div className="min-w-0 flex-1">
          <span className="text-xs font-semibold uppercase tracking-widest text-cinema-accent">
            {movie.genre}
          </span>
          <h2 className="mt-2 text-xl font-bold leading-tight text-white">
            {movie.title}
          </h2>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-cinema-muted">
            <span>{movie.year}</span>
            <span className="flex items-center gap-1">
              <Clock3 aria-hidden="true" size={13} />
              {movie.duration} min
            </span>
          </div>
          <p className="mt-4 text-xs leading-5 text-cinema-muted">
            {movie.description}
          </p>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-3 divide-x divide-cinema-line rounded-2xl bg-cinema-background/60 py-3">
        {ratings.map((rating) => (
          <div className="px-2 text-center" key={rating.id}>
            <p className="text-base font-bold text-white">{rating.value}</p>
            <p className="mt-0.5 text-xs text-cinema-muted">{rating.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
