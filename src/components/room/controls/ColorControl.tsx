import { Plus } from "lucide-react";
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
    ? COLOR_SWATCHES.slice(0, 4)
    : [value, ...COLOR_SWATCHES.slice(0, 3)];

  return (
    <fieldset className="space-y-2">
      <legend className="text-xs font-medium uppercase tracking-widest text-white/50">
        {label}
      </legend>
      <div className="grid grid-cols-5">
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
                  "h-6 w-6 rounded-full border border-white/15 transition-transform duration-200 hover:scale-110 motion-reduce:transition-none",
                  selected &&
                    "ring-1 ring-lavender ring-offset-4 ring-offset-canvas",
                )}
                style={{ backgroundColor: color }}
              />
            </button>
          );
        })}
        <label
          className="grid h-11 w-11 cursor-pointer place-items-center rounded-full text-white/40 transition-colors focus-within:ring-1 focus-within:ring-lavender hover:text-lavender"
          htmlFor={inputId}
          title="Custom color"
        >
          <Plus aria-hidden="true" size={15} />
          <input
            aria-label={`${label}: custom color`}
            className="sr-only"
            id={inputId}
            onChange={(event) => {
              onChange(event.target.value);
            }}
            type="color"
            value={value}
          />
        </label>
      </div>
    </fieldset>
  );
}
