import { RoundedBox } from "@react-three/drei";

const BASE_ANGLES: number[] = [0, 1.256, 2.513, 3.769, 5.026];

export function ChairBase() {
  return (
    <group>
      <mesh castShadow position={[0, 0.65, 0]} receiveShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.75, 24]} />
        <meshStandardMaterial color="#292a30" metalness={0.7} />
      </mesh>
      {BASE_ANGLES.map((angle) => {
        return (
          <group key={angle} rotation={[0, angle, 0]}>
            <RoundedBox args={[0.12, 0.1, 0.75]} castShadow position={[0, 0.28, 0.34]} radius={0.035} receiveShadow smoothness={5}>
              <meshStandardMaterial color="#292a30" metalness={0.65} />
            </RoundedBox>
            <mesh castShadow position={[0, 0.13, 0.73]} receiveShadow rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.11, 0.11, 0.09, 24]} />
              <meshStandardMaterial color="#17181d" roughness={0.75} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
