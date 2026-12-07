import { useId } from "react";

interface Props {
  label: string;
  max: number;
  min: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
}

export function SliderControl({
  label,
  max,
  min,
  step,
  value,
  onChange,
}: Props) {
  const inputId = useId();

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <label
          className="text-xs font-medium uppercase tracking-widest text-white/50"
          htmlFor={inputId}
        >
          {label}
        </label>
        <output className="text-xs tabular-nums text-lavender" htmlFor={inputId}>
          {value.toFixed(1)}×
        </output>
      </div>
      <input
        className="studio-slider w-full cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-lavender"
        id={inputId}
        max={max}
        min={min}
        onChange={(event) => {
          onChange(Number(event.target.value));
        }}
        step={step}
        type="range"
        value={value}
      />
    </div>
  );
}
