import { CanvasTexture, SRGBColorSpace } from "three";

const WIDTH = 1120;
const HEIGHT = 480;

export function createWallpaperTexture(accent: string): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Could not create the monitor wallpaper");
  }

  const sky = context.createLinearGradient(0, 0, 0, HEIGHT);
  sky.addColorStop(0, "#302542");
  sky.addColorStop(0.48, "#b86670");
  sky.addColorStop(1, "#efb47f");
  context.fillStyle = sky;
  context.fillRect(0, 0, WIDTH, HEIGHT);

  const sunset = context.createRadialGradient(800, 205, 8, 800, 205, 180);
  sunset.addColorStop(0, "#ffe2b0");
  sunset.addColorStop(0.35, accent);
  sunset.addColorStop(1, "#b86670");
  context.globalAlpha = 0.85;
  context.fillStyle = sunset;
  context.beginPath();
  context.arc(800, 205, 180, 0, Math.PI * 2);
  context.fill();
  context.globalAlpha = 1;

  context.fillStyle = "#3a2c45";
  context.beginPath();
  context.moveTo(0, 365);
  context.lineTo(180, 245);
  context.lineTo(350, 355);
  context.lineTo(540, 215);
  context.lineTo(760, 370);
  context.lineTo(950, 265);
  context.lineTo(1120, 345);
  context.lineTo(1120, 480);
  context.lineTo(0, 480);
  context.closePath();
  context.fill();

  context.fillStyle = "#1b1b2b";
  context.beginPath();
  context.moveTo(0, 420);
  context.lineTo(230, 315);
  context.lineTo(470, 430);
  context.lineTo(720, 325);
  context.lineTo(920, 420);
  context.lineTo(1120, 350);
  context.lineTo(1120, 480);
  context.lineTo(0, 480);
  context.closePath();
  context.fill();

  const now = new Date();
  const time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
  const date = now.toLocaleDateString([], {
    month: "short",
    day: "2-digit"
  });
  context.fillStyle = "#fff7ee";
  context.font = "500 68px Manrope, sans-serif";
  context.fillText(time, 64, 112);
  context.globalAlpha = 0.75;
  context.font = "500 20px Manrope, sans-serif";
  context.fillText(date.toUpperCase(), 69, 148);
  context.globalAlpha = 1;

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
