"use client";

import {
  ContactShadows,
  Environment,
  Lightformer,
  SoftShadows,
} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Selection } from "@react-three/postprocessing";
import { PanelWall } from "../decor/PanelWall";
import { useSetupStore } from "../shared/setup.store";
import { CameraControls } from "./CameraControls";
import { GamingSetup } from "./GamingSetup";
import { ReflectiveFloor } from "./ReflectiveFloor";
import { SceneEffects } from "./SceneEffects";
import { SceneLighting } from "./SceneLighting";

export function RoomScene() {
  const clearSelection = useSetupStore((state) => {
    return state.clearSelection;
  });

  return (
    <Canvas
      aria-label="Interactive 3D room. Drag to rotate and scroll to zoom."
      camera={{ position: [3.7, 3.2, 3.7], fov: 42, near: 0.1, far: 100 }}
      data-setup-canvas
      dpr={[1, 2]}
      gl={{ antialias: true, preserveDrawingBuffer: true }}
      onPointerMissed={clearSelection}
      role="img"
      shadows
    >
      <color attach="background" args={["#191b28"]} />
      <fog attach="fog" args={["#191b28", 11, 35]} />
      <SoftShadows focus={0.4} samples={12} size={24} />
      <Environment resolution={128}>
        <Lightformer
          intensity={2}
          position={[0, 5, 1]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[5, 5, 1]}
        />
        <Lightformer
          color="#c8b6ef"
          intensity={1.5}
          position={[-4, 3, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[3, 3, 1]}
        />
        <Lightformer
          intensity={1}
          position={[4, 2, 3]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[2, 3, 1]}
        />
      </Environment>
      <SceneLighting />
      <ReflectiveFloor />
      <ContactShadows
        blur={2.6}
        color="#080912"
        far={4.5}
        opacity={0.45}
        position={[0, 0.02, 0]}
        resolution={512}
        scale={12}
      />
      <PanelWall />
      <Selection>
        <GamingSetup />
        <SceneEffects />
      </Selection>
      <CameraControls />
    </Canvas>
  );
}
