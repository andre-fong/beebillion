import { DEPTH_ZONES, OCEAN_FACTS } from '../data/config';
import { GIFTS } from '../data/gifts';
import { ANSWER_TIERS, TIERS, TierId } from '../data/tiers';
import {
  drawKrill,
  drawPixelJellyfish,
  drawSchoolerFishSprite,
  drawSilhouetteFish,
  drawTreasureChest,
  hexToRgba,
} from './sprites';
import { drawOceanSurfaceWave } from './surfaceScene';

export interface TrailBubble {
  x: number;
  y: number;
  r: number;
  alpha: number;
  vy: number;
  fadeRate: number;
  driftPhase: number;
}

export interface KrillVisualState {
  x: number;
  y: number;
  flipX: boolean;
  isGolden: boolean;
  trailBubbles: TrailBubble[];
}

export interface ActiveSinkVisual {
  prevDepth: number;
  newDepth: number;
  currentDepth: number;
  tier: TierId;
  canonicalAnswer: string;
  promptNumber: number;
  promptText: string;
  progress: number;
  elapsedSec: number;
  travelSec: number;
  totalSec: number;
  speedMps: number;
  landed: boolean;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpColor(c1: [number, number, number], c2: [number, number, number], t: number): string {
  const clamped = Math.max(0, Math.min(1, t));
  const r = Math.round(lerp(c1[0], c2[0], clamped));
  const g = Math.round(lerp(c1[1], c2[1], clamped));
  const b = Math.round(lerp(c1[2], c2[2], clamped));
  return `rgb(${r}, ${g}, ${b})`;
}

// Exact depth color ramp sampled directly from reference screenshots
const WATER_STOPS: {
  depth: number;
  top: [number, number, number];
  bottom: [number, number, number];
}[] = [
  { depth: 0, top: [29, 56, 86], bottom: [14, 32, 54] },
  { depth: 350, top: [15, 33, 56], bottom: [7, 15, 29] },
  { depth: 850, top: [7, 13, 25], bottom: [4, 8, 18] },
  { depth: 2000, top: [4, 8, 18], bottom: [2, 5, 11] },
  { depth: 4000, top: [2, 5, 11], bottom: [1, 3, 8] },
];

export function sampleWaterColors(depth: number): { top: string; bottom: string } {
  let lo = WATER_STOPS[0];
  let hi = WATER_STOPS[WATER_STOPS.length - 1];
  for (let i = 0; i < WATER_STOPS.length - 1; i++) {
    if (depth >= WATER_STOPS[i].depth && depth <= WATER_STOPS[i + 1].depth) {
      lo = WATER_STOPS[i];
      hi = WATER_STOPS[i + 1];
      break;
    }
  }
  const span = Math.max(1, hi.depth - lo.depth);
  const t = (depth - lo.depth) / span;
  return {
    top: lerpColor(lo.top, hi.top, t),
    bottom: lerpColor(lo.bottom, hi.bottom, t),
  };
}

// Cached tiny offscreen inner glow stamps (avoids per-frame full-screen radial gradient lag)
const cachedGlowStamps = new Map<string, HTMLCanvasElement>();

function getGlowStamp(key: string, stops: [number, string][]): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const existing = cachedGlowStamps.get(key);
  if (existing) return existing;
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const gctx = c.getContext('2d');
  if (!gctx) return null;
  const half = size / 2;
  const grad = gctx.createRadialGradient(half, half, 8, half, half, half);
  for (const [offset, color] of stops) {
    grad.addColorStop(offset, color);
  }
  gctx.fillStyle = grad;
  gctx.fillRect(0, 0, size, size);
  cachedGlowStamps.set(key, c);
  return c;
}

// Vertical world scale (pixels per meter) — stretched so deep dives visibly travel farther down
export const PX_PER_METER = 1.8;

interface SeaProp {
  depth: number;
  xFrac: number;
  kind: 'fish' | 'jelly' | 'lantern' | 'speck';
  color: string;
  speed: number;
  size: number;
  dir: 1 | -1;
}

