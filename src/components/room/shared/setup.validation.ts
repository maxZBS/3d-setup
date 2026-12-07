import type { SetupValues } from "./setup.type";

type ParseResult =
  | { success: true; setup: SetupValues }
  | { success: false; error: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isColor(value: unknown): value is string {
  return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
}

function isNumber(value: unknown, min: number, max: number): value is number {
  return (
    typeof value === "number" &&
    Number.isFinite(value) &&
    value >= min &&
    value <= max
  );
}

function isOneOf<Value extends string>(
  value: unknown,
  options: readonly Value[],
): value is Value {
  return (
    typeof value === "string" &&
    options.some((option) => {
      return option === value;
    })
  );
}

function isSetupValues(value: unknown): value is SetupValues {
  if (!isRecord(value)) {
    return false;
  }
  return (
    isColor(value.deskColor) &&
    isOneOf(value.deskMaterial, ["matte", "glossy", "wood"]) &&
    isColor(value.chairColor) &&
    isOneOf(value.chairVariant, ["gaming", "office", "stool"]) &&
    isOneOf(value.keyboardVariant, ["full", "tkl", "compact"]) &&
    isColor(value.keycapColor) &&
    isOneOf(value.mouseVariant, ["classic", "ergonomic", "ultralight"]) &&
    isOneOf(value.monitorType, ["single", "ultrawide", "dual"]) &&
    isColor(value.pcCaseColor) &&
    isColor(value.rgbAccentColor) &&
    isNumber(value.rgbBrightness, 0, 3) &&
    isOneOf(value.rgbEffect, ["static", "pulse", "rainbow"]) &&
    isNumber(value.glowIntensity, 0, 3) &&
    isOneOf(value.lightMode, ["day", "night", "neon"]) &&
    isNumber(value.roomLightIntensity, 0.2, 2) &&
    isColor(value.wallColor) &&
    isOneOf(value.cameraView, ["perspective", "front", "top", "detail"]) &&
    typeof value.autoOrbit === "boolean" &&
    typeof value.showChair === "boolean" &&
    typeof value.showPlant === "boolean" &&
    typeof value.showHeadphones === "boolean" &&
    typeof value.showCables === "boolean"
  );
}

export function parseSetupJson(json: string): ParseResult {
  try {
    const parsed: unknown = JSON.parse(json);
    if (!isSetupValues(parsed)) {
      return { success: false, error: "This setup file is invalid." };
    }
    return { success: true, setup: parsed };
  } catch {
    return { success: false, error: "Choose a valid setup JSON file." };
  }
}
