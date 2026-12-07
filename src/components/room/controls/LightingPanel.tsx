import { useSetupStore } from "../shared/setup.store";
import { ColorControl } from "./ColorControl";
import { SliderControl } from "./SliderControl";

export function LightingPanel() {
  const accent = useSetupStore((state) => {
    return state.rgbAccentColor;
  });
  const brightness = useSetupStore((state) => {
    return state.rgbBrightness;
  });
  const roomLight = useSetupStore((state) => {
    return state.roomLightIntensity;
  });
  const setValue = useSetupStore((state) => {
    return state.setValue;
  });

  return (
    <div className="space-y-7">
      <ColorControl
        label="RGB accent color"
        onChange={(color) => {
          setValue("rgbAccentColor", color);
        }}
        value={accent}
      />
      <SliderControl
        label="RGB brightness"
        max={3}
        min={0}
        onChange={(value) => {
          setValue("rgbBrightness", value);
        }}
        step={0.1}
        value={brightness}
      />
      <SliderControl
        label="Room light intensity"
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
