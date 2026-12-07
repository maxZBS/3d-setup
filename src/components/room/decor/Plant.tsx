import type { Vector3Tuple } from "../shared/scene.type";

interface Props {
  position: Vector3Tuple;
}

interface LeafDefinition {
  id: string;
  position: Vector3Tuple;
  rotation: Vector3Tuple;
  scale: Vector3Tuple;
}

const LEAVES: LeafDefinition[] = [
  {
    id: "left-low",
    position: [-0.48, 1.35, 0],
    rotation: [0.1, 0.2, 0.85],
    scale: [0.9, 2.2, 0.45]
  },
  {
    id: "right-low",
    position: [0.5, 1.5, 0.05],
    rotation: [0.15, -0.3, -0.8],
    scale: [0.95, 2.25, 0.45]
  },
  {
    id: "front-low",
    position: [0, 1.55, 0.35],
    rotation: [0.65, 0, 0.1],
    scale: [0.85, 2.1, 0.45]
  },
  {
    id: "left-mid",
    position: [-0.4, 2.05, 0.08],
    rotation: [-0.2, 0.3, 0.6],
    scale: [0.85, 2, 0.4]
  },
  {
    id: "right-mid",
    position: [0.42, 2.2, -0.05],
    rotation: [0.2, -0.3, -0.55],
    scale: [0.85, 2.1, 0.4]
  },
  {
    id: "back-high",
    position: [-0.1, 2.45, -0.28],
    rotation: [-0.6, 0.2, 0.2],
    scale: [0.8, 2, 0.4]
  },
  {
    id: "left-high",
    position: [-0.25, 2.7, 0.05],
    rotation: [0.1, 0.2, 0.4],
    scale: [0.75, 2, 0.4]
  },
  {
    id: "center",
    position: [0, 2.95, 0],
    rotation: [0.15, 0, 0.1],
    scale: [0.75, 2.1, 0.4]
  }
];

export function Plant({ position }: Props) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.4, 0]} receiveShadow>
        <cylinderGeometry args={[0.45, 0.34, 0.8, 32]} />
        <meshStandardMaterial color="#8c6552" roughness={0.85} />
      </mesh>
      <mesh castShadow position={[0, 0.81, 0]} receiveShadow>
        <cylinderGeometry args={[0.4, 0.4, 0.04, 32]} />
        <meshStandardMaterial color="#30261f" roughness={1} />
      </mesh>
      <mesh castShadow position={[0, 1.75, 0]} receiveShadow>
        <cylinderGeometry args={[0.035, 0.05, 1.95, 12]} />
        <meshStandardMaterial color="#42623c" roughness={0.9} />
      </mesh>
      {LEAVES.map((leaf) => {
        return (
          <mesh
            castShadow
            key={leaf.id}
            position={leaf.position}
            receiveShadow
            rotation={leaf.rotation}
            scale={leaf.scale}
          >
            <sphereGeometry args={[0.35, 24, 18]} />
            <meshStandardMaterial color="#527a48" roughness={0.85} />
          </mesh>
        );
      })}
    </group>
  );
}
