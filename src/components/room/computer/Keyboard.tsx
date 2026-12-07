import { RoundedBox } from "@react-three/drei";
import { RgbMaterial } from "../shared/RgbMaterial";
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
const COMPACT_ROWS: string[][] = [
  ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O"],
  ["A", "S", "D", "F", "G", "H", "J", "K"],
  ["Z", "X", "C", "V", "B", "N"]
];
const NUMPAD_ROWS: string[][] = [
  ["7", "8", "9"],
  ["4", "5", "6"],
  ["1", "2", "3"],
  ["0", ".", "Enter"]
];
const BOTTOM_KEYS: KeyDefinition[] = [
  { id: "control", position: -0.65, width: 0.22 },
  { id: "alternate", position: -0.4, width: 0.2 },
  { id: "space", position: 0, width: 0.65 },
  { id: "function", position: 0.45, width: 0.2 },
  { id: "arrows", position: 0.7, width: 0.22 }
];

export function Keyboard({ position }: Props) {
  const variant = useSetupStore((state) => {
    return state.keyboardVariant;
  });
  const keycapColor = useSetupStore((state) => {
    return state.keycapColor;
  });
  const width = variant === "full" ? 2.75 : variant === "tkl" ? 1.8 : 1.55;
  const rows = variant === "compact" ? COMPACT_ROWS : KEY_ROWS;
  const mainOffset = variant === "full" ? -0.35 : 0;

  return (
    <group position={position}>
      <RoundedBox args={[width + 0.05, 0.035, 0.96]} castShadow position={[0, 0.025, 0.05]} radius={0.015} receiveShadow smoothness={4}>
        <RgbMaterial intensity={0.7} />
      </RoundedBox>
      <RoundedBox args={[width, 0.08, 0.9]} castShadow position={[0, 0.065, 0.05]} radius={0.03} receiveShadow smoothness={5}>
        <meshStandardMaterial color="#202127" roughness={0.5} />
      </RoundedBox>
      <group position={[mainOffset, 0, 0]}>
        {rows.map((row, rowIndex) => {
          return row.map((key, keyIndex) => {
            const horizontal = keyIndex * 0.16 - (row.length - 1) * 0.08;
            return (
              <RoundedBox args={[0.135, 0.06, 0.125]} castShadow key={key} position={[horizontal, 0.135, rowIndex * 0.16 - 0.25]} radius={0.018} receiveShadow smoothness={4}>
                <meshStandardMaterial color={keycapColor} roughness={0.55} />
              </RoundedBox>
            );
          });
        })}
        {BOTTOM_KEYS.map((key) => {
          return (
            <RoundedBox args={[key.width, 0.06, 0.125]} castShadow key={key.id} position={[key.position, 0.135, 0.43]} radius={0.018} receiveShadow smoothness={4}>
              <meshStandardMaterial color={keycapColor} roughness={0.55} />
            </RoundedBox>
          );
        })}
      </group>
      {variant === "full" && (
        <group position={[width / 2 - 0.55, 0, 0]}>
          {NUMPAD_ROWS.map((row, rowIndex) => {
            return row.map((key, keyIndex) => {
              return (
                <RoundedBox args={[0.135, 0.06, 0.125]} castShadow key={`numpad-${key}`} position={[keyIndex * 0.16, 0.135, rowIndex * 0.16 - 0.25]} radius={0.018} receiveShadow smoothness={4}>
                  <meshStandardMaterial color={keycapColor} roughness={0.55} />
                </RoundedBox>
              );
            });
          })}
        </group>
      )}
    </group>
  );
}
