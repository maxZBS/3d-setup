import { useState } from "react";

const DEFAULT_ZOOM = 39;
const MIN_ZOOM = 28;
const MAX_ZOOM = 58;
const ZOOM_STEP = 5;

export function useTruckView() {
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);
  const [resetVersion, setResetVersion] = useState(0);

  const zoomIn = () => {
    setZoom((currentZoom) => Math.min(currentZoom + ZOOM_STEP, MAX_ZOOM));
  };

  const zoomOut = () => {
    setZoom((currentZoom) => Math.max(currentZoom - ZOOM_STEP, MIN_ZOOM));
  };

  const resetView = () => {
    setZoom(DEFAULT_ZOOM);
    setResetVersion((version) => version + 1);
  };

  return {
    zoom,
    resetVersion,
    zoomIn,
    zoomOut,
    resetView,
    canZoomIn: zoom < MAX_ZOOM,
    canZoomOut: zoom > MIN_ZOOM
  };
}
