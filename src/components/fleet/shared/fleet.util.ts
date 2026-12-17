import { PACKAGES } from "./package.constant";
export function getLoadedWeight(): number {
  return PACKAGES.reduce((total, item) => total + item.weight, 0);
}

export function getLoadedVolume(): number {
  return PACKAGES.reduce((total, item) => total + item.volume, 0);
}

export function getCapacityPercent(value: number, maximum: number): number {
  return Math.min(Math.round((value / maximum) * 100), 100);
}
