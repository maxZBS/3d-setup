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

  const background = context.createLinearGradient(0, 0, WIDTH, HEIGHT);
  background.addColorStop(0, "#090b18");
  background.addColorStop(0.55, "#17132d");
  background.addColorStop(1, accent);
  context.fillStyle = background;
  context.fillRect(0, 0, WIDTH, HEIGHT);

  const glow = context.createRadialGradient(790, 180, 10, 790, 180, 260);
  glow.addColorStop(0, accent);
  glow.addColorStop(1, "#111222");
  context.globalAlpha = 0.65;
  context.fillStyle = glow;
  context.fillRect(450, 0, 670, 440);
  context.globalAlpha = 1;

  context.fillStyle = "#f4e9ff";
  for (let starIndex = 0; starIndex < 70; starIndex += 1) {
    const horizontal = (starIndex * 157) % WIDTH;
    const vertical = (starIndex * 83) % 290;
    const size = starIndex % 5 === 0 ? 2 : 1;
    context.fillRect(horizontal, vertical, size, size);
  }

  context.fillStyle = "#17182b";
  context.beginPath();
  context.moveTo(0, 360);
  context.lineTo(170, 190);
  context.lineTo(310, 330);
  context.lineTo(480, 150);
  context.lineTo(690, 360);
  context.lineTo(860, 220);
  context.lineTo(1120, 390);
  context.lineTo(1120, 480);
  context.lineTo(0, 480);
  context.closePath();
  context.fill();

  context.fillStyle = "#0b0d18";
  context.beginPath();
  context.moveTo(0, 410);
  context.lineTo(250, 280);
  context.lineTo(430, 420);
  context.lineTo(700, 290);
  context.lineTo(930, 420);
  context.lineTo(1120, 340);
  context.lineTo(1120, 480);
  context.lineTo(0, 480);
  context.closePath();
  context.fill();

  context.strokeStyle = accent;
  context.lineWidth = 1;
  context.globalAlpha = 0.25;
  for (let lineIndex = 0; lineIndex < 15; lineIndex += 1) {
    const vertical = 350 + lineIndex * 12;
    context.beginPath();
    context.moveTo(0, vertical);
    context.lineTo(WIDTH, vertical);
    context.stroke();
  }
  for (let lineIndex = 0; lineIndex < 20; lineIndex += 1) {
    context.beginPath();
    context.moveTo(WIDTH / 2, 345);
    context.lineTo(lineIndex * 70 - 50, HEIGHT);
    context.stroke();
  }
  context.globalAlpha = 1;

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
