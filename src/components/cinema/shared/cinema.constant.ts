import type { CinemaDate, Movie } from "./cinema.type";

export const MAX_SEATS = 8;
export const SEATS_PER_ROW = 16;
export const ROWS = ["A", "B", "C", "D", "E", "F", "G"];
export const PREMIUM_ROWS = ["E", "F", "G"];
export const PREMIUM_SURCHARGE = 2;
export const BOOKED_SEAT_CHANCE = 0.22;

export const SHOWTIMES = ["10:30", "13:15", "16:40", "19:20", "22:00"];

export const DATES: CinemaDate[] = [
  { value: "2026-12-07", day: "Mon", date: 7, month: "Dec" },
  { value: "2026-12-08", day: "Tue", date: 8, month: "Dec" },
  { value: "2026-12-09", day: "Wed", date: 9, month: "Dec" },
  { value: "2026-12-10", day: "Thu", date: 10, month: "Dec" },
  { value: "2026-12-11", day: "Fri", date: 11, month: "Dec" },
  { value: "2026-12-12", day: "Sat", date: 12, month: "Dec" },
  { value: "2026-12-13", day: "Sun", date: 13, month: "Dec" }
];

export const MOVIES: Movie[] = [
  {
    id: "dune-part-two",
    title: "Dune: Part Two",
    year: 2024,
    duration: 166,
    description:
      "Paul Atreides unites with the Fremen to seek revenge against the conspirators who destroyed his family.",
    genre: "Sci-Fi",
    price: 14,
    imdb: 8.5,
    letterboxd: 4.4,
    critic: 92,
    poster: "/cinema/dune-poster.svg"
  },
  {
    id: "oppenheimer",
    title: "Oppenheimer",
    year: 2023,
    duration: 180,
    description:
      "The story of J. Robert Oppenheimer and the creation of the atomic bomb during World War II.",
    genre: "Drama",
    price: 12,
    imdb: 8.3,
    letterboxd: 4.3,
    critic: 93,
    poster: "/cinema/oppenheimer-poster.svg"
  },
  {
    id: "past-lives",
    title: "Past Lives",
    year: 2023,
    duration: 106,
    description:
      "Two childhood friends reconnect in New York decades after one emigrated from South Korea.",
    genre: "Drama",
    price: 10,
    imdb: 7.8,
    letterboxd: 4.1,
    critic: 95,
    poster: "/cinema/past-lives-poster.svg"
  },
  {
    id: "the-batman",
    title: "The Batman",
    year: 2022,
    duration: 176,
    description:
      "Batman ventures into Gotham City's underworld when a sadistic killer leaves a trail of cryptic clues.",
    genre: "Action",
    price: 11,
    imdb: 7.8,
    letterboxd: 4,
    critic: 85,
    poster: "/cinema/the-batman-poster.svg"
  }
];
