import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import {
  Color,
  Fog,
  MathUtils,
  Vector3,
  type AmbientLight,
  type DirectionalLight,
  type HemisphereLight,
} from "three";
import { useSetupStore } from "../shared/setup.store";

export function SceneLighting() {
  const ambient = useRef<AmbientLight>(null);
  const hemisphere = useRef<HemisphereLight>(null);
  const sunlight = useRef<DirectionalLight>(null);
  const targetColor = useRef(new Color());
  const targetPosition = useRef(new Vector3());
  const scene = useThree((state) => {
    return state.scene;
  });
  const mode = useSetupStore((state) => {
    return state.lightMode;
  });
  const roomLight = useSetupStore((state) => {
    return state.roomLightIntensity;
  });

  useFrame((_, delta) => {
    if (!ambient.current || !hemisphere.current || !sunlight.current) {
      return;
    }
    const daytime = mode === "day";
    const neon = mode === "neon";
    const blend = 1 - Math.exp(-delta * 3);
    ambient.current.intensity = MathUtils.damp(
      ambient.current.intensity,
      (daytime ? 0.9 : 0.45) * roomLight,
      3,
      delta,
    );
    hemisphere.current.intensity = MathUtils.damp(
      hemisphere.current.intensity,
      (daytime ? 1.1 : neon ? 0.55 : 0.7) * roomLight,
      3,
      delta,
    );
    sunlight.current.intensity = MathUtils.damp(
      sunlight.current.intensity,
      (daytime ? 4.2 : neon ? 1.8 : 2.2) * roomLight,
      3,
      delta,
    );
    if (daytime) {
      targetPosition.current.set(-6, 5, 3);
    } else {
      targetPosition.current.set(4, 8, 5);
    }
    sunlight.current.position.lerp(targetPosition.current, blend);
    targetColor.current.set(daytime ? "#ffd7a3" : "#f0ebff");
    sunlight.current.color.lerp(targetColor.current, blend);
    targetColor.current.set(daytime ? "#8d857a" : "#191b28");
    if (scene.background instanceof Color) {
      scene.background.lerp(targetColor.current, blend);
    }
    if (scene.fog instanceof Fog) {
      scene.fog.color.lerp(targetColor.current, blend);
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} ref={ambient} />
      <hemisphereLight args={["#e8e1ff", "#191b28", 0.7]} ref={hemisphere} />
      <directionalLight
        castShadow
        color="#f0ebff"
        intensity={2.2}
        position={[4, 8, 5]}
        ref={sunlight}
        shadow-bias={-0.0002}
        shadow-camera-bottom={-8}
        shadow-camera-far={30}
        shadow-camera-left={-8}
        shadow-camera-near={0.5}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-mapSize={[2048, 2048]}
        shadow-normalBias={0.03}
      />
    </>
  );
}
