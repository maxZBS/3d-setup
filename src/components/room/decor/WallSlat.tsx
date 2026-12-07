import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Color, type MeshStandardMaterial } from "three";
import type { Vector3Tuple } from "../shared/scene.type";
import { useSetupStore } from "../shared/setup.store";

interface Props {
  position: Vector3Tuple;
}

export function WallSlat({ position }: Props) {
  const material = useRef<MeshStandardMaterial>(null);
  const targetColor = useRef(new Color());
  const mode = useSetupStore((state) => {
    return state.lightMode;
  });

  useFrame((_, delta) => {
    if (!material.current) {
      return;
    }
    targetColor.current.set(mode === "day" ? "#9a8064" : "#4a3830");
    material.current.color.lerp(targetColor.current, 1 - Math.exp(-delta * 3));
  });

  return (
    <RoundedBox
      args={[0.045, 9.8, 0.06]}
      castShadow
      position={position}
      radius={0.018}
      receiveShadow
      smoothness={3}
    >
      <meshStandardMaterial color="#4a3830" ref={material} roughness={0.62} />
    </RoundedBox>
  );
}
