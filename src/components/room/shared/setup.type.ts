export type DeskMaterial = "matte" | "glossy" | "wood";
export type MonitorType = "single" | "ultrawide" | "dual";
export type PanelTab = "style" | "display" | "lighting" | "extras";
export type CameraView = "perspective" | "front" | "top" | "detail";

export type SelectableObject =
  | "desk"
  | "chair"
  | "monitor"
  | "pc"
  | "keyboard"
  | "mouse"
  | "mousepad"
  | "plant"
  | "headphones"
  | "cables";

export interface SetupValues {
  deskColor: string;
  deskMaterial: DeskMaterial;
  chairColor: string;
  monitorType: MonitorType;
  pcCaseColor: string;
  rgbAccentColor: string;
  rgbBrightness: number;
  roomLightIntensity: number;
  wallColor: string;
  cameraView: CameraView;
  autoOrbit: boolean;
  showChair: boolean;
  showPlant: boolean;
  showHeadphones: boolean;
  showCables: boolean;
}
