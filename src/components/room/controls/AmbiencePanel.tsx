import { useSetupStore } from "../shared/setup.store";
import type { LightMode, RgbEffect } from "../shared/setup.type";
import { ChoiceControl } from "./ChoiceControl";
import { ColorControl } from "./ColorControl";
import { SliderControl } from "./SliderControl";

const LIGHT_MODES: Array<{ id: LightMode; label: string }> = [
  { id: "day", label: "Day" },
  { id: "night", label: "Night" },
  { id: "neon", label: "Neon" }
];

const RGB_EFFECTS: Array<{ id: RgbEffect; label: string }> = [
  { id: "static", label: "Static" },
  { id: "pulse", label: "Pulse" },
  { id: "rainbow", label: "Rainbow" }
];

export function AmbiencePanel() {
  const accent = useSetupStore((state) => {
    return state.rgbAccentColor;
  });
  const glow = useSetupStore((state) => {
    return state.glowIntensity;
  });
  const roomLight = useSetupStore((state) => {
    return state.roomLightIntensity;
  });
  const lightMode = useSetupStore((state) => {
    return state.lightMode;
  });
  const rgbEffect = useSetupStore((state) => {
    return state.rgbEffect;
  });
  const setValue = useSetupStore((state) => {
    return state.setValue;
  });
  const setLightMode = useSetupStore((state) => {
    return state.setLightMode;
  });

  return (
    <div className="space-y-4">
      <ChoiceControl
        label="Light mode"
        onChange={setLightMode}
        options={LIGHT_MODES}
        value={lightMode}
      />
      <ColorControl
        label="RGB accent color"
        onChange={(color) => {
          setValue("rgbAccentColor", color);
        }}
        value={accent}
      />
      <ChoiceControl
        label="RGB effect"
        onChange={(effect) => {
          setValue("rgbEffect", effect);
        }}
        options={RGB_EFFECTS}
        value={rgbEffect}
      />
      <SliderControl
        label="Glow"
        max={3}
        min={0}
        onChange={(value) => {
          setValue("rgbBrightness", value);
          setValue("glowIntensity", value);
        }}
        step={0.1}
        value={glow}
      />
      <SliderControl
        label="Room light"
        max={2}
        min={0.2}
        onChange={(value) => {
          setValue("roomLightIntensity", value);
        }}
        step={0.1}
        value={roomLight}
      />
    </div>
  );
}