// Rich deterministic sea-life & bioluminescence across 0m -> 11,500m
const SEA_PROPS: SeaProp[] = Array.from({ length: 240 }, (_, i) => {
  const s1 = Math.sin(i * 91.7 + 13.1) * 43758.5453;
  const s2 = Math.sin(i * 331.3 + 47.9) * 43758.5453;
  const s3 = Math.sin(i * 541.1 + 7.3) * 43758.5453;
  const a = s1 - Math.floor(s1);
  const b = s2 - Math.floor(s2);
  const c = s3 - Math.floor(s3);
  const depth = 60 + a * 11600;
  let kind: SeaProp['kind'] = 'speck';
  let color = '#8FB2CC';
  let size = c > 0.72 ? 3 : 2;

  if (depth < 1450 && c > 0.3) {
    kind = 'fish';
    color = depth < 500 ? 'rgba(9, 19, 36, 0.78)' : 'rgba(6, 12, 24, 0.8)';
    size = c > 0.75 ? 4 : c > 0.45 ? 3 : 2.5;
  } else if (depth >= 700 && depth < 5200 && c > 0.84) {
    kind = 'jelly';
    color = b > 0.5 ? '#9D82FF' : '#52D4EE';
    size = 3.5;
  } else if (depth >= 1500 && depth < 8500 && c > 0.8) {
    kind = 'lantern';
    color = b > 0.6 ? '#5AD4E6' : b > 0.3 ? '#9D82FF' : '#FFD24A';
    size = 3;
  } else {
    kind = 'speck';
    color = depth > 4000 ? '#A5B4FC' : '#BAE6FD';
  }

  return {
    depth,
    xFrac: 0.06 + b * 0.88,
    kind,
    color,
    speed: 0.012 + (i % 7) * 0.005,
    size,
    dir: i % 2 === 0 ? 1 : -1,
  };
});

/** Draws tall swaying dark kelp fronds along twilight/midnight canyon walls */
function drawKelpCluster(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  heightPx: number,
  time: number,
  seed: number
): void {
  ctx.fillStyle = 'rgba(11, 22, 38, 0.88)';
  const segH = 12;
  const count = Math.floor(heightPx / segH);
  for (let i = 0; i < count; i++) {
    const t = i / Math.max(1, count);
    const sway = Math.sin(time * 1.4 + seed + i * 0.35) * (6 + t * 14);
    const sy = baseY - i * segH;
    const w = 8 + Math.round((1 - t) * 8);
    ctx.fillRect(Math.round(x + sway), Math.round(sy), w, segH + 1);
    if (i % 2 === 0 && i > 1) {
      const leafDir = i % 4 === 0 ? 1 : -1;
      ctx.fillRect(
        Math.round(x + sway + (leafDir > 0 ? w - 2 : -14)),
        Math.round(sy + 2),
        14,
        6
      );
    }
  }
}

/** Draws subtle distant giant squid silhouette in deep midnight/abyssal waters */
function drawGiantSquidSilhouette(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  alpha: number
): void {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#182842';
  // Mantle
  ctx.beginPath();
  ctx.moveTo(cx, cy - 88);
  ctx.lineTo(cx + 22, cy - 42);
  ctx.lineTo(cx + 16, cy + 10);
  ctx.lineTo(cx - 16, cy + 10);
  ctx.lineTo(cx - 22, cy - 42);
  ctx.closePath();
  ctx.fill();
  // Fins
  ctx.fillRect(cx - 32, cy - 68, 64, 18);
  // Flowing tentacles
  for (let i = -3; i <= 3; i++) {
    const tx = cx + i * 6;
    ctx.fillRect(tx - 2, cy + 10, 4, 52 + Math.abs(i) * 8);
  }
  ctx.restore();
}

function drawNotchedAnswerPill(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  label: string,
  color: string,
  rotationRad = 0
): void {
  ctx.font = "400 26px 'VT323', monospace";
  const textW = ctx.measureText(label).width;
  const boxW = Math.round(textW + 46);
  const boxH = 44;
  const x = Math.round(cx - boxW / 2);
  const y = Math.round(cy - boxH / 2);

  // Rotate around midpoint of bottom edge of the box (fish swimming wiggle!)
  const pivotX = cx;
  const pivotY = cy + boxH / 2;

  ctx.save();
  ctx.translate(pivotX, pivotY);
  ctx.rotate(rotationRad);
  ctx.translate(-pivotX, -pivotY);

  // Outer glow halo
  const halo = ctx.createRadialGradient(cx, cy, 10, cx, cy, boxW * 0.72);
  halo.addColorStop(0, hexToRgba(color, 0.28));
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, boxW * 0.72, 0, Math.PI * 2);
  ctx.fill();

  // 2-step pixel-notched dark pill silhouette matching 10.52.56 PM
  ctx.fillStyle = 'rgba(18, 28, 48, 0.92)';
  ctx.beginPath();
  ctx.moveTo(x + 6, y);
  ctx.lineTo(x + boxW - 6, y);
  ctx.lineTo(x + boxW - 6, y + 3);
  ctx.lineTo(x + boxW - 3, y + 3);
  ctx.lineTo(x + boxW - 3, y + 6);
  ctx.lineTo(x + boxW, y + 6);
  ctx.lineTo(x + boxW, y + boxH - 6);
  ctx.lineTo(x + boxW - 3, y + boxH - 6);
  ctx.lineTo(x + boxW - 3, y + boxH - 3);
  ctx.lineTo(x + boxW - 6, y + boxH - 3);
  ctx.lineTo(x + boxW - 6, y + boxH);
  ctx.lineTo(x + 6, y + boxH);
  ctx.lineTo(x + 6, y + boxH - 3);
  ctx.lineTo(x + 3, y + boxH - 3);
  ctx.lineTo(x + 3, y + boxH - 6);
  ctx.lineTo(x, y + boxH - 6);
  ctx.lineTo(x, y + 6);
  ctx.lineTo(x + 3, y + 6);
  ctx.lineTo(x + 3, y + 3);
  ctx.lineTo(x + 6, y + 3);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = color;
  ctx.shadowBlur = 12;
  ctx.fillText(label, cx, cy + 1);
  ctx.shadowBlur = 0;

  ctx.restore();
}

