import { RoundedBox } from "@react-three/drei";
import { useSetupStore } from "../shared/setup.store";
import type { Vector3Tuple } from "../shared/scene.type";
import { ChairBack } from "./ChairBack";
import { ChairBase } from "./ChairBase";

interface Props {
  position: Vector3Tuple;
}

const ARMREST_SIDES: number[] = [-1, 1];

export function Chair({ position }: Props) {
  const color = useSetupStore((state) => {
    return state.chairColor;
  });
  const variant = useSetupStore((state) => {
    return state.chairVariant;
  });

  return (
    <group position={position}>
      <ChairBase />
      {variant === "stool" ? (
        <mesh castShadow position={[0, 1.08, 0]} receiveShadow>
          <cylinderGeometry args={[0.6, 0.56, 0.2, 48]} />
          <meshPhysicalMaterial clearcoat={0.15} color={color} roughness={0.5} />
        </mesh>
      ) : (
        <RoundedBox args={[1.25, 0.22, 1.15]} castShadow position={[0, 1.05, 0]} radius={0.1} receiveShadow smoothness={6}>
          <meshPhysicalMaterial clearcoat={0.18} color={color} roughness={0.48} />
        </RoundedBox>
      )}
      <ChairBack color={color} variant={variant} />
      {variant !== "stool" &&
        ARMREST_SIDES.map((side) => {
          return (
            <group key={side}>
              <RoundedBox args={[0.08, 0.6, 0.08]} castShadow position={[side * 0.72, 1.37, 0]} radius={0.025} receiveShadow smoothness={5}>
                <meshStandardMaterial color="#202127" metalness={0.5} />
              </RoundedBox>
              <RoundedBox args={[0.18, 0.12, 0.8]} castShadow position={[side * 0.72, 1.7, -0.05]} radius={0.05} receiveShadow smoothness={5}>
                <meshPhysicalMaterial color={color} roughness={0.5} />
              </RoundedBox>
            </group>
          );
        })}
    </group>
  );
}
