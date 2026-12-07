import { CaptureButton } from "./CaptureButton";

export function StudioHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-4 sm:p-6">
      <div className="pointer-events-auto flex items-center gap-3">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-lavender" />
        <span className="text-xs font-semibold uppercase tracking-widest text-white">
          Playroom
        </span>
      </div>
      <CaptureButton />
    </header>
  );
}
