import { RoundedBox } from "@react-three/drei";
import type { Vector3Tuple } from "../shared/scene.type";
import { useSetupStore } from "../shared/setup.store";

interface Props {
  position: Vector3Tuple;
}

export function Mouse({ position }: Props) {
  const accent = useSetupStore((state) => {
    return state.rgbAccentColor;
  });
  const brightness = useSetupStore((state) => {
    return state.rgbBrightness;
  });

  return (
    <group position={position} rotation={[0, -0.12, 0]}>
      <RoundedBox
        args={[0.34, 0.13, 0.5]}
        castShadow
        position={[0, 0.065, 0]}
        radius={0.055}
        receiveShadow
        smoothness={5}
      >
        <meshStandardMaterial color="#292a31" roughness={0.4} />
      </RoundedBox>
      <RoundedBox
        args={[0.045, 0.035, 0.11]}
        castShadow
        position={[0, 0.14, -0.1]}
        radius={0.012}
        receiveShadow
        smoothness={4}
      >
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={brightness * 1.35}
        />
      </RoundedBox>
    </group>
  );
}
