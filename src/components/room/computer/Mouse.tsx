import { RoundedBox } from "@react-three/drei";
import { RgbMaterial } from "../shared/RgbMaterial";
import type { Vector3Tuple } from "../shared/scene.type";
import { useSetupStore } from "../shared/setup.store";
import type { MouseVariant } from "../shared/setup.type";

interface Props {
  position: Vector3Tuple;
}

const BODY_STYLES: Record<
  MouseVariant,
  { width: number; height: number; depth: number; radius: number }
> = {
  classic: { width: 0.34, height: 0.13, depth: 0.5, radius: 0.055 },
  ergonomic: { width: 0.4, height: 0.17, depth: 0.55, radius: 0.075 },
  ultralight: { width: 0.32, height: 0.1, depth: 0.48, radius: 0.045 }
};
const HOLES: Vector3Tuple[] = [
  [-0.07, 0, -0.04],
  [0.07, 0, -0.04],
  [-0.07, 0, 0.05],
  [0.07, 0, 0.05],
  [0, 0, 0.12]
];

export function Mouse({ position }: Props) {
  const variant = useSetupStore((state) => {
    return state.mouseVariant;
  });
  const style = BODY_STYLES[variant];

  return (
    <group position={position} rotation={[0, -0.12, variant === "ergonomic" ? -0.08 : 0]}>
      <RoundedBox args={[style.width, style.height, style.depth]} castShadow position={[0, style.height / 2, 0]} radius={style.radius} receiveShadow smoothness={6}>
        <meshPhysicalMaterial clearcoat={0.2} color="#292a31" roughness={0.35} />
      </RoundedBox>
      {variant === "ergonomic" && (
        <RoundedBox args={[0.15, 0.08, 0.32]} castShadow position={[-0.2, 0.05, 0.04]} radius={0.035} receiveShadow smoothness={5}>
          <meshPhysicalMaterial color="#292a31" roughness={0.45} />
        </RoundedBox>
      )}
      {variant === "ultralight" &&
        HOLES.map((hole) => {
          return (
            <mesh castShadow key={hole.join("-")} position={[hole[0], style.height + 0.003, hole[2]]} receiveShadow>
              <cylinderGeometry args={[0.025, 0.025, 0.006, 16]} />
              <meshStandardMaterial color="#101116" roughness={0.8} />
            </mesh>
          );
        })}
      <RoundedBox args={[0.045, 0.035, 0.11]} castShadow position={[0, style.height + 0.015, -0.1]} radius={0.012} receiveShadow smoothness={4}>
        <RgbMaterial intensity={0.7} />
      </RoundedBox>
    </group>
  );
}
