import { ChevronDown } from "lucide-react";
import { useId } from "react";
import type { ReactNode } from "react";
import { cn } from "../shared/cn.util";
import type { SelectableObject } from "../shared/setup.type";

interface Props {
  children: ReactNode;
  expanded: boolean;
  label: string;
  object: SelectableObject;
  onSelect: (object: SelectableObject) => void;
}

export function SetupSection({
  children,
  expanded,
  label,
  object,
  onSelect,
}: Props) {
  const contentId = useId();

  return (
    <section className="border-b border-white/5 last:border-b-0">
      <button
        aria-controls={contentId}
        aria-expanded={expanded}
        className={cn(
          "flex min-h-11 w-full items-center justify-between text-left text-sm text-white/55 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-lavender",
          expanded && "text-lavender",
        )}
        onClick={() => {
          onSelect(object);
        }}
        type="button"
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "transition-transform duration-200 motion-reduce:transition-none",
            expanded && "rotate-180",
          )}
          size={14}
        />
      </button>
      {expanded && (
        <div className="space-y-3 pb-4" id={contentId}>
          {children}
        </div>
      )}
    </section>
  );
}
