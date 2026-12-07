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
    <button
      className="pointer-events-auto min-h-11 rounded-full border border-white/15 bg-canvas/35 px-5 text-xs font-medium text-white backdrop-blur-md transition-colors duration-200 hover:border-lavender/60 hover:text-lavender focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-lavender"
      onClick={capture}
      type="button"
    >
      Capture setup
    </button>
  );
}
