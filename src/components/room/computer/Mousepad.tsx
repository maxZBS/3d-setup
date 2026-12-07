import { RoundedBox } from "@react-three/drei";
import type { Vector3Tuple } from "../shared/scene.type";
import { useSetupStore } from "../shared/setup.store";

interface Props {
  position: Vector3Tuple;
}

export function Mousepad({ position }: Props) {
  const accent = useSetupStore((state) => {
    return state.rgbAccentColor;
  });
  const brightness = useSetupStore((state) => {
    return state.rgbBrightness;
  });

  return (
    <group position={position}>
      <RoundedBox
        args={[1.18, 0.025, 0.88]}
        castShadow
        position={[0, 0.015, 0]}
        radius={0.01}
        receiveShadow
        smoothness={4}
      >
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={brightness * 1.35}
          toneMapped={false}
        />
      </RoundedBox>
      <RoundedBox
        args={[1.12, 0.04, 0.82]}
        castShadow
        position={[0, 0.03, 0]}
        radius={0.015}
        receiveShadow
        smoothness={4}
      >
        <meshStandardMaterial color="#24232b" roughness={0.95} />
      </RoundedBox>
    </group>
  );
}
