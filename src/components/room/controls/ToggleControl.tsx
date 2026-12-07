import { cn } from "../shared/cn.util";

interface Props {
  checked: boolean;
  label: string;
  onChange: (checked: boolean) => void;
}

export function ToggleControl({ checked, label, onChange }: Props) {
  return (
    <button
      aria-checked={checked}
      className="flex min-h-11 w-full items-center justify-between border-b border-white/10 px-0 text-left text-sm text-white/70 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-lavender"
      onClick={() => {
        onChange(!checked);
      }}
      role="switch"
      type="button"
    >
      {label}
      <span
        aria-hidden="true"
        className={cn(
          "relative h-4 w-8 rounded-full bg-white/15 transition-colors duration-200",
          checked && "bg-lavender/70",
        )}
      >
        <span
          className={cn(
            "absolute left-0.5 top-0.5 h-3 w-3 rounded-full bg-white transition-transform duration-200 motion-reduce:transition-none",
            checked && "translate-x-4",
          )}
        />
      </span>
    </button>
  );
}
