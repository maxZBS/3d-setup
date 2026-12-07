import type { Vector3Tuple } from "../shared/scene.type";
import { useSetupStore } from "../shared/setup.store";
import { useWallpaperTexture } from "../shared/useWallpaperTexture";
import { MonitorUnit } from "./MonitorUnit";

interface Props {
  position: Vector3Tuple;
}

export function Monitor({ position }: Props) {
  const wallpaper = useWallpaperTexture();
  const monitorType = useSetupStore((state) => {
    return state.monitorType;
  });

  if (monitorType === "dual") {
    return (
      <group position={position}>
        <MonitorUnit
          position={[-0.9, 0, 0]}
          rotation={[0, 0.12, 0]}
          wallpaper={wallpaper}
          width={1.75}
        />
        <MonitorUnit
          position={[0.9, 0, 0]}
          rotation={[0, -0.12, 0]}
          wallpaper={wallpaper}
          width={1.75}
        />
      </group>
    );
  }

  return (
    <group position={position}>
      <MonitorUnit
        position={[0, 0, 0]}
        rotation={[0, 0, 0]}
        wallpaper={wallpaper}
        width={monitorType === "single" ? 2.3 : 3.5}
      />
    </group>
  );
}
