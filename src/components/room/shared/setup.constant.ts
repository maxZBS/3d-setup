import type {
  LightMode,
  SetupPreset,
  SetupValues
} from "./setup.type";

export const DEFAULT_SETUP: SetupValues = {
  deskColor: "#303443",
  deskMaterial: "matte",
  chairColor: "#343747",
  chairVariant: "gaming",
  keyboardVariant: "tkl",
  keycapColor: "#3b3b45",
  mouseVariant: "ergonomic",
  monitorType: "ultrawide",
  pcCaseColor: "#222634",
  rgbAccentColor: "#c8b6ef",
  rgbBrightness: 1.2,
  rgbEffect: "static",
  glowIntensity: 1.1,
  lightMode: "night",
  roomLightIntensity: 1,
  wallColor: "#242737",
  cameraView: "perspective",
  autoOrbit: false,
  showChair: true,
  showPlant: true,
  showHeadphones: true,
  showCables: true
};

export const COLOR_SWATCHES: string[] = [
  "#c8b6ef",
  "#e7e5e4",
  "#78716c",
  "#44403c",
  "#9a6b4f"
];

export const LIGHT_MODE_SETTINGS: Record<
  LightMode,
  Pick<SetupValues, "roomLightIntensity" | "wallColor" | "glowIntensity">
> = {
  day: { roomLightIntensity: 1, wallColor: "#b8b0a4", glowIntensity: 0.03 },
  night: { roomLightIntensity: 0.85, wallColor: "#202331", glowIntensity: 1.1 },
  neon: { roomLightIntensity: 0.75, wallColor: "#291f38", glowIntensity: 1.8 }
};

export const PRESET_SETUPS: Record<SetupPreset, Partial<SetupValues>> = {
  minimal: {
    deskColor: "#6b5b4d",
    deskMaterial: "wood",
    chairColor: "#78716c",
    chairVariant: "stool",
    keyboardVariant: "compact",
    keycapColor: "#e7e5e4",
    mouseVariant: "classic",
    monitorType: "single",
    pcCaseColor: "#44403c",
    rgbAccentColor: "#c8b6ef",
    rgbBrightness: 0.3,
    rgbEffect: "static",
    lightMode: "day",
    roomLightIntensity: 1,
    wallColor: "#b8b0a4",
    glowIntensity: 0.03,
    showChair: true,
    showPlant: true,
    showHeadphones: false,
    showCables: false
  },
  streamer: {
    deskColor: "#303443",
    deskMaterial: "matte",
    chairColor: "#4a4058",
    chairVariant: "gaming",
    keyboardVariant: "full",
    keycapColor: "#3b3b45",
    mouseVariant: "ergonomic",
    monitorType: "ultrawide",
    pcCaseColor: "#222634",
    rgbAccentColor: "#c8b6ef",
    rgbBrightness: 1.4,
    rgbEffect: "pulse",
    lightMode: "neon",
    roomLightIntensity: 0.75,
    wallColor: "#291f38",
    glowIntensity: 1.8,
    showChair: true,
    showPlant: true,
    showHeadphones: true,
    showCables: true
  },
  cyberpunk: {
    deskColor: "#191b28",
    deskMaterial: "glossy",
    chairColor: "#282234",
    chairVariant: "gaming",
    keyboardVariant: "compact",
    keycapColor: "#282234",
    mouseVariant: "ultralight",
    monitorType: "dual",
    pcCaseColor: "#191b28",
    rgbAccentColor: "#c8b6ef",
    rgbBrightness: 1.8,
    rgbEffect: "rainbow",
    lightMode: "neon",
    roomLightIntensity: 0.55,
    wallColor: "#21172f",
    glowIntensity: 2.2,
    showChair: true,
    showPlant: false,
    showHeadphones: true,
    showCables: true
  }
};
