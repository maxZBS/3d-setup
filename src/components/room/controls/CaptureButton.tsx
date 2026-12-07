import { Camera } from "lucide-react";
import { IconButton } from "./IconButton";

export function CaptureButton() {
  const capture = () => {
    const canvas = document.querySelector<HTMLCanvasElement>(
      "[data-setup-canvas] canvas",
    );
    if (!canvas) {
      return;
    }
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "playroom-setup.png";
    link.click();
  };

  return (
    <span className="pointer-events-auto">
      <IconButton label="Capture screenshot" onClick={capture}>
        <Camera aria-hidden="true" size={17} />
      </IconButton>
    </span>
  );
}
