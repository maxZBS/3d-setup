import { OrbitControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import type { ComponentRef } from "react";
import { useEffect, useRef } from "react";
import { Vector3 } from "three";
import type { Vector3Tuple } from "../shared/scene.type";
import { useSetupStore } from "../shared/setup.store";
import type { CameraView } from "../shared/setup.type";

interface CameraPreset {
  position: Vector3Tuple;
  target: Vector3Tuple;
}

const PRESETS: Record<CameraView, CameraPreset> = {
  perspective: {
    position: [4.2, 4.1, 4.6],
    target: [-0.2, 1.65, -2.65]
  },
  front: { position: [0, 3.3, 6.2], target: [0, 1.65, -2.65] },
  top: { position: [0, 9, -1.25], target: [0, 0.8, -2.65] },
  detail: { position: [2.4, 3.2, 0.7], target: [0, 2, -2.75] }
};

export function CameraControls() {
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null);
  const destination = useRef(new Vector3());
  const destinationTarget = useRef(new Vector3());
  const transitioning = useRef(false);
  const camera = useThree((state) => {
    return state.camera;
  });
  const view = useSetupStore((state) => {
    return state.cameraView;
  });
  const autoOrbit = useSetupStore((state) => {
    return state.autoOrbit;
  });

  useEffect(() => {
    const preset = PRESETS[view];
    destination.current.set(...preset.position);
    destinationTarget.current.set(...preset.target);
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion && controls.current) {
      camera.position.copy(destination.current);
      controls.current.target.copy(destinationTarget.current);
      controls.current.update();
      transitioning.current = false;
      return;
    }
    transitioning.current = true;
  }, [camera, view]);

  useFrame((_, delta) => {
    if (!controls.current) {
      return;
    }
    controls.current.autoRotate = autoOrbit && !transitioning.current;
    if (!transitioning.current) {
      return;
    }
    const blend = 1 - Math.exp(-delta * 5);
    camera.position.lerp(destination.current, blend);
    controls.current.target.lerp(destinationTarget.current, blend);
    controls.current.update();
    if (camera.position.distanceTo(destination.current) < 0.01) {
      transitioning.current = false;
    }
  });

  return (
    <OrbitControls
      autoRotateSpeed={0.55}
      dampingFactor={0.08}
      enableDamping
      enablePan={false}
      makeDefault
      maxDistance={18}
      maxPolarAngle={Math.PI / 2}
      minDistance={3.5}
      minPolarAngle={0.15}
      onStart={() => {
        transitioning.current = false;
      }}
      ref={controls}
      target={[-0.2, 1.65, -2.65]}
    />
  );
}
