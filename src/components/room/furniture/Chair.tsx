import { RoundedBox } from "@react-three/drei";
import type { Vector3Tuple } from "../shared/scene.type";
import { useSetupStore } from "../shared/setup.store";

interface Props {
  position: Vector3Tuple;
}

const BASE_ANGLES: number[] = [0, 1.256, 2.513, 3.769, 5.026];
const ARMREST_SIDES: number[] = [-1, 1];

export function Chair({ position }: Props) {
  const color = useSetupStore((state) => {
    return state.chairColor;
  });

  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.65, 0]} receiveShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.75, 20]} />
        <meshStandardMaterial color="#292a30" metalness={0.7} />
      </mesh>
      {BASE_ANGLES.map((angle) => {
        return (
          <group key={angle} rotation={[0, angle, 0]}>
            <RoundedBox
              args={[0.12, 0.1, 0.75]}
              castShadow
              position={[0, 0.28, 0.34]}
              radius={0.035}
              receiveShadow
              smoothness={4}
            >
              <meshStandardMaterial color="#292a30" metalness={0.65} />
            </RoundedBox>
            <mesh
              castShadow
              position={[0, 0.13, 0.73]}
              receiveShadow
              rotation={[0, 0, Math.PI / 2]}
            >
              <cylinderGeometry args={[0.11, 0.11, 0.09, 20]} />
              <meshStandardMaterial color="#17181d" roughness={0.75} />
            </mesh>
          </group>
        );
      })}
      <RoundedBox
        args={[1.25, 0.22, 1.15]}
        castShadow
        position={[0, 1.05, 0]}
        radius={0.1}
        receiveShadow
        smoothness={5}
      >
        <meshStandardMaterial color={color} roughness={0.9} />
      </RoundedBox>
      <RoundedBox
        args={[1.25, 1.55, 0.22]}
        castShadow
        position={[0, 1.95, 0.48]}
        radius={0.1}
        receiveShadow
        rotation={[-0.1, 0, 0]}
        smoothness={5}
      >
        <meshStandardMaterial color={color} roughness={0.95} />
      </RoundedBox>
      <RoundedBox
        args={[0.95, 0.28, 0.16]}
        castShadow
        position={[0, 1.62, 0.32]}
        radius={0.07}
        receiveShadow
        smoothness={4}
      >
        <meshStandardMaterial color={color} roughness={0.9} />
      </RoundedBox>
      <RoundedBox
        args={[0.75, 0.35, 0.2]}
        castShadow
        position={[0, 2.9, 0.58]}
        radius={0.09}
        receiveShadow
        smoothness={5}
      >
        <meshStandardMaterial color={color} roughness={0.9} />
      </RoundedBox>
      {ARMREST_SIDES.map((side) => {
        return (
          <group key={side}>
            <RoundedBox
              args={[0.08, 0.6, 0.08]}
              castShadow
              position={[side * 0.72, 1.37, 0]}
              radius={0.025}
              receiveShadow
              smoothness={4}
            >
              <meshStandardMaterial color="#202127" metalness={0.5} />
            </RoundedBox>
            <RoundedBox
              args={[0.18, 0.12, 0.8]}
              castShadow
              position={[side * 0.72, 1.7, -0.05]}
              radius={0.05}
              receiveShadow
              smoothness={4}
            >
              <meshStandardMaterial color={color} roughness={0.8} />
            </RoundedBox>
          </group>
        );
      })}
    </group>
  );
}
