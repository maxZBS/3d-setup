import { RoundedBox } from "@react-three/drei";
import type { Vector3Tuple } from "../shared/scene.type";

interface Props {
  position: Vector3Tuple;
}

const EAR_CUP_SIDES: number[] = [-1, 1];

export function HeadphoneStand({ position }: Props) {
  return (
    <group position={position}>
      <RoundedBox
        args={[0.55, 0.07, 0.45]}
        castShadow
        position={[0, 0.035, 0]}
        radius={0.03}
        receiveShadow
        smoothness={4}
      >
        <meshStandardMaterial color="#25262d" metalness={0.45} />
      </RoundedBox>
      <RoundedBox
        args={[0.06, 0.8, 0.06]}
        castShadow
        position={[0, 0.45, 0]}
        radius={0.02}
        receiveShadow
        smoothness={4}
      >
        <meshStandardMaterial color="#25262d" metalness={0.55} />
      </RoundedBox>
      <RoundedBox
        args={[0.45, 0.08, 0.12]}
        castShadow
        position={[0, 0.86, 0]}
        radius={0.03}
        receiveShadow
        smoothness={4}
      >
        <meshStandardMaterial color="#25262d" metalness={0.45} />
      </RoundedBox>
      <mesh castShadow position={[0, 0.66, 0.03]} receiveShadow>
        <torusGeometry args={[0.28, 0.035, 12, 40, Math.PI]} />
        <meshStandardMaterial color="#303139" roughness={0.55} />
      </mesh>
      {EAR_CUP_SIDES.map((side) => {
        return (
          <RoundedBox
            args={[0.13, 0.3, 0.22]}
            castShadow
            key={side}
            position={[side * 0.28, 0.53, 0.03]}
            radius={0.05}
            receiveShadow
            smoothness={5}
          >
            <meshStandardMaterial color="#24252c" roughness={0.75} />
          </RoundedBox>
        );
      })}
    </group>
  );
}
