"use client";

import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls
} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { DoubleSide } from "three";
import { TruckCamera } from "./TruckCamera";
import { TruckModel } from "./TruckModel";

interface Props {
  zoom: number;
  resetVersion: number;
}

export function TruckScene({ zoom, resetVersion }: Props) {
  return (
    <Canvas
      aria-label="Interactive side view of TX-9913-HX and its cargo. Drag to rotate."
      dpr={[1, 1.5]}
      gl={{ antialias: true }}
      role="img"
      shadows
    >
      <color attach="background" args={["#151517"]} />
      <fog attach="fog" args={["#151517", 38, 65]} />
      <ambientLight intensity={1.1} />
      <directionalLight
        castShadow
        intensity={3.2}
        position={[-10, 16, 12]}
        shadow-camera-bottom={-12}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={12}
        shadow-mapSize={[2048, 2048]}
      />
      <directionalLight intensity={1.1} position={[10, 7, -8]} />
      <Environment resolution={128}>
        <Lightformer
          intensity={2}
          position={[0, 10, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[14, 14, 1]}
        />
        <Lightformer
          intensity={1.4}
          position={[-8, 5, 8]}
          rotation={[0, -Math.PI / 3, 0]}
          scale={[9, 6, 1]}
        />
      </Environment>
      <TruckCamera key={`camera-${resetVersion}`} zoom={zoom} />
      <TruckModel />
      <mesh position={[0, -0.86, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[70, 70]} />
        <meshStandardMaterial color="#151517" roughness={1} />
      </mesh>
      <mesh position={[0, -0.84, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[12.2, 12.23, 128]} />
        <meshBasicMaterial color="#444447" opacity={0.55} side={DoubleSide} transparent />
      </mesh>
      <ContactShadows
        blur={2.6}
        color="#000000"
        far={10}
        opacity={0.55}
        position={[0, -0.82, 0]}
        resolution={512}
        scale={30}
      />
      <OrbitControls
        enableDamping
        enablePan={false}
        enableZoom={false}
        key={`controls-${resetVersion}`}
        makeDefault
        maxPolarAngle={Math.PI / 2.15}
        minPolarAngle={Math.PI / 4}
        target={[-0.3, 2.2, 0]}
      />
    </Canvas>
  );
}
