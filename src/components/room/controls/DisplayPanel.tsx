import { cn } from "../shared/cn.util";
import { useSetupStore } from "../shared/setup.store";
import type { MonitorType } from "../shared/setup.type";

const OPTIONS: Array<{
  description: string;
  id: MonitorType;
  label: string;
}> = [
  { id: "single", label: "Single", description: "One standard display" },
  { id: "ultrawide", label: "Ultrawide", description: "One wide display" },
  { id: "dual", label: "Dual", description: "Two angled displays" }
];

export function DisplayPanel() {
  const monitorType = useSetupStore((state) => {
    return state.monitorType;
  });
  const setValue = useSetupStore((state) => {
    return state.setValue;
  });

  return (
    <fieldset>
      <legend className="mb-3 text-xs font-medium uppercase tracking-widest text-white/50">
        Monitor layout
      </legend>
      {OPTIONS.map((option) => {
        return (
          <label className="block cursor-pointer" key={option.id}>
            <input
              checked={monitorType === option.id}
              className="peer sr-only"
              name="monitor-layout"
              onChange={() => {
                setValue("monitorType", option.id);
              }}
              type="radio"
              value={option.id}
            />
            <span
              className={cn(
                "block border-b border-white/10 py-4 transition-colors peer-focus-visible:ring-1 peer-focus-visible:ring-lavender",
                monitorType === option.id && "border-lavender",
              )}
            >
              <span
                className={cn(
                  "block text-sm font-medium text-white",
                  monitorType === option.id && "text-lavender",
                )}
              >
                {option.label}
              </span>
              <span className="mt-1 block text-xs text-white/35">
                {option.description}
              </span>
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}
