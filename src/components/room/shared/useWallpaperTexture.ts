import { useEffect, useState } from "react";
import type { CanvasTexture } from "three";
import { useSetupStore } from "./setup.store";
import { createWallpaperTexture } from "./wallpaper.util";

export function useWallpaperTexture(): CanvasTexture | null {
  const accent = useSetupStore((state) => {
    return state.rgbAccentColor;
  });
  const [texture, setTexture] = useState<CanvasTexture | null>(null);

  useEffect(() => {
    const nextTexture = createWallpaperTexture(accent);
    setTexture(nextTexture);
    return () => {
      nextTexture.dispose();
    };
  }, [accent]);

  return texture;
}
