import type { Metadata } from "next";
import { CinemaBooking } from "@/components/cinema/booking/CinemaBooking";

export const metadata: Metadata = {
  title: "Nova Cinema — Book your seats",
  description: "Choose a movie, date, showtime, and your perfect cinema seats."
};

export default function CinemaPage() {
  return <CinemaBooking />;
}
