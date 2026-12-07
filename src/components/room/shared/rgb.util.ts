import type { Color } from "three";
import type { RgbEffect } from "./setup.type";

export function setRgbColor(
  target: Color,
  accent: string,
  effect: RgbEffect,
  time: number,
): void {
  if (effect === "rainbow") {
    target.setHSL((time * 0.08) % 1, 0.65, 0.72);
    return;
  }
  target.set(accent);
}

export function getRgbMultiplier(effect: RgbEffect, time: number): number {
  if (effect === "pulse") {
    return 0.7 + Math.sin(time * 2.2) * 0.3;
  }
  return 1;
}
