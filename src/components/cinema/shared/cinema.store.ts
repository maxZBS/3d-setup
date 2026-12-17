import { create } from "zustand";
import {
  DATES,
  MAX_SEATS,
  MOVIES,
  SHOWTIMES
} from "./cinema.constant";
import type { Genre, PriceFilter } from "./cinema.type";
import { getBookedSeats, matchesPrice } from "./cinema.util";

interface CinemaStore {
  selectedDate: string;
  selectedTime: string;
  selectedMovieId: string;
  genreFilter: Genre | "all";
  priceFilter: PriceFilter;
  selectedSeatIds: string[];
  purchaseComplete: boolean;
  setDate: (date: string) => void;
  setTime: (time: string) => void;
  setMovie: (movieId: string) => void;
  setGenre: (genre: Genre | "all") => void;
  setPriceFilter: (filter: PriceFilter) => void;
  toggleSeat: (seatId: string) => void;
  removeTicket: (seatId: string) => void;
  buyTickets: () => void;
}

const clearedSelection = {
  selectedSeatIds: [],
  purchaseComplete: false
};

export const useCinemaStore = create<CinemaStore>()((set, get) => {
  return {
    selectedDate: DATES[0].value,
    selectedTime: SHOWTIMES[3],
    selectedMovieId: MOVIES[0].id,
    genreFilter: "all",
    priceFilter: "all",
    selectedSeatIds: [],
    purchaseComplete: false,
    setDate: (selectedDate) => {
      set({ selectedDate, ...clearedSelection });
    },
    setTime: (selectedTime) => {
      set({ selectedTime, ...clearedSelection });
    },
    setMovie: (selectedMovieId) => {
      set({ selectedMovieId, ...clearedSelection });
    },
    setGenre: (genreFilter) => {
      set((state) => {
        const movies = MOVIES.filter((movie) => {
          return (
            (genreFilter === "all" || movie.genre === genreFilter) &&
            matchesPrice(movie, state.priceFilter)
          );
        });
        const movieStillVisible = movies.some((movie) => {
          return movie.id === state.selectedMovieId;
        });
        return {
          genreFilter,
          selectedMovieId: movieStillVisible
            ? state.selectedMovieId
            : (movies[0]?.id ?? state.selectedMovieId),
          ...clearedSelection
        };
      });
    },
    setPriceFilter: (priceFilter) => {
      set((state) => {
        const movies = MOVIES.filter((movie) => {
          return (
            (state.genreFilter === "all" ||
              movie.genre === state.genreFilter) &&
            matchesPrice(movie, priceFilter)
          );
        });
        const movieStillVisible = movies.some((movie) => {
          return movie.id === state.selectedMovieId;
        });
        return {
          priceFilter,
          selectedMovieId: movieStillVisible
            ? state.selectedMovieId
            : (movies[0]?.id ?? state.selectedMovieId),
          ...clearedSelection
        };
      });
    },
    toggleSeat: (seatId) => {
      const state = get();
      const bookedSeats = getBookedSeats(
        state.selectedMovieId,
        state.selectedDate,
        state.selectedTime
      );
      if (bookedSeats.has(seatId)) {
        return;
      }
      if (state.selectedSeatIds.includes(seatId)) {
        set({
          selectedSeatIds: state.selectedSeatIds.filter((id) => id !== seatId),
          purchaseComplete: false
        });
        return;
      }
      if (state.selectedSeatIds.length >= MAX_SEATS) {
        return;
      }
      set({
        selectedSeatIds: [...state.selectedSeatIds, seatId],
        purchaseComplete: false
      });
    },
    removeTicket: (seatId) => {
      set((state) => {
        return {
          selectedSeatIds: state.selectedSeatIds.filter((id) => id !== seatId),
          purchaseComplete: false
        };
      });
    },
    buyTickets: () => {
      if (get().selectedSeatIds.length === 0) {
        return;
      }
      set({ selectedSeatIds: [], purchaseComplete: true });
    }
  };
});

