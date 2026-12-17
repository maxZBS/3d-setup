import { Ticket, Truck } from "lucide-react";
import Link from "next/link";
import { CaptureButton } from "./CaptureButton";

export function StudioHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-4 sm:p-6">
      <div className="pointer-events-auto flex items-center gap-3">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-lavender" />
        <span className="text-xs font-semibold uppercase tracking-widest text-white">
          Playroom
        </span>
      </div>
      <div className="pointer-events-auto flex items-center gap-1">
        <Link
          className="flex h-11 items-center gap-2 rounded-full px-3 text-xs font-semibold text-white/60 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-lavender"
          href="/fleet"
        >
          <Truck aria-hidden="true" size={17} />
          <span className="hidden sm:inline">Fleet</span>
        </Link>
        <Link
          className="flex h-11 items-center gap-2 rounded-full px-3 text-xs font-semibold text-white/60 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-lavender"
          href="/cinema"
        >
          <Ticket aria-hidden="true" size={17} />
          <span className="hidden sm:inline">Cinema</span>
        </Link>
        <CaptureButton />
      </div>
    </header>
  );
}
