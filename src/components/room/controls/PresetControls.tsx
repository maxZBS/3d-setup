import { Minus, Radio, Zap } from "lucide-react";
import { useSetupStore } from "../shared/setup.store";
import type { SetupPreset } from "../shared/setup.type";

const PRESETS = [
  { id: "minimal", label: "Minimal", icon: Minus },
  { id: "streamer", label: "Streamer", icon: Radio },
  { id: "cyberpunk", label: "Cyberpunk", icon: Zap }
] satisfies Array<{
  id: SetupPreset;
  label: string;
  icon: typeof Minus;
}>;

export function PresetControls() {
  const applyPreset = useSetupStore((state) => {
    return state.applyPreset;
  });

  return (
    <div className="grid grid-cols-3 gap-2" aria-label="Setup presets">
      {PRESETS.map((preset) => {
        const Icon = preset.icon;
        return (
          <button
            aria-label={`${preset.label} preset`}
            className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-lg border border-white/5 bg-white/5 px-1 text-sm text-white/50 transition-colors hover:border-lavender/30 hover:text-lavender focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-lavender"
            key={preset.id}
            onClick={() => {
              applyPreset(preset.id);
            }}
            title={`${preset.label} preset`}
            type="button"
          >
            <Icon aria-hidden="true" size={18} />
            {preset.label}
          </button>
        );
      })}
    </div>
  );
}
