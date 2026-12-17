"use client";

import type { Vector3Tuple } from "../shared/fleet.type";

interface Props {
  position: Vector3Tuple;
}

export function TruckWheel({ position }: Props) {
  const side = position[2] >= 0 ? 1 : -1;

  return (
    <group position={position}>
      <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.82, 0.82, 0.44, 32]} />
        <meshStandardMaterial color="#101012" roughness={0.96} />
      </mesh>
      <mesh position={[0, 0, side * 0.24]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.06, 24]} />
        <meshStandardMaterial color="#454549" metalness={0.65} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, side * 0.28]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.07, 20]} />
        <meshStandardMaterial color="#1c1c1f" metalness={0.5} />
      </mesh>
    </group>
  );
}
