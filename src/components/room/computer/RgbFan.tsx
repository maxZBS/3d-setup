import { RoundedBox } from "@react-three/drei";
import type { Vector3Tuple } from "../shared/scene.type";
import { useSetupStore } from "../shared/setup.store";

interface Props {
  position: Vector3Tuple;
}

const BLADE_ANGLES: number[] = [0, 1.256, 2.513, 3.769, 5.026];

export function RgbFan({ position }: Props) {
  const accent = useSetupStore((state) => {
    return state.rgbAccentColor;
  });
  const brightness = useSetupStore((state) => {
    return state.rgbBrightness;
  });

  return (
    <group position={position}>
      <mesh castShadow receiveShadow rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.235, 0.235, 0.035, 32]} />
        <meshStandardMaterial color="#15161b" roughness={0.5} />
      </mesh>
      {BLADE_ANGLES.map((angle) => {
        return (
          <RoundedBox
            args={[0.07, 0.24, 0.025]}
            castShadow
            key={angle}
            position={[Math.sin(angle) * 0.11, Math.cos(angle) * 0.11, 0.03]}
            radius={0.01}
            receiveShadow
            rotation={[0, 0, -angle]}
            smoothness={3}
          >
            <meshStandardMaterial color="#4a4652" roughness={0.45} />
          </RoundedBox>
        );
      })}
      <mesh castShadow position={[0, 0, 0.035]} receiveShadow>
        <torusGeometry args={[0.25, 0.035, 12, 48]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={brightness * 2}
          toneMapped={false}
        />
      </mesh>
      <mesh
        castShadow
        position={[0, 0, 0.055]}
        receiveShadow
        rotation={[Math.PI / 2, 0, 0]}
      >
        <cylinderGeometry args={[0.07, 0.07, 0.05, 24]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={brightness}
        />
      </mesh>
    </group>
  );
}
