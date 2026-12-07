import { cn } from "../shared/cn.util";

interface Props<Value extends string> {
  label: string;
  options: Array<{ id: Value; label: string }>;
  value: Value;
  onChange: (value: Value) => void;
}

export function ChoiceControl<Value extends string>({
  label,
  options,
  value,
  onChange,
}: Props<Value>) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-xs font-medium uppercase tracking-widest text-white/50">
        {label}
      </legend>
      <div className="grid grid-cols-3 border-b border-white/10">
        {options.map((option) => {
          return (
            <button
              aria-pressed={value === option.id}
              className={cn(
                "-mb-px min-h-11 border-b border-transparent px-1 text-xs text-white/45 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-lavender",
                value === option.id && "border-lavender text-lavender",
              )}
              key={option.id}
              onClick={() => {
                onChange(option.id);
              }}
              type="button"
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
