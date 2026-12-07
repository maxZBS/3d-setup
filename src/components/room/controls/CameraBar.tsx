import { cn } from "../shared/cn.util";
import { useSetupStore } from "../shared/setup.store";
import type { CameraView } from "../shared/setup.type";

const VIEWS: Array<{ id: CameraView; label: string }> = [
  { id: "perspective", label: "Perspective" },
  { id: "front", label: "Front" },
  { id: "top", label: "Top" },
  { id: "detail", label: "Detail" }
];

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
    <div className="pointer-events-auto absolute inset-x-2 bottom-1/2 z-10 mb-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-canvas/45 px-3 py-2 backdrop-blur-xl sm:inset-x-auto sm:bottom-4 sm:left-4 sm:mb-0 sm:rounded-full">
      <div aria-label="Camera view" className="flex items-center gap-1">
        {VIEWS.map((cameraView) => {
          return (
            <button
              aria-pressed={view === cameraView.id}
              className={cn(
                "min-h-11 border-b border-transparent px-2 text-xs font-medium uppercase tracking-wider text-white/45 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-lavender sm:px-3",
                view === cameraView.id && "border-lavender text-lavender",
              )}
              key={cameraView.id}
              onClick={() => {
                setValue("cameraView", cameraView.id);
              }}
              type="button"
            >
              {cameraView.label}
            </button>
          );
        })}
      </div>
      <button
        aria-checked={autoOrbit}
        className="flex min-h-11 items-center gap-2 px-2 text-xs font-medium uppercase tracking-wider text-white/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-lavender"
        onClick={() => {
          setValue("autoOrbit", !autoOrbit);
        }}
        role="switch"
        type="button"
      >
        Auto orbit
        <span
          aria-hidden="true"
          className={cn(
            "relative h-4 w-7 rounded-full bg-white/15 transition-colors",
            autoOrbit && "bg-lavender/70",
          )}
        >
          <span
            className={cn(
              "absolute left-0.5 top-0.5 h-3 w-3 rounded-full bg-white transition-transform motion-reduce:transition-none",
              autoOrbit && "translate-x-3",
            )}
          />
        </span>
      </button>
    </div>
  );
}
