import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { MathUtils, type PointLight } from "three";
import { getRgbMultiplier, setRgbColor } from "./rgb.util";
import type { Vector3Tuple } from "./scene.type";
import { useSetupStore } from "./setup.store";

interface Props {
  distance?: number;
  intensity?: number;
  position: Vector3Tuple;
}

export function RgbPointLight({
  distance = 4,
  intensity = 1,
  position,
}: Props) {
  const light = useRef<PointLight>(null);
  const modeFactor = useRef(1);
  const accent = useSetupStore((state) => {
    return state.rgbAccentColor;
  });
  const effect = useSetupStore((state) => {
    return state.rgbEffect;
  });
  const glow = useSetupStore((state) => {
    return state.glowIntensity;
  });
  const mode = useSetupStore((state) => {
    return state.lightMode;
  });

  useFrame(({ clock }, delta) => {
    if (!light.current) {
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
    setRgbColor(light.current.color, accent, effect, time);
    light.current.intensity =
      intensity * glow * modeFactor.current * getRgbMultiplier(effect, time);
  });

  return (
    <pointLight
      color={accent}
      distance={distance}
      intensity={intensity * glow}
      position={position}
      ref={light}
    />
  );
}
