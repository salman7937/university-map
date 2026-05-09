// Run: node scripts/generate-icons.mjs
import { createCanvas } from 'canvas';
import { writeFileSync } from 'fs';

function generateIcon(size, outputPath) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = '#1e3a5f';
  ctx.beginPath();
  ctx.roundRect(0, 0, size, size, size * 0.2);
  ctx.fill();

  // Map pin emoji style
  const center = size / 2;
  const pinSize = size * 0.45;

  // Pin head (circle)
  ctx.fillStyle = '#2563eb';
  ctx.beginPath();
  ctx.arc(center, center - pinSize * 0.15, pinSize * 0.38, 0, Math.PI * 2);
  ctx.fill();

  // Pin tail (triangle)
  ctx.beginPath();
  ctx.moveTo(center - pinSize * 0.18, center + pinSize * 0.1);
  ctx.lineTo(center + pinSize * 0.18, center + pinSize * 0.1);
  ctx.lineTo(center, center + pinSize * 0.55);
  ctx.closePath();
  ctx.fill();

  // Inner dot
  ctx.fillStyle = 'white';
  ctx.beginPath();
  ctx.arc(center, center - pinSize * 0.15, pinSize * 0.16, 0, Math.PI * 2);
  ctx.fill();

  writeFileSync(outputPath, canvas.toBuffer('image/png'));
  console.log(`Generated: ${outputPath}`);
}

generateIcon(192, 'public/icon-192.png');
generateIcon(512, 'public/icon-512.png');
