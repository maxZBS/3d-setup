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
    let currentTexture = createWallpaperTexture(accent);
    setTexture(currentTexture);
    const interval = window.setInterval(() => {
      currentTexture.dispose();
      currentTexture = createWallpaperTexture(accent);
      setTexture(currentTexture);
    }, 30000);
    return () => {
      window.clearInterval(interval);
      currentTexture.dispose();
    };
  }, [accent]);

  return texture;
}
