"use client";

import { SoftShadows } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import {
  EffectComposer,
  Outline,
  Selection,
} from "@react-three/postprocessing";
import { useSetupStore } from "../shared/setup.store";
import { CameraControls } from "./CameraControls";
import { GamingSetup } from "./GamingSetup";

const ROOM_SIZE = 10;
const WALL_HEIGHT = 6;
const SURFACE_THICKNESS = 0.12;
const WALL_OFFSET = ROOM_SIZE / 2;
const WALL_CENTER = WALL_HEIGHT / 2;

export function RoomScene() {
  const lightIntensity = useSetupStore((state) => {
    return state.roomLightIntensity;
  });
  const wallColor = useSetupStore((state) => {
    return state.wallColor;
  });
  const clearSelection = useSetupStore((state) => {
    return state.clearSelection;
  });

  return (
    <Canvas
      aria-label="Interactive 3D room. Drag to rotate and scroll to zoom."
      camera={{ position: [4.2, 4.1, 4.6], fov: 42, near: 0.1, far: 100 }}
      data-setup-canvas
      dpr={[1, 2]}
      gl={{ antialias: true, preserveDrawingBuffer: true }}
      onPointerMissed={clearSelection}
      role="img"
      shadows
    >
      <color attach="background" args={["#191b28"]} />
      <fog attach="fog" args={["#191b28", 12, 30]} />
      <SoftShadows focus={0.4} samples={10} size={20} />

      <ambientLight intensity={0.55 * lightIntensity} />
      <hemisphereLight
        args={["#e8e1ff", "#191b28", 0.7 * lightIntensity]}
      />
      <directionalLight
        castShadow
        color="#f0ebff"
        intensity={2.5 * lightIntensity}
        position={[4, 8, 5]}
        shadow-bias={-0.0002}
        shadow-camera-bottom={-8}
        shadow-camera-far={25}
        shadow-camera-left={-8}
        shadow-camera-near={0.5}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-mapSize={[2048, 2048]}
        shadow-normalBias={0.03}
      />

      <mesh
        castShadow
        position={[0, -SURFACE_THICKNESS / 2, 0]}
        receiveShadow
      >
        <boxGeometry args={[ROOM_SIZE, SURFACE_THICKNESS, ROOM_SIZE]} />
        <meshStandardMaterial color="#202332" roughness={0.85} />
      </mesh>
      <mesh
        castShadow
        position={[0, WALL_CENTER, -WALL_OFFSET]}
        receiveShadow
      >
        <boxGeometry args={[ROOM_SIZE, WALL_HEIGHT, SURFACE_THICKNESS]} />
        <meshStandardMaterial color={wallColor} roughness={0.95} />
      </mesh>
      <mesh
        castShadow
        position={[-WALL_OFFSET, WALL_CENTER, 0]}
        receiveShadow
      >
        <boxGeometry args={[SURFACE_THICKNESS, WALL_HEIGHT, ROOM_SIZE]} />
        <meshStandardMaterial color={wallColor} roughness={0.95} />
      </mesh>

      <Selection>
        <GamingSetup />
        <EffectComposer autoClear={false} multisampling={0}>
          <Outline
            blur
            edgeStrength={4}
            hiddenEdgeColor={0xc8b6ef}
            visibleEdgeColor={0xc8b6ef}
          />
        </EffectComposer>
      </Selection>

      <CameraControls />
    </Canvas>
  );
}
