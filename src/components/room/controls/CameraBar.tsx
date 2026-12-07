import { Box, Focus, LayoutGrid, Orbit, Scan } from "lucide-react";
import { useSetupStore } from "../shared/setup.store";
import type { CameraView } from "../shared/setup.type";
import { IconButton } from "./IconButton";

const VIEWS = [
  { id: "perspective", label: "Perspective view", icon: Box },
  { id: "front", label: "Front view", icon: Scan },
  { id: "top", label: "Top view", icon: LayoutGrid },
  { id: "detail", label: "Detail view", icon: Focus }
] satisfies Array<{
  id: CameraView;
  label: string;
  icon: typeof Box;
}>;

export function CameraBar() {
  const view = useSetupStore((state) => {
    return state.cameraView;
  });
  const autoOrbit = useSetupStore((state) => {
    return state.autoOrbit;
  });
  const setValue = useSetupStore((state) => {
    return state.setValue;
  });

  return (
    <div className="pointer-events-auto absolute bottom-1/2 left-1/2 z-10 mb-3 -translate-x-1/2 rounded-full border border-white/5 bg-canvas/35 p-1 backdrop-blur-xl sm:bottom-4 sm:mb-0">
      <div className="flex items-center">
        <div aria-label="Camera views" className="flex items-center">
          {VIEWS.map((cameraView) => {
            const Icon = cameraView.icon;
            return (
              <IconButton
                active={view === cameraView.id}
                key={cameraView.id}
                label={cameraView.label}
                onClick={() => {
                  setValue("cameraView", cameraView.id);
                }}
              >
                <Icon aria-hidden="true" size={15} />
              </IconButton>
            );
          })}
        </div>
        <span aria-hidden="true" className="h-4 w-px bg-white/5" />
        <IconButton
          active={autoOrbit}
          label="Auto orbit"
          onClick={() => {
            setValue("autoOrbit", !autoOrbit);
          }}
        >
          <Orbit aria-hidden="true" size={15} />
        </IconButton>
      </div>
    </div>
  );
}
