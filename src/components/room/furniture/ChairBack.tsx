import { RoundedBox } from "@react-three/drei";
import type { ChairVariant } from "../shared/setup.type";

interface Props {
  color: string;
  variant: ChairVariant;
}

export function ChairBack({ color, variant }: Props) {
  if (variant === "stool") {
    return null;
  }
  if (variant === "office") {
    return (
      <group>
        <RoundedBox args={[1.05, 1.3, 0.06]} castShadow position={[0, 1.95, 0.46]} radius={0.025} receiveShadow smoothness={4}>
          <meshStandardMaterial color={color} transparent opacity={0.65} wireframe />
        </RoundedBox>
        {[-1, 1].map((side) => {
          return (
            <RoundedBox args={[0.08, 1.5, 0.14]} castShadow key={side} position={[side * 0.61, 1.95, 0.48]} radius={0.035} receiveShadow smoothness={5}>
              <meshStandardMaterial color={color} roughness={0.5} />
            </RoundedBox>
          );
        })}
        {[1.24, 2.66].map((height) => {
          return (
            <RoundedBox args={[1.25, 0.08, 0.14]} castShadow key={height} position={[0, height, 0.48]} radius={0.035} receiveShadow smoothness={5}>
              <meshStandardMaterial color={color} roughness={0.5} />
            </RoundedBox>
          );
        })}
      </group>
    );
  }
  return (
    <group>
      <RoundedBox args={[1.25, 1.55, 0.22]} castShadow position={[0, 1.95, 0.48]} radius={0.1} receiveShadow rotation={[-0.1, 0, 0]} smoothness={6}>
        <meshPhysicalMaterial clearcoat={0.18} color={color} roughness={0.52} />
      </RoundedBox>
      <RoundedBox args={[0.95, 0.28, 0.16]} castShadow position={[0, 1.62, 0.32]} radius={0.07} receiveShadow smoothness={5}>
        <meshPhysicalMaterial color={color} roughness={0.48} />
      </RoundedBox>
      <RoundedBox args={[0.75, 0.35, 0.2]} castShadow position={[0, 2.9, 0.58]} radius={0.09} receiveShadow smoothness={6}>
        <meshPhysicalMaterial color={color} roughness={0.48} />
      </RoundedBox>
    </group>
  );
}
