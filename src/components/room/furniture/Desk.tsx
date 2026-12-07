import { RoundedBox } from "@react-three/drei";
import { RgbMaterial } from "../shared/RgbMaterial";
import { RgbPointLight } from "../shared/RgbPointLight";
import type { Vector3Tuple } from "../shared/scene.type";
import { useSetupStore } from "../shared/setup.store";
import type { DeskMaterial } from "../shared/setup.type";
import { useWoodTexture } from "../shared/useWoodTexture";

interface Props {
  position: Vector3Tuple;
}

interface LegDefinition {
  id: string;
  position: Vector3Tuple;
}

const LEGS: LegDefinition[] = [
  { id: "front-left", position: [-2.85, 0.97, 0.82] },
  { id: "front-right", position: [2.85, 0.97, 0.82] },
  { id: "back-left", position: [-2.85, 0.97, -0.82] },
  { id: "back-right", position: [2.85, 0.97, -0.82] }
];

const MATERIAL_STYLES: Record<
  DeskMaterial,
  { metalness: number; roughness: number }
> = {
  matte: { metalness: 0.12, roughness: 0.62 },
  glossy: { metalness: 0.45, roughness: 0.14 },
  wood: { metalness: 0, roughness: 0.72 }
};

export function Desk({ position }: Props) {
  const woodTexture = useWoodTexture();
  const color = useSetupStore((state) => {
    return state.deskColor;
  });
  const material = useSetupStore((state) => {
    return state.deskMaterial;
  });
  const style = MATERIAL_STYLES[material];
  const map = material === "wood" ? woodTexture : null;

  return (
    <group position={position}>
      <RoundedBox
        args={[6.4, 0.16, 2.2]}
        castShadow
        position={[0, 2.05, 0]}
        radius={0.075}
        receiveShadow
        smoothness={6}
      >
        <meshStandardMaterial
          color={color}
          map={map}
          metalness={style.metalness}
          roughness={style.roughness}
        />
      </RoundedBox>
      {LEGS.map((leg) => {
        return (
          <RoundedBox
            args={[0.14, 1.94, 0.14]}
            castShadow
            key={leg.id}
            position={leg.position}
            radius={0.055}
            receiveShadow
            smoothness={6}
          >
            <meshStandardMaterial
              color={color}
              metalness={style.metalness}
              roughness={style.roughness}
            />
          </RoundedBox>
        );
      })}
      <RoundedBox
        args={[5.8, 0.1, 0.1]}
        castShadow
        position={[0, 1.45, -0.82]}
        radius={0.045}
        receiveShadow
        smoothness={5}
      >
        <meshStandardMaterial
          color={color}
          metalness={style.metalness}
          roughness={style.roughness}
        />
      </RoundedBox>
      <RoundedBox
        args={[5.5, 0.025, 0.04]}
        castShadow
        position={[0, 1.95, 0.98]}
        radius={0.01}
        receiveShadow
        smoothness={4}
      >
        <RgbMaterial intensity={1.15} />
      </RoundedBox>
      <RgbPointLight distance={4} intensity={2} position={[0, 1.8, 0.9]} />
    </group>
  );
}
