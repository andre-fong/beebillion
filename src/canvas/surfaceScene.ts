import { drawKrillionShip } from './sprites';

interface Cloud {
  xFrac: number;
  yOffset: number;
  width: number;
  height: number;
  speed: number;
  tier: 'high' | 'mid';
}

const CLOUDS: Cloud[] = [
  { xFrac: 0.22, yOffset: 0.88, width: 340, height: 42, speed: 0.0025, tier: 'high' },
  { xFrac: 0.62, yOffset: 0.92, width: 220, height: 32, speed: 0.002, tier: 'high' },
  { xFrac: 0.06, yOffset: 0.68, width: 150, height: 34, speed: 0.004, tier: 'mid' },
  { xFrac: 0.48, yOffset: 0.72, width: 290, height: 54, speed: 0.0032, tier: 'mid' },
  { xFrac: 0.92, yOffset: 0.62, width: 190, height: 36, speed: 0.0038, tier: 'mid' },
];

/**
 * 1:1 faithful Krillion.io sky, warm pixel sun, blocky white pixel clouds,
 * gently undulating horizon wave, and dark silhouette trawler with coral-pink flag.
 */
export function drawSurfaceScene(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  waterY: number,
  time: number
): void {
  if (waterY <= -24) return;

  const skyBottom = Math.max(0, Math.min(height, waterY + 12));

  // Pale misty Krillion sky gradient sampled directly from Screenshot 10.49.50 PM
  const skyGrad = ctx.createLinearGradient(0, Math.min(0, waterY - height * 0.62), 0, skyBottom);
  skyGrad.addColorStop(0, '#AFCFDF');
  skyGrad.addColorStop(0.42, '#C8DCE6');
  skyGrad.addColorStop(0.76, '#D8E5EA');
  skyGrad.addColorStop(1, '#E2ECEF');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, skyBottom);

  // Soft warm yellow pixel sun peeking in top-right corner (~84% X)
  const sunX = Math.round(width * 0.84);
  const sunY = Math.round(waterY - Math.min(height * 0.62, 415));
  const halo = ctx.createRadialGradient(sunX, sunY, 18, sunX, sunY, 175);
  halo.addColorStop(0, 'rgba(255, 224, 130, 0.72)');
  halo.addColorStop(0.45, 'rgba(255, 232, 168, 0.28)');
  halo.addColorStop(1, 'rgba(255, 232, 168, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 175, 0, Math.PI * 2);
  ctx.fill();

  // Crisp stepped blocky pixel sun disc
  ctx.fillStyle = '#F5DA82';
  ctx.fillRect(sunX - 46, sunY - 26, 92, 52);
  ctx.fillRect(sunX - 36, sunY - 38, 72, 76);
  ctx.fillStyle = '#FAE7A5';
  ctx.fillRect(sunX - 28, sunY - 24, 56, 48);

  // Blocky stepped pixel white clouds matching 10.49.50 PM
  const skyHeight = Math.max(200, Math.min(height * 0.65, 480));
  for (const c of CLOUDS) {
    const wrappedX = ((c.xFrac + time * c.speed) % 1.32) - 0.16;
    const cx = Math.round(wrappedX * width);
    const cy = Math.round(waterY - skyHeight * c.yOffset);
    if (cy > waterY - 24) continue;

    const w = c.width;
    const h = c.height;
    // Soft underside shadow step
    ctx.fillStyle = 'rgba(186, 206, 218, 0.65)';
    ctx.fillRect(Math.round(cx - w * 0.5), Math.round(cy + h * 0.55), w, Math.round(h * 0.28));

    // Stepped bright white cloud layers
    ctx.fillStyle = 'rgba(248, 250, 252, 0.94)';
    ctx.fillRect(Math.round(cx - w * 0.5), Math.round(cy + h * 0.24), w, Math.round(h * 0.42));
    ctx.fillRect(Math.round(cx - w * 0.34), Math.round(cy - h * 0.14), Math.round(w * 0.68), Math.round(h * 0.44));
    ctx.fillRect(Math.round(cx - w * 0.16), Math.round(cy - h * 0.42), Math.round(w * 0.32), Math.round(h * 0.32));
  }

  // Faint distant sea horizon haze band directly above waves
  ctx.fillStyle = 'rgba(160, 198, 212, 0.38)';
  ctx.fillRect(0, Math.round(waterY - 6), width, 10);

  // Dark silhouette trawler boat positioned at ~26% X matching 10.49.50 PM & 10.50.07 PM
  const shipX = Math.round(width * 0.26 + Math.sin(time * 0.45) * 4);
  const waveAtShip = Math.sin(time * 1.45 + shipX * 0.008) * 3.5;
  const shipPx = width < 520 ? 4 : 6;
  drawKrillionShip(ctx, shipX, Math.round(waterY - 26 + waveAtShip), shipPx, time);
}

/**
 * Draws the smoothly curving dark-navy ocean surface cap over the water fill.
 */
export function drawOceanSurfaceWave(
  ctx: CanvasRenderingContext2D,
  width: number,
  waterY: number,
  time: number
): void {
  if (waterY <= -20) return;

  // Faint seafoam highlight rim extending cleanly to exact right edge
  ctx.fillStyle = '#385C80';
  ctx.beginPath();
  ctx.moveTo(0, waterY + 18);
  for (let x = 0; x < width; x += 24) {
    const wy = waterY + Math.sin(time * 1.45 + x * 0.008) * 4.5 + Math.cos(time * 0.9 + x * 0.014) * 2;
    ctx.lineTo(x, wy - 2);
  }
  const endWy = waterY + Math.sin(time * 1.45 + width * 0.008) * 4.5 + Math.cos(time * 0.9 + width * 0.014) * 2;
  ctx.lineTo(width, endWy - 2);
  ctx.lineTo(width, waterY + 18);
  ctx.closePath();
  ctx.fill();
}
