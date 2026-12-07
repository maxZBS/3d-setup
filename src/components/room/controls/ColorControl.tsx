import { useId } from "react";
import { cn } from "../shared/cn.util";
import { COLOR_SWATCHES } from "../shared/setup.constant";

interface Props {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export function ColorControl({ label, value, onChange }: Props) {
  const inputId = useId();
  const colors = COLOR_SWATCHES.includes(value)
    ? COLOR_SWATCHES
    : [value, ...COLOR_SWATCHES.slice(0, 7)];

  return (
    <fieldset className="space-y-3">
      <legend className="text-xs font-medium uppercase tracking-widest text-white/50">
        {label}
      </legend>
      <div className="grid grid-cols-4 gap-1">
        {colors.map((color) => {
          const selected = value.toLowerCase() === color.toLowerCase();
          return (
            <button
              aria-label={`${label}: ${color}`}
              aria-pressed={selected}
              className="grid h-11 w-11 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-lavender"
              key={color}
              onClick={() => {
                onChange(color);
              }}
              type="button"
            >
              <span
                className={cn(
                  "h-7 w-7 rounded-full border border-white/15 transition-transform duration-200 hover:scale-110 motion-reduce:transition-none",
                  selected &&
                    "ring-1 ring-lavender ring-offset-4 ring-offset-canvas",
                )}
                style={{ backgroundColor: color }}
              />
            </button>
          );
        })}
      </div>
      <label
        className="flex min-h-11 cursor-pointer items-center justify-between border-b border-white/10 text-xs uppercase tracking-wider text-white/45 transition-colors hover:text-white"
        htmlFor={inputId}
      >
        Custom color
        <input
          className="h-8 w-10 cursor-pointer rounded-full border-0 bg-transparent p-0"
          id={inputId}
          onChange={(event) => {
            onChange(event.target.value);
          }}
          type="color"
          value={value}
        />
      </label>
    </fieldset>
  );
}
