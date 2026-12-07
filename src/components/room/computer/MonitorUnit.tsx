import { RoundedBox } from "@react-three/drei";
import type { CanvasTexture } from "three";
import { RgbMaterial } from "../shared/RgbMaterial";
import { RgbPointLight } from "../shared/RgbPointLight";
import type { Vector3Tuple } from "../shared/scene.type";

interface Props {
  position: Vector3Tuple;
  rotation: Vector3Tuple;
  wallpaper: CanvasTexture | null;
  width: number;
}

export function MonitorUnit({
  position,
  rotation,
  wallpaper,
  width,
}: Props) {
  return (
    <group position={position} rotation={rotation}>
      <RoundedBox
        args={[0.85, 0.08, 0.55]}
        castShadow
        position={[0, 0.04, 0]}
        radius={0.035}
        receiveShadow
        smoothness={5}
      >
        <meshStandardMaterial color="#202127" metalness={0.5} />
      </RoundedBox>
      <RoundedBox
        args={[0.12, 0.65, 0.12]}
        castShadow
        position={[0, 0.4, 0]}
        radius={0.04}
        receiveShadow
        smoothness={5}
      >
        <meshStandardMaterial color="#202127" metalness={0.5} />
      </RoundedBox>
      <RoundedBox
        args={[width, 1.6, 0.16]}
        castShadow
        position={[0, 1.05, 0]}
        radius={0.07}
        receiveShadow
        smoothness={6}
      >
        <meshStandardMaterial color="#15161b" roughness={0.28} />
      </RoundedBox>
      <mesh castShadow position={[0, 1.05, 0.085]} receiveShadow>
        <planeGeometry args={[width - 0.16, 1.43]} />
        <meshBasicMaterial map={wallpaper} toneMapped={false} />
      </mesh>
      <RoundedBox
        args={[width * 0.35, 0.025, 0.03]}
        castShadow
        position={[0, 0.275, 0.095]}
        radius={0.01}
        receiveShadow
        smoothness={4}
      >
        <RgbMaterial intensity={0.85} />
      </RoundedBox>
      <RgbPointLight
        distance={3.5}
        intensity={2.4}
        position={[0, 1.05, -0.45]}
      />
    </group>
  );
}
