import { RoundedBox } from "@react-three/drei";
import type { Vector3Tuple } from "../shared/scene.type";

interface Props {
  position: Vector3Tuple;
}

export function Mug({ position }: Props) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.12, 0]} receiveShadow>
        <cylinderGeometry args={[0.11, 0.095, 0.24, 40]} />
        <meshPhysicalMaterial color="#d8d2e2" roughness={0.28} clearcoat={0.3} />
      </mesh>
      <mesh
        castShadow
        position={[0, 0.242, 0]}
        receiveShadow
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[0.102, 0.012, 12, 40]} />
        <meshStandardMaterial color="#eee9f4" roughness={0.25} />
      </mesh>
      <mesh castShadow position={[0, 0.239, 0]} receiveShadow>
        <cylinderGeometry args={[0.09, 0.09, 0.008, 32]} />
        <meshStandardMaterial color="#2d1b16" roughness={0.8} />
      </mesh>
      <mesh castShadow position={[0.125, 0.13, 0]} receiveShadow>
        <torusGeometry args={[0.065, 0.018, 12, 32]} />
        <meshPhysicalMaterial color="#d8d2e2" roughness={0.28} />
      </mesh>
      <RoundedBox
        args={[0.3, 0.015, 0.3]}
        castShadow
        position={[0, 0.008, 0]}
        radius={0.007}
        receiveShadow
        smoothness={3}
      >
        <meshStandardMaterial color="#3b3545" roughness={0.85} />
      </RoundedBox>
    </group>
  );
}
