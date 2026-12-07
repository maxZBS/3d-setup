import { RoundedBox } from "@react-three/drei";
import type { Vector3Tuple } from "../shared/scene.type";
import { useSetupStore } from "../shared/setup.store";
import { RgbFan } from "./RgbFan";

interface Props {
  position: Vector3Tuple;
}

const FAN_POSITIONS: Vector3Tuple[] = [
  [0, 0.38, 0.64],
  [0, 0.93, 0.64],
  [0, 1.48, 0.64]
];

export function PcTower({ position }: Props) {
  const caseColor = useSetupStore((state) => {
    return state.pcCaseColor;
  });
  const accent = useSetupStore((state) => {
    return state.rgbAccentColor;
  });
  const brightness = useSetupStore((state) => {
    return state.rgbBrightness;
  });

  return (
    <group position={position}>
      <RoundedBox
        args={[1, 1.85, 0.08]}
        castShadow
        position={[0, 0.925, -0.71]}
        radius={0.03}
        receiveShadow
        smoothness={4}
      >
        <meshStandardMaterial color={caseColor} metalness={0.45} />
      </RoundedBox>
      <RoundedBox
        args={[0.08, 1.85, 1.5]}
        castShadow
        position={[0.46, 0.925, 0]}
        radius={0.03}
        receiveShadow
        smoothness={4}
      >
        <meshStandardMaterial color={caseColor} metalness={0.45} />
      </RoundedBox>
      {[0.04, 1.81].map((height) => {
        return (
          <RoundedBox
            args={[1, 0.08, 1.5]}
            castShadow
            key={height}
            position={[0, height, 0]}
            radius={0.03}
            receiveShadow
            smoothness={4}
          >
            <meshStandardMaterial color={caseColor} metalness={0.45} />
          </RoundedBox>
        );
      })}
      <RoundedBox
        args={[0.05, 1.25, 0.85]}
        castShadow
        position={[0.39, 1, -0.05]}
        radius={0.015}
        receiveShadow
        smoothness={3}
      >
        <meshStandardMaterial color="#343541" roughness={0.65} />
      </RoundedBox>
      <RoundedBox
        args={[0.7, 0.13, 0.55]}
        castShadow
        position={[0, 0.55, -0.1]}
        radius={0.035}
        receiveShadow
        smoothness={4}
      >
        <meshStandardMaterial color="#30313a" metalness={0.4} />
      </RoundedBox>
      {FAN_POSITIONS.map((fanPosition) => {
        return <RgbFan key={fanPosition[1]} position={fanPosition} />;
      })}
      <RoundedBox
        args={[0.025, 1.68, 1.32]}
        castShadow
        position={[-0.49, 0.93, 0]}
        radius={0.01}
        receiveShadow
        smoothness={4}
      >
        <meshPhysicalMaterial
          color="#dbe4f0"
          depthWrite={false}
          metalness={0.1}
          opacity={0.2}
          roughness={0.08}
          transparent
        />
      </RoundedBox>
      <RoundedBox
        args={[0.86, 1.68, 0.025]}
        castShadow
        position={[0, 0.93, 0.74]}
        radius={0.01}
        receiveShadow
        smoothness={4}
      >
        <meshPhysicalMaterial
          color="#dbe4f0"
          depthWrite={false}
          opacity={0.16}
          roughness={0.08}
          transparent
        />
      </RoundedBox>
      <RoundedBox
        args={[0.03, 1.4, 0.03]}
        castShadow
        position={[-0.4, 0.93, -0.55]}
        radius={0.01}
        receiveShadow
        smoothness={3}
      >
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={brightness * 1.65}
        />
      </RoundedBox>
      <pointLight
        color={accent}
        distance={2.5}
        intensity={brightness * 0.8}
        position={[-0.25, 1, 0.25]}
      />
    </group>
  );
}
