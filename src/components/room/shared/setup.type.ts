export type DeskMaterial = "matte" | "glossy" | "wood";
export type MonitorType = "single" | "ultrawide" | "dual";
export type PanelTab = "setup" | "ambience" | "presets";
export type KeyboardVariant = "full" | "tkl" | "compact";
export type MouseVariant = "classic" | "ergonomic" | "ultralight";
export type ChairVariant = "gaming" | "office" | "stool";
export type CameraView = "perspective" | "front" | "top" | "detail";
export type LightMode = "day" | "night" | "neon";
export type RgbEffect = "static" | "pulse" | "rainbow";
export type SetupPreset = "minimal" | "streamer" | "cyberpunk";

export type SelectableObject =
  | "desk"
  | "chair"
  | "monitor"
  | "pc"
  | "keyboard"
  | "mouse"
  | "mousepad"
  | "mug"
  | "plant"
  | "headphones"
  | "cables";

export interface SetupValues {
  deskColor: string;
  deskMaterial: DeskMaterial;
  chairColor: string;
  chairVariant: ChairVariant;
  keyboardVariant: KeyboardVariant;
  keycapColor: string;
  mouseVariant: MouseVariant;
  monitorType: MonitorType;
  pcCaseColor: string;
  rgbAccentColor: string;
  rgbBrightness: number;
  rgbEffect: RgbEffect;
  glowIntensity: number;
  lightMode: LightMode;
  roomLightIntensity: number;
  wallColor: string;
  cameraView: CameraView;
  autoOrbit: boolean;
  showChair: boolean;
  showPlant: boolean;
  showHeadphones: boolean;
  showCables: boolean;
}
