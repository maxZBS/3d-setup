import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from "three";

const TEXTURE_SIZE = 512;

export function createWoodTexture(): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = TEXTURE_SIZE;
  canvas.height = TEXTURE_SIZE;
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Could not create the wood texture");
  }

  context.fillStyle = "#d5c0a4";
  context.fillRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
  for (let lineIndex = 0; lineIndex < 90; lineIndex += 1) {
    const vertical = lineIndex * 6;
    context.strokeStyle = lineIndex % 3 === 0 ? "#8f7458" : "#b49a7d";
    context.globalAlpha = 0.2 + (lineIndex % 5) * 0.04;
    context.lineWidth = 1 + (lineIndex % 2);
    context.beginPath();
    for (let horizontal = 0; horizontal <= TEXTURE_SIZE; horizontal += 8) {
      const wave = Math.sin(horizontal * 0.035 + lineIndex) * 4;
      if (horizontal === 0) {
        context.moveTo(horizontal, vertical + wave);
      } else {
        context.lineTo(horizontal, vertical + wave);
      }
    }
    context.stroke();
  }
  context.globalAlpha = 1;

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.repeat.set(2, 1);
  return texture;
}
