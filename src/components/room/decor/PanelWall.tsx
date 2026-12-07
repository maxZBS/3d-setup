import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Color, type MeshStandardMaterial } from "three";
import { RgbMaterial } from "../shared/RgbMaterial";
import type { Vector3Tuple } from "../shared/scene.type";
import { useSetupStore } from "../shared/setup.store";
import { WallSlat } from "./WallSlat";

interface SlatDefinition {
  id: string;
  position: Vector3Tuple;
}

interface NeonBarDefinition {
  id: string;
  position: Vector3Tuple;
  rotation: Vector3Tuple;
}

const SLATS: SlatDefinition[] = Array.from({ length: 64 }, (_, index) => {
  return {
    id: `slat-${index}`,
    position: [-19.7 + index * 0.63, 5, -4.91]
  };
});

const NEON_BARS: NeonBarDefinition[] = [
  { id: "left", position: [-3.3, 3.7, -4.84], rotation: [0, 0, 0.65] },
  { id: "right", position: [3.4, 4.1, -4.84], rotation: [0, 0, -0.55] },
  { id: "small", position: [3.85, 3.25, -4.84], rotation: [0, 0, -0.55] }
];

export function PanelWall() {
  const material = useRef<MeshStandardMaterial>(null);
  const targetColor = useRef(new Color());
  const wallColor = useSetupStore((state) => {
    return state.wallColor;
  });

  useFrame((_, delta) => {
    if (!material.current) {
      return;
    }
    targetColor.current.set(wallColor);
    material.current.color.lerp(targetColor.current, 1 - Math.exp(-delta * 3));
  });

  return (
    <group>
      <RoundedBox
        args={[40, 10, 0.12]}
        castShadow
        position={[0, 5, -5]}
        radius={0.04}
        receiveShadow
        smoothness={3}
      >
        <meshStandardMaterial color={wallColor} ref={material} roughness={0.88} />
      </RoundedBox>
      {SLATS.map((slat) => {
        return <WallSlat key={slat.id} position={slat.position} />;
      })}
      {NEON_BARS.map((bar) => {
        return (
          <RoundedBox
            args={[bar.id === "small" ? 0.8 : 1.5, 0.025, 0.025]}
            castShadow
            key={bar.id}
            position={bar.position}
            radius={0.01}
            receiveShadow
            rotation={bar.rotation}
            smoothness={4}
          >
            <RgbMaterial intensity={1.2} />
          </RoundedBox>
        );
      })}
    </group>
  );
}
