import { CameraBar } from "./CameraBar";
import { HeroHeading } from "./HeroHeading";
import { StudioHeader } from "./StudioHeader";

export function StudioOverlay() {
  return (
    <div className="pointer-events-none absolute inset-0">
      <div className="scene-vignette absolute inset-0" />
      <StudioHeader />
      <HeroHeading />
      <CameraBar />
    </div>
  );
}
