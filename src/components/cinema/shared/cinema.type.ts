export type Genre = "Sci-Fi" | "Drama" | "Action";

export type PriceFilter = "all" | "under-12" | "12-plus";

export interface Movie {
  id: string;
  title: string;
  year: number;
  duration: number;
  description: string;
  genre: Genre;
  price: number;
  imdb: number;
  letterboxd: number;
  critic: number;
  poster: string;
}

export interface CinemaDate {
  value: string;
  day: string;
  date: number;
  month: string;
}

export interface Ticket {
  id: string;
  row: string;
  seat: number;
  price: number;
}
