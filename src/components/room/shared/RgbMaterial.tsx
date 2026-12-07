import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { MathUtils, type MeshStandardMaterial } from "three";
import { getRgbMultiplier, setRgbColor } from "./rgb.util";
import { useSetupStore } from "./setup.store";

interface Props {
  intensity?: number;
  toneMapped?: boolean;
}

export function RgbMaterial({ intensity = 1, toneMapped = true }: Props) {
  const material = useRef<MeshStandardMaterial>(null);
  const modeFactor = useRef(1);
  const accent = useSetupStore((state) => {
    return state.rgbAccentColor;
  });
  const effect = useSetupStore((state) => {
    return state.rgbEffect;
  });
  const brightness = useSetupStore((state) => {
    return state.rgbBrightness;
  });
  const mode = useSetupStore((state) => {
    return state.lightMode;
  });

  useFrame(({ clock }, delta) => {
    if (!material.current) {
      return;
    }
    const time = clock.getElapsedTime();
    const targetFactor = mode === "day" ? 0.025 : mode === "neon" ? 1.2 : 1;
    modeFactor.current = MathUtils.damp(
      modeFactor.current,
      targetFactor,
      3,
      delta,
    );
    setRgbColor(material.current.color, accent, effect, time);
    material.current.emissive.copy(material.current.color);
    material.current.emissiveIntensity =
      intensity *
      brightness *
      modeFactor.current *
      getRgbMultiplier(effect, time);
  });

  return (
    <meshStandardMaterial
      color={accent}
      emissive={accent}
      emissiveIntensity={intensity * brightness}
      ref={material}
      roughness={0.38}
      toneMapped={toneMapped}
    />
  );
}
