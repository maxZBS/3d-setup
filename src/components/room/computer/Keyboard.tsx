import { RoundedBox } from "@react-three/drei";
import type { Vector3Tuple } from "../shared/scene.type";
import { useSetupStore } from "../shared/setup.store";

interface Props {
  position: Vector3Tuple;
}

interface KeyDefinition {
  id: string;
  position: number;
  width: number;
}

const KEY_ROWS: string[][] = [
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["Z", "X", "C", "V", "B", "N", "M"]
];

const BOTTOM_KEYS: KeyDefinition[] = [
  { id: "control", position: -0.65, width: 0.22 },
  { id: "alternate", position: -0.4, width: 0.2 },
  { id: "space", position: 0, width: 0.65 },
  { id: "function", position: 0.45, width: 0.2 },
  { id: "arrows", position: 0.7, width: 0.22 }
];

export function Keyboard({ position }: Props) {
  const accent = useSetupStore((state) => {
    return state.rgbAccentColor;
  });
  const brightness = useSetupStore((state) => {
    return state.rgbBrightness;
  });

  return (
    <group position={position}>
      <RoundedBox
        args={[1.85, 0.035, 0.96]}
        castShadow
        position={[0, 0.025, 0.05]}
        radius={0.015}
        receiveShadow
        smoothness={4}
      >
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={brightness}
        />
      </RoundedBox>
      <RoundedBox
        args={[1.8, 0.08, 0.9]}
        castShadow
        position={[0, 0.065, 0.05]}
        radius={0.03}
        receiveShadow
        smoothness={4}
      >
        <meshStandardMaterial color="#202127" roughness={0.5} />
      </RoundedBox>
      {KEY_ROWS.map((row, rowIndex) => {
        return row.map((key, keyIndex) => {
          const horizontal = keyIndex * 0.16 - (row.length - 1) * 0.08;
          return (
            <RoundedBox
              args={[0.135, 0.06, 0.125]}
              castShadow
              key={key}
              position={[horizontal, 0.135, rowIndex * 0.16 - 0.25]}
              radius={0.015}
              receiveShadow
              smoothness={3}
            >
              <meshStandardMaterial color="#3b3b45" roughness={0.6} />
            </RoundedBox>
          );
        });
      })}
      {BOTTOM_KEYS.map((key) => {
        return (
          <RoundedBox
            args={[key.width, 0.06, 0.125]}
            castShadow
            key={key.id}
            position={[key.position, 0.135, 0.43]}
            radius={0.015}
            receiveShadow
            smoothness={3}
          >
            <meshStandardMaterial color="#3b3b45" roughness={0.6} />
          </RoundedBox>
        );
      })}
    </group>
  );
}
