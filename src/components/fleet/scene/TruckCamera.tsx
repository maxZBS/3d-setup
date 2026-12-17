"use client";

import { OrthographicCamera } from "@react-three/drei";
import { useEffect, useRef } from "react";
import type { OrthographicCamera as ThreeOrthographicCamera } from "three";

interface Props {
  zoom: number;
}

export function TruckCamera({ zoom }: Props) {
  const cameraRef = useRef<ThreeOrthographicCamera>(null);

  useEffect(() => {
    cameraRef.current?.updateProjectionMatrix();
  }, [zoom]);

  return (
    <OrthographicCamera
      makeDefault
      position={[-17, 10, 22]}
      ref={cameraRef}
      zoom={zoom}
    />
  );
}
