import { useId } from "react";
import type { ReactNode } from "react";
import { cn } from "../shared/cn.util";

interface Props {
  active?: boolean;
  children: ReactNode;
  label: string;
  onClick: () => void;
}

export function IconButton({ active, children, label, onClick }: Props) {
  const tooltipId = useId();

  return (
    <span className="group relative inline-flex">
      <button
        aria-describedby={tooltipId}
        aria-label={label}
        aria-pressed={active}
        className={cn(
          "grid h-11 w-11 place-items-center rounded-full border border-transparent text-white/45 transition-colors duration-200 hover:border-white/15 hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-lavender",
          active && "border-lavender/30 text-lavender",
        )}
        onClick={onClick}
        type="button"
      >
        {children}
      </button>
      <span
        className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-canvas/95 px-2 py-1 text-xs text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
        id={tooltipId}
        role="tooltip"
      >
        {label}
      </span>
    </span>
  );
}