/**
 * Full 1:1 Krillion.io underwater descent canvas:
 * volumetric sun shafts, tactile halftone dot-grid, multi-tone canyon cliffs,
 * swaying kelp silhouettes, undulating bioluminescent dot waves, rich sea life,
 * 4 side-mounted gift chests, wandering C-curled krill, and spotlight sinking view.
 */
export function drawUnderwaterScene(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  waterY: number,
  displayDepth: number,
  time: number,
  krillState: KrillVisualState,
  openedChestIds: string[],
  inWorldPoppedChestIds: string[],
  sinkVisual: ActiveSinkVisual | null,
  showKrill: boolean,
  titleMode: boolean,
  cameraBlend = titleMode ? 0 : 1
): void {
  const startY = Math.max(0, waterY);
  if (startY >= height) return;

  const { top, bottom } = sampleWaterColors(displayDepth);
  const waterGrad = ctx.createLinearGradient(0, startY, 0, height);
  waterGrad.addColorStop(0, top);
  waterGrad.addColorStop(1, bottom);

  // Fill ocean body cleanly beneath curved surface wave (exact right edge)
  ctx.fillStyle = waterGrad;
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, startY);
  if (waterY > -10) {
    for (let x = 0; x < width; x += 24) {
      const wy =
        waterY + Math.sin(time * 1.45 + x * 0.008) * 4.5 + Math.cos(time * 0.9 + x * 0.014) * 2;
      ctx.lineTo(x, wy);
    }
    const endWy =
      waterY + Math.sin(time * 1.45 + width * 0.008) * 4.5 + Math.cos(time * 0.9 + width * 0.014) * 2;
    ctx.lineTo(width, endWy);
  } else {
    ctx.lineTo(width, 0);
  }
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  if (waterY > -10) {
    drawOceanSurfaceWave(ctx, width, waterY, time);
  }

  // Diagonal volumetric sunlight beams fading gracefully from 0m -> 580m (10.50.07 PM)
  if (displayDepth < 620) {
    const rayAlpha = Math.max(0, (1 - displayDepth / 620) * 0.075);
    ctx.fillStyle = `rgba(180, 218, 240, ${rayAlpha})`;
    const rayPositions = [0.24, 0.42, 0.56, 0.72];
    for (let i = 0; i < rayPositions.length; i++) {
      const topX = width * rayPositions[i] + Math.sin(time * 0.35 + i * 1.5) * 14;
      const spread = 60 + i * 24;
      ctx.beginPath();
      ctx.moveTo(topX - 24, startY);
      ctx.lineTo(topX + 34, startY);
      ctx.lineTo(topX + spread + 90, height);
      ctx.lineTo(topX - spread * 0.4, height);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Subtle Krillion pixel halftone dot-grid texture across ocean column (10.53.09 & 10.54.25 PM)
  const gridSpacing = 22;
  const offsetY = -((displayDepth * PX_PER_METER) % gridSpacing);
  const dotAlpha = displayDepth > 2000 ? 0.095 : 0.065;
  ctx.fillStyle = `rgba(140, 175, 210, ${dotAlpha})`;
  for (let y = startY + offsetY; y < height; y += gridSpacing) {
    if (y < startY) continue;
    for (let x = 11; x < width; x += gridSpacing) {
      ctx.fillRect(x, Math.round(y), 2, 2);
    }
  }

  const anchorY = titleMode ? waterY : lerp(waterY, height * 0.5, cameraBlend);
  const depthToY = (d: number) => anchorY + (d - displayDepth) * PX_PER_METER;

  // Rich multi-tone stepped pixel-art canyon cliff walls (from 300m down forever)
  if (!titleMode && displayDepth > 180) {
    const wallBase = width < 520 ? 32 : 115;
    const step = 28;
    const scrollPx = displayDepth * PX_PER_METER * 0.68;
    const firstRow = Math.floor(scrollPx / step) - 1;
    const rowCount = Math.ceil(height / step) + 3;

    for (let i = 0; i < rowCount; i++) {
      const worldRow = firstRow + i;
      const worldDepthApprox = (worldRow * step) / (PX_PER_METER * 0.68);
      if (worldDepthApprox < 220) continue;

      const sy = Math.round(worldRow * step - scrollPx);
      if (sy < startY - step || sy > height + step) continue;

      const nL = Math.abs(Math.sin(worldRow * 0.42 + 0.7)) * 0.6 + Math.abs(Math.sin(worldRow * 1.37)) * 0.4;
      const nR = Math.abs(Math.cos(worldRow * 0.39 + 1.1)) * 0.6 + Math.abs(Math.sin(worldRow * 1.53)) * 0.4;
      const wL = Math.round(wallBase * (0.45 + nL * 0.95));
      const wR = Math.round(wallBase * (0.45 + nR * 0.95));

      // Outer dark rock strata
      ctx.fillStyle = '#030812';
      ctx.fillRect(0, sy, wL + 6, step + 2);
      ctx.fillRect(width - wR - 6, sy, wR + 6, step + 2);

      // Mid rock body
      ctx.fillStyle = '#0A1526';
      ctx.fillRect(0, sy, wL, step + 2);
      ctx.fillRect(width - wR, sy, wR, step + 2);

      // Highlighted faceted cliff rim (matches 10.54.25 PM!)
      if (nL > 0.35) {
        ctx.fillStyle = '#142540';
        ctx.fillRect(Math.max(0, wL - 18), sy + 2, 16, step - 4);
      }
      if (nR > 0.35) {
        ctx.fillStyle = '#142540';
        ctx.fillRect(width - wR + 2, sy + 2, 16, step - 4);
      }

      // Faint bioluminescent specks clinging to deep canyon rock
      if (worldDepthApprox > 1200 && worldRow % 5 === 0) {
        ctx.fillStyle = worldRow % 10 === 0 ? 'rgba(90, 212, 230, 0.32)' : 'rgba(157, 130, 255, 0.28)';
        ctx.fillRect(wL - 3, sy + 10, 4, 4);
      }
      if (worldDepthApprox > 1400 && worldRow % 6 === 2) {
        ctx.fillStyle = 'rgba(90, 212, 230, 0.28)';
        ctx.fillRect(width - wR - 1, sy + 14, 4, 4);
      }
    }

    // Swaying dark silhouette kelp fronds in twilight & midnight zones
    const kelpAnchors = [
      { depth: 780, x: width < 520 ? 22 : 95, h: 170 },
      { depth: 1120, x: width < 520 ? width - 38 : width - 118, h: 210 },
      { depth: 1620, x: width < 520 ? 20 : 88, h: 190 },
      { depth: 2350, x: width < 520 ? width - 34 : width - 112, h: 220 },
      { depth: 3400, x: width < 520 ? 24 : 92, h: 185 },
      { depth: 5200, x: width < 520 ? width - 36 : width - 116, h: 205 },
    ];
    for (let i = 0; i < kelpAnchors.length; i++) {
      const k = kelpAnchors[i];
      const ky = depthToY(k.depth);
      if (ky < startY - 60 || ky > height + k.h + 40) continue;
      drawKelpCluster(ctx, k.x, ky, k.h, time, i * 1.9);
    }
  }

  // Distant giant squid silhouettes in deep water (matches 10.53.09 PM!)
  if (!titleMode) {
    const squidDepths = [2650, 4950, 7450, 9600];
    squidDepths.forEach((sd, idx) => {
      const sy = depthToY(sd);
      if (sy < startY - 120 || sy > height + 160) return;
      const sx = idx % 2 === 0 ? width * 0.8 : width * 0.22;
      drawGiantSquidSilhouette(ctx, sx, sy, 0.28);
    });
  }

  // Undulating horizontal starry wave of glowing cyan dots every ~750m (matches 10.53.09 PM!)
  if (!titleMode) {
    const waveStart = Math.max(700, Math.floor((displayDepth - 700) / 750) * 750);
    const waveEnd = displayDepth + 700;
    for (let wd = waveStart; wd <= waveEnd; wd += 750) {
      const wyBase = depthToY(wd);
      if (wyBase < startY + 20 || wyBase > height - 20) continue;
      for (let x = 28; x < width - 70; x += 48) {
        const wy = wyBase + Math.sin(x * 0.01 + wd * 0.003 + time * 0.6) * 26;
        const alpha = 0.26 + Math.sin(time * 2.5 + x * 0.04) * 0.14;
        ctx.fillStyle = `rgba(90, 212, 230, ${alpha})`;
        ctx.fillRect(Math.round(x), Math.round(wy), 3, 3);
      }
    }
  }

  // Rich sea life silhouettes, jellyfish, glowing lanternfish, and marine snow
  for (const prop of SEA_PROPS) {
    const sy = depthToY(prop.depth);
    if (sy < startY - 24 || sy > height + 24) continue;

    if (prop.kind === 'fish') {
      const fx = (((prop.xFrac + time * prop.speed * prop.dir) % 1) + 1) % 1;
      drawSilhouetteFish(ctx, Math.round(fx * width), Math.round(sy), prop.size, prop.color, prop.dir > 0);
    } else if (prop.kind === 'jelly') {
      const jx = prop.xFrac * width + Math.sin(time * 0.7 + prop.depth) * 14;
      drawPixelJellyfish(ctx, Math.round(jx), Math.round(sy), prop.size, prop.color, time);
    } else if (prop.kind === 'lantern') {
      const lx = (((prop.xFrac + time * prop.speed * 0.45 * prop.dir) % 1) + 1) % 1;
      const sx = lx * width;
      const glowA = 0.35 + Math.sin(time * 3.1 + prop.depth) * 0.2;
      ctx.fillStyle = hexToRgba(prop.color, glowA * 0.45);
      ctx.beginPath();
      ctx.arc(sx, sy, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = hexToRgba(prop.color, Math.min(1, glowA + 0.35));
      ctx.fillRect(Math.round(sx - 1.5), Math.round(sy - 1.5), 3, 3);
    } else {
      const sx = ((prop.xFrac * width + Math.sin(time * 0.4 + prop.depth) * 7) + width) % width;
      ctx.fillStyle = hexToRgba(prop.color, 0.26 + Math.sin(time * 1.8 + prop.depth) * 0.14);
      ctx.fillRect(Math.round(sx), Math.round(sy), prop.size, prop.size);
    }
  }

  // Ambient rising hollow circular bubbles throughout ocean column
  if (!titleMode && cameraBlend > 0.02) {
    for (let i = 0; i < 20; i++) {
      const bx = ((i * 173 + 60) % Math.max(200, width - 90)) + 25 + Math.sin(time * 1.2 + i) * 10;
      const by = height - ((time * (28 + (i % 4) * 10) + i * 97) % (height + 40));
      if (by < startY + 6) continue;
      const r = 2 + (i % 3);
      ctx.strokeStyle = `rgba(180, 215, 240, ${0.3 * cameraBlend})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(bx, by, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Zone banner labels & floating ambient facts
  if (!titleMode) {
    ctx.font = "500 10px 'JetBrains Mono', monospace";
    ctx.textBaseline = 'middle';
    for (const zone of DEPTH_ZONES) {
      if (zone.minDepth === 0) continue;
      const zy = depthToY(zone.minDepth);
      if (zy < startY + 24 || zy > height - 24) continue;
      const hasLeftChest = GIFTS.some(
        (g) => g.side === 'left' && g.depthMeters === zone.minDepth
      );
      const labelStartX = hasLeftChest ? (width < 520 ? 94 : 186) : 34;
      ctx.fillStyle = 'rgba(148, 163, 184, 0.28)';
      ctx.fillRect(labelStartX, Math.round(zy), 22, 1);
      ctx.fillStyle = 'rgba(90, 212, 230, 0.45)';
      ctx.textAlign = 'left';
      ctx.fillText(zone.label, labelStartX + 30, Math.round(zy));
    }

    ctx.font = "400 11px 'JetBrains Mono', monospace";
    for (const fact of OCEAN_FACTS) {
      const fy = depthToY(fact.depth);
      if (fy < startY + 30 || fy > height - 30) continue;
      ctx.fillStyle = 'rgba(148, 163, 184, 0.32)';
      if (fact.side === 'left') {
        ctx.textAlign = 'left';
        ctx.fillText(fact.text, width < 520 ? 40 : 126, Math.round(fy));
      } else {
        ctx.textAlign = 'right';
        ctx.fillText(fact.text, width - (width < 520 ? 44 : 112), Math.round(fy));
      }
    }
  }

  // 4 Side-Mounted Underwater Chests perched on rocky shelves at 2k/4k/6k/8k
  if (!titleMode) {
    for (const gift of GIFTS) {
      const cy = depthToY(gift.depthMeters);
      if (cy < startY - 60 || cy > height + 60) continue;

      const margin = width < 520 ? 38 : 112;
      const cx = gift.side === 'right' ? width - margin - 18 : margin;
      const isOpened =
        openedChestIds.includes(gift.id) || inWorldPoppedChestIds.includes(gift.id);

      // Stepped dark canyon rock shelf beneath chest
      ctx.fillStyle = '#030812';
      ctx.fillRect(Math.round(cx - 38), Math.round(cy + 16), 76, 16);
      ctx.fillStyle = '#142540';
      ctx.fillRect(Math.round(cx - 32), Math.round(cy + 14), 64, 6);

      // Subtle white inner glow when popped in-world; rarity color after claimed
      const chestGlow = openedChestIds.includes(gift.id) ? gift.glowColor : '#FFFFFF';
      drawTreasureChest(ctx, cx, cy, width < 520 ? 3 : 4, isOpened, chestGlow, time, 1);

      ctx.font = "500 9.5px 'JetBrains Mono', monospace";
      ctx.textAlign = 'center';
      ctx.fillStyle = isOpened ? 'rgba(240, 244, 250, 0.86)' : 'rgba(148, 163, 184, 0.72)';
      ctx.fillText(`-${gift.depthMeters.toLocaleString()}m`, cx, Math.round(cy + 40));
    }
  }

  // Sinking Sequence: tier-specific effects, spotlight & notched pill
  if (sinkVisual) {
    const startDepth = sinkVisual.prevDepth;
    const targetDepth = sinkVisual.newDepth;
    const pillX = width * 0.5;
    const pillY = anchorY;
    const pillTierColor = TIERS[sinkVisual.tier].color;

    // Inner pool behind the pill (outer dramatic darkness runs on a GPU CSS overlay .sink-spotlight)
    if (sinkVisual.tier === 'deepCut') {
      const spotIn = Math.min(1, sinkVisual.elapsedSec / 0.15);
      const stamp = getGlowStamp('deepCutPool', [
        [0, 'rgba(98, 192, 240, 0.28)'],
        [0.42, 'rgba(42, 104, 154, 0.14)'],
        [1, 'rgba(0, 0, 0, 0)'],
      ]);
      if (stamp) {
        const size = Math.min(width, height) * 0.52;
        ctx.save();
        ctx.globalAlpha = spotIn;
        ctx.drawImage(stamp, pillX - size / 2, pillY - 12 - size / 2, size, size);
        ctx.restore();
      }
    } else if (sinkVisual.tier === 'beebillion') {
      const spotIn = Math.min(1, sinkVisual.elapsedSec / 0.15);
      const stamp = getGlowStamp('beebillionPool', [
        [0, 'rgba(255, 210, 74, 0.2)'],
        [0.45, 'rgba(255, 190, 60, 0.08)'],
        [1, 'rgba(0, 0, 0, 0)'],
      ]);
      if (stamp) {
        const size = Math.min(width, height) * 0.5;
        ctx.save();
        ctx.globalAlpha = spotIn;
        ctx.drawImage(stamp, pillX - size / 2, pillY - size / 2, size, size);
        ctx.restore();
      }
    } else {
      const stamp = getGlowStamp('normalPool', [
        [0, 'rgba(30, 56, 86, 0.18)'],
        [0.6, 'rgba(10, 20, 36, 0.08)'],
        [1, 'rgba(0, 0, 0, 0)'],
      ]);
      if (stamp) {
        const size = Math.min(width * 0.9, 900);
        ctx.drawImage(stamp, pillX - size / 2, pillY - size / 2, size, size);
      }
    }

    // Brief colored screen flash on submission for Too Clever (orange-brown) & Rare (red)
    if (sinkVisual.tier === 'tooClever' && sinkVisual.elapsedSec < 0.44) {
      const flashA = Math.max(0, 1 - sinkVisual.elapsedSec / 0.44) * 0.3;
      ctx.fillStyle = `rgba(232, 145, 58, ${flashA})`;
      ctx.fillRect(0, 0, width, height);
    } else if (sinkVisual.tier === 'rare' && sinkVisual.elapsedSec < 0.44) {
      const flashA = Math.max(0, 1 - sinkVisual.elapsedSec / 0.44) * 0.3;
      ctx.fillStyle = `rgba(240, 78, 110, ${flashA})`;
      ctx.fillRect(0, 0, width, height);
    }

    // Fading ghost of previous prompt card scrolling upward as the answer drops out
    if (sinkVisual.progress < 0.72) {
      const ghostAlpha = Math.max(0, 1 - sinkVisual.progress / 0.72) * 0.48;
      const ghostY = depthToY(startDepth) - 96;
      if (ghostY > startY - 120 && ghostY < height) {
        const gw = Math.min(480, width - 80);
        const gx = Math.round(width * 0.5 - gw / 2);
        ctx.save();
        ctx.globalAlpha = ghostAlpha;
        ctx.fillStyle = 'rgba(16, 25, 42, 0.82)';
        ctx.fillRect(gx, Math.round(ghostY - 56), gw, 112);
        ctx.fillStyle = '#F04E6E';
        ctx.font = "500 10px 'JetBrains Mono', monospace";
        ctx.textAlign = 'left';
        ctx.fillText(`PROMPT ${sinkVisual.promptNumber}`, gx + 24, Math.round(ghostY - 30));
        ctx.fillStyle = '#CBD5E1';
        ctx.font = "400 24px 'VT323', monospace";
        const snippet =
          sinkVisual.promptText.length > 42
            ? `${sinkVisual.promptText.slice(0, 40)}…`
            : sinkVisual.promptText;
        ctx.fillText(snippet, gx + 24, Math.round(ghostY + 4));
        ctx.restore();
      }
    }

    // Horizontal dashed rarity threshold lines
    ctx.save();
    ctx.setLineDash([5, 6]);
    for (const tier of ANSWER_TIERS) {
      const lineDepth = startDepth + tier.depthMeters;
      if (lineDepth > targetDepth + 150) continue;
      const ly = Math.round(depthToY(lineDepth));
      const isCrossed = sinkVisual.currentDepth >= lineDepth;
      if (ly < startY || ly > height) continue;

      ctx.strokeStyle = isCrossed ? hexToRgba(tier.color, 0.72) : hexToRgba(tier.color, 0.25);
      ctx.lineWidth = isCrossed ? 1.6 : 1;
      ctx.beginPath();
      ctx.moveTo(86, ly);
      ctx.lineTo(width - 96, ly);
      ctx.stroke();

      if (ly >= 104) {
        ctx.setLineDash([]);
        ctx.font = "500 10px 'JetBrains Mono', monospace";
        ctx.textAlign = 'right';
        ctx.fillStyle = isCrossed ? tier.color : hexToRgba(tier.color, 0.55);
        ctx.fillText(`${tier.shortLabel} · ${tier.points}`, width - 102, ly - 9);
        ctx.setLineDash([5, 6]);
      }
    }
    ctx.restore();

    // Rare: occasional dark-red puffs of smoke ascending behind the descending pill
    if (sinkVisual.tier === 'rare') {
      const puffTimes = [0.08, 0.48, 0.9, 1.32, 1.76, 2.2];
      for (let i = 0; i < puffTimes.length; i++) {
        const age = sinkVisual.elapsedSec - puffTimes[i];
        if (age < 0 || age > 1.15) continue;
        const life = age / 1.15;
        const side = i % 2 === 0 ? -1 : 1;
        const px = pillX + side * (16 + (i % 3) * 18) + Math.sin(age * 3.1 + i) * 12;
        const py = pillY - 24 - age * 215;
        const r = 14 + life * 34;
        const a = Math.sin(Math.min(1, life) * Math.PI) * 0.42;
        const sg = ctx.createRadialGradient(px, py, r * 0.12, px, py, r);
        sg.addColorStop(0, `rgba(170, 22, 42, ${a})`);
        sg.addColorStop(0.55, `rgba(210, 42, 68, ${a * 0.52})`);
        sg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Too Clever: fast blue pixel fish darting diagonally along two crossing X paths (no visible line)
    if (sinkVisual.tier === 'tooClever') {
      const diagLen = Math.hypot(width, height);
      const angleBR = Math.atan2(height, width);
      const angleBL = -Math.atan2(height, width);
      const fishCount = 7;

      for (let stream = 0; stream < 2; stream++) {
        const goRight = stream === 0;
        const rot = goRight ? angleBR : angleBL;
        for (let i = 0; i < fishCount; i++) {
          const startAt = 0.04 + i * 0.075 + stream * 0.03;
          const dur = 0.62;
          const p = (sinkVisual.elapsedSec - startAt) / dur;
          if (p < -0.05 || p > 1.12) continue;

          // Perpendicular school spread around the diagonal
          const spread = ((i % 3) - 1) * 34 + (i % 2 === 0 ? -12 : 12);
          const nx = -height / diagLen;
          const ny = width / diagLen;
          const baseX = goRight ? p * width : (1 - p) * width;
          const baseY = p * height;
          const fx = baseX + nx * spread;
          const fy = baseY + ny * spread;

          // Short fading cyan motion trail behind each fish
          const tailDist = 64;
          const tx = fx - ((goRight ? width : -width) / diagLen) * tailDist;
          const ty = fy - (height / diagLen) * tailDist;
          const tg = ctx.createLinearGradient(tx, ty, fx, fy);
          tg.addColorStop(0, 'rgba(82, 212, 238, 0)');
          tg.addColorStop(1, 'rgba(130, 224, 248, 0.42)');
          ctx.strokeStyle = tg;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(fx, fy);
          ctx.stroke();

          drawSchoolerFishSprite(ctx, fx, fy, 2.8, !goRight, rot, 0.96);
        }
      }
    }

    // Rising hollow bubble stream & sparkling dust tinted to final tier color (consistent speed across all tiers)
    for (let i = 0; i < 16; i++) {
      const by = pillY - 26 - ((i * 15 + time * 110) % 130);
      const bx = pillX + Math.sin(time * 4.5 + i * 1.4) * (8 + (i % 5) * 4);
      if (i % 3 === 0) {
        ctx.fillStyle = hexToRgba(pillTierColor, 0.85);
        ctx.fillRect(Math.round(bx), Math.round(by), 3, 3);
      } else {
        ctx.strokeStyle = 'rgba(220, 240, 255, 0.58)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(bx, by, 2 + (i % 3), 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Plankton: slow continuous buoy-like wobble in place (no horizontal sway)
    // Schooler: rapid fish-swim wiggle with integrated ease-in-out speed curve (faster mid-dive, slows at end)
    // Other tiers: subtle damped swim wiggle
    let wiggleAngle: number;
    if (sinkVisual.tier === 'plankton') {
      wiggleAngle = Math.sin(sinkVisual.elapsedSec * 2.6) * 0.26;
    } else if (sinkVisual.tier === 'schooler') {
      const u = Math.min(1, sinkVisual.progress);
      const travel = Math.max(0.01, sinkVisual.travelSec);
      const wMin = 4;
      const wMax = 34;
      const sinPi = Math.sin(Math.PI * u);
      const burst = sinPi * sinPi * sinPi * sinPi; // Tight bell curve: brief rapid burst mid-dive
      const integral =
        (3 / 8) * u -
        Math.sin(2 * Math.PI * u) / (4 * Math.PI) +
        Math.sin(4 * Math.PI * u) / (32 * Math.PI);
      const travelPhase = travel * (wMin * u + (wMax - wMin) * integral);
      const lingerPhase = Math.max(0, sinkVisual.elapsedSec - travel) * wMin;
      const amp = 0.03 + burst * 0.065;
      wiggleAngle = Math.sin(travelPhase + lingerPhase) * amp;
    } else {
      wiggleAngle = Math.sin(sinkVisual.elapsedSec * 3.8) * 0.08;
    }

    // Gentle vertical bob throughout the descent and linger (starts at 0 for no jump)
    const bobY = Math.sin(sinkVisual.elapsedSec * 2.0) * 5;

    // Pixel-notched dark answer pill colored immediately with known final tier
    drawNotchedAnswerPill(
      ctx,
      pillX,
      pillY + bobY,
      `"${sinkVisual.canonicalAnswer.toUpperCase()}" ▼`,
      pillTierColor,
      wiggleAngle
    );

    // Schooler: smaller cyan fish rendered ABOVE the descending prompt pill
    if (sinkVisual.tier === 'schooler') {
      const schoolFish = [
        { ox: -124, oy: -40, s: 1.55 },
        { ox: -108, oy: 12, s: 1.7 },
        { ox: 106, oy: -34, s: 1.5 },
        { ox: 122, oy: 16, s: 1.65 },
        { ox: -52, oy: 22, s: 1.65 },
        { ox: 44, oy: 20, s: 1.55 },
        { ox: 88, oy: 4, s: 1.5 },
      ];
      const enter = Math.min(1, sinkVisual.elapsedSec / 0.28);
      const slide = 1 - Math.pow(1 - enter, 2.4);
      const alpha = enter * (sinkVisual.landed ? 0.92 : 1);
      for (let i = 0; i < schoolFish.length; i++) {
        const f = schoolFish[i];
        const spreadFactor = 1.35 - slide * 0.35;
        const fx = pillX + f.ox * spreadFactor + Math.sin(time * 2.8 + i * 1.3) * 8;
        const fy = pillY + f.oy + Math.cos(time * 3.6 + i * 1.7) * 7;
        const tilt = Math.sin(time * 3.8 + i) * 0.08;
        drawSchoolerFishSprite(ctx, fx, fy, f.s, false, tilt, alpha);
      }
    }
  }

  // Persistent smoothly-floating krill drawn above water/spotlight so it never teleports
  if (showKrill) {
    // Swim trail bubbles emitted during krill movement
    for (const tb of krillState.trailBubbles) {
      ctx.strokeStyle = `rgba(210, 234, 250, ${tb.alpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(tb.x, tb.y, tb.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    const px = width < 520 ? 2.6 : 3.2;
    ctx.save();
    if (titleMode && krillState.y > waterY) {
      ctx.globalAlpha = 0.65;
    }
    drawKrill(
      ctx,
      krillState.x,
      krillState.y,
      px,
      krillState.isGolden,
      time,
      true,
      krillState.flipX
    );
    ctx.restore();
  }
}
