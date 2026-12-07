import { MeshReflectorMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Color, type MeshStandardMaterial } from "three";
import { useSetupStore } from "../shared/setup.store";

export function ReflectiveFloor() {
  const material = useRef<MeshStandardMaterial>(null);
  const targetColor = useRef(new Color());
  const mode = useSetupStore((state) => {
    return state.lightMode;
  });

  useFrame((_, delta) => {
    if (!material.current) {
      return;
    }
    targetColor.current.set(mode === "day" ? "#7f766b" : "#191c29");
    material.current.color.lerp(targetColor.current, 1 - Math.exp(-delta * 3));
  });

  return (
    <mesh castShadow receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[40, 40]} />
      <MeshReflectorMaterial
        blur={[250, 80]}
        color="#191c29"
        depthScale={0.2}
        maxDepthThreshold={1.4}
        metalness={0.25}
        minDepthThreshold={0.6}
        mirror={0.18}
        mixBlur={1}
        mixStrength={1.2}
        ref={material}
        resolution={512}
        roughness={0.82}
      />
    </mesh>
  );
}
