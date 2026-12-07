import { useEffect, useState } from "react";
import type { CanvasTexture } from "three";
import { createWoodTexture } from "./wood.util";

export function useWoodTexture(): CanvasTexture {
  const [texture] = useState<CanvasTexture>(() => {
    return createWoodTexture();
  });

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  return texture;
}
