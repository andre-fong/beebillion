import { TierId } from '../data/tiers';

/**
 * 1:1 Krillion.io pixel-art sprites & procedural creature renderers.
 * All matrices render cleanly onto integer pixel coordinates.
 */

export function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function drawPixelMatrix(
  ctx: CanvasRenderingContext2D,
  matrix: string[],
  palette: Record<string, string>,
  cx: number,
  cy: number,
  pixelSize: number,
  flipX = false
): void {
  const rows = matrix.length;
  const cols = matrix[0]?.length ?? 0;
  const startX = Math.round(cx - (cols * pixelSize) / 2);
  const startY = Math.round(cy - (rows * pixelSize) / 2);

  for (let r = 0; r < rows; r++) {
    const row = matrix[r];
    for (let c = 0; c < row.length; c++) {
      const ch = row[c];
      if (ch === '.' || ch === ' ') continue;
      const color = palette[ch];
      if (!color) continue;
      const drawCol = flipX ? cols - 1 - c : c;
      ctx.fillStyle = color;
      ctx.fillRect(
        Math.round(startX + drawCol * pixelSize),
        Math.round(startY + r * pixelSize),
        Math.ceil(pixelSize),
        Math.ceil(pixelSize)
      );
    }
  }
}

/**
 * Faithful 1:1 Krillion C-curled shrimp/krill body facing left
 * with graceful curved antennae drawn smoothly in crisp stepped pixels.
 * H = bright dorsal highlight, B = main body, M = midtone, D = dark segment/edge,
 * E = eye, L = delicate curled legs/tail fin.
 */
const KRILL_BODY_MATRIX = [
  '.....HHHHHH......',
  '...HHBBBBBBHH....',
  '..HBBEMMMMBBBH...',
  '..BBBMMMMMMMBBD..',
  '.LLL........BBBD.',
  '..LL.........BBD.',
  '.............BMD.',
  '............HMBD.',
  '...........HMBD..',
  '..........HMBD...',
  '........HHMBD....',
  '....DDHHBMBD.....',
  '..LLDDMMMBD......',
  '.LLLLDDDD........',
];

const KRILL_CORAL_PALETTE: Record<string, string> = {
  H: '#FFC2CE',
  B: '#FF5C7C',
  M: '#F03D62',
  D: '#B01E3F',
  L: '#FF9BB0',
  E: '#0A0F1A',
};

const KRILL_GOLD_PALETTE: Record<string, string> = {
  H: '#FFF8CE',
  B: '#FFD24A',
  M: '#F59E0B',
  D: '#B45309',
  L: '#FDE68A',
  E: '#1F1202',
};

export function drawKrill(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  pixelSize: number,
  isGolden: boolean,
  time: number,
  showLargeHalo = true,
  flipX = false
): void {
  const pulse = 1 + Math.sin(time * 4.2) * 0.08;
  const bobY = Math.sin(time * 3.6) * (pixelSize * 0.85);
  const cy = y + bobY;

  // Radial bioluminescent halo matching 10.50.07 PM / 10.54.11 PM / 10.55.50 PM
  if (showLargeHalo) {
    const outerR = pixelSize * (isGolden ? 20 : 12) * pulse;
    const innerColor = isGolden ? 'rgba(255, 224, 118, 0.5)' : 'rgba(255, 75, 110, 0.48)';
    const midColor = isGolden ? 'rgba(245, 168, 40, 0.18)' : 'rgba(240, 61, 98, 0.14)';
    const grad = ctx.createRadialGradient(x, cy, pixelSize * 1.2, x, cy, outerR);
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.45, midColor);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, cy, outerR, 0, Math.PI * 2);
    ctx.fill();
  }

  // Two long gracefully sweeping antennae curving up and back from the head
  const dir = flipX ? -1 : 1;
  const antColor = isGolden ? '#FDE68A' : '#FF8FA6';
  const antColor2 = isGolden ? '#FBBF24' : '#FF5C7C';
  const sway = Math.sin(time * 4.8) * pixelSize * 0.9;

  ctx.save();
  ctx.lineWidth = Math.max(1.2, pixelSize * 0.55);
  ctx.lineCap = 'square';

  // Upper long antenna
  ctx.strokeStyle = antColor;
  ctx.beginPath();
  ctx.moveTo(x - dir * pixelSize * 4.2, cy - pixelSize * 4.2);
  ctx.quadraticCurveTo(
    x - dir * pixelSize * 2.5,
    cy - pixelSize * 12.2 + sway,
    x + dir * pixelSize * 7.8,
    cy - pixelSize * 9.8 + sway * 1.3
  );
  ctx.stroke();

  // Lower sweeping antenna
  ctx.strokeStyle = antColor2;
  ctx.beginPath();
  ctx.moveTo(x - dir * pixelSize * 5.2, cy - pixelSize * 3.0);
  ctx.quadraticCurveTo(
    x - dir * pixelSize * 4.2,
    cy - pixelSize * 8.6 - sway * 0.6,
    x + dir * pixelSize * 5.0,
    cy - pixelSize * 7.2 - sway * 0.8
  );
  ctx.stroke();
  ctx.restore();

  // Main segmented C-curved body
  const palette = isGolden ? KRILL_GOLD_PALETTE : KRILL_CORAL_PALETTE;
  drawPixelMatrix(ctx, KRILL_BODY_MATRIX, palette, x, cy, pixelSize, flipX);

  // Subtle curved fan tail shimmer
  ctx.fillStyle = isGolden ? 'rgba(255, 248, 206, 0.8)' : 'rgba(255, 194, 206, 0.8)';
  ctx.fillRect(
    Math.round(x - dir * pixelSize * 7.2),
    Math.round(cy + pixelSize * 5.4),
    Math.ceil(pixelSize * 1.4),
    Math.ceil(pixelSize * 0.8)
  );
}

/**
 * Exact 1:1 Krillion dark silhouette research trawler facing right
 * with pale cutout cabin windows and waving coral-pink flag pointing left.
 */
const TRAWLER_MATRIX = [
  '.....FFFFF..M........',
  '......FFFF..M........',
  '.......FFF..M........',
  '............M........',
  '..........MMMMM......',
  '..........M...MM.....',
  '........MMMMMMMMM....',
  '........M.M.M.M.MM...',
  '....MMMMMMMMMMMMMMM..',
  '.MMMMMMMMMMMMMMMMMMMM',
  '..MMMMMMMMMMMMMMMMMM.',
  '...MMMMMMMMMMMMMMMM..',
];

export function drawKrillionShip(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  pixelSize: number,
  time: number
): void {
  const wave = Math.sin(time * 5.2) > 0;
  drawPixelMatrix(
    ctx,
    TRAWLER_MATRIX,
    {
      M: '#101B2C',
      F: wave ? '#F04E6E' : '#E03D5D',
    },
    x,
    y,
    pixelSize
  );

  // Tiny flag pole extending up from deckhouse
  ctx.fillStyle = '#101B2C';
  ctx.fillRect(
    Math.round(x - pixelSize * 0.5),
    Math.round(y - pixelSize * 6.5),
    Math.max(2, Math.round(pixelSize * 0.7)),
    pixelSize * 3.8
  );
}

/** Underwater pixel fish silhouette (exact Krillion oval body + wedge tail) */
const SILHOUETTE_FISH_MATRIX = [
  '..BBBB..T',
  '.BBBBBBBT',
  'BBBBBBBBB',
  '.BBBBBBBT',
  '..BBBB..T',
];

export function drawSilhouetteFish(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  pixelSize: number,
  color: string,
  flipX: boolean
): void {
  drawPixelMatrix(ctx, SILHOUETTE_FISH_MATRIX, { B: color, T: color }, x, y, pixelSize, flipX);
}

/** Underwater pixel jellyfish silhouette with gentle trailing tentacles */
export function drawPixelJellyfish(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  pixelSize: number,
  color: string,
  time: number
): void {
  const pulse = Math.sin(time * 2.6 + x * 0.03);
  const bellW = pixelSize * (pulse > 0 ? 6 : 5);
  ctx.fillStyle = hexToRgba(color, 0.28);
  ctx.fillRect(Math.round(x - bellW / 2), Math.round(y - pixelSize * 2), bellW, pixelSize * 2);
  ctx.fillStyle = hexToRgba(color, 0.55);
  ctx.fillRect(Math.round(x - bellW / 2 + pixelSize), Math.round(y - pixelSize * 3), bellW - pixelSize * 2, pixelSize);

  ctx.fillStyle = hexToRgba(color, 0.34);
  for (let i = -1; i <= 1; i++) {
    const sway = Math.round(Math.sin(time * 3.5 + i * 1.4) * pixelSize * 0.9);
    ctx.fillRect(Math.round(x + i * pixelSize * 1.8), Math.round(y), Math.max(1.5, pixelSize * 0.6), pixelSize * 3);
    ctx.fillRect(Math.round(x + i * pixelSize * 1.8 + sway * 0.6), Math.round(y + pixelSize * 3), Math.max(1.5, pixelSize * 0.5), pixelSize * 2.5);
  }
}

/** Deep-sea pixel anglerfish (used in RevealPanel, EndSummary & ambient abyss) */
const ANGLER_MATRIX = [
  '.........GG..',
  '........G..G.',
  '.......G...WW',
  '...DDDDDD..WW',
  '..DBBBBBBD...',
  '.DBBBEBBBBBD.',
  'TDBBBBBWBBWBD',
  'TDBBBBWWWWWBD',
  '.DBBBBBBBBBBD',
  '..DDDDDDDDDD.',
];

/** Rare pixel coral sprig */
const CORAL_MATRIX = [
  '.HH....HH.',
  '.BB.HH.BB.',
  '.BB.BB.BB.',
  '..BBBBBB..',
  '.HBBBBB...',
  '.BBBBBB...',
  '...BBBB...',
  '...BBBB...',
  '..DDDDDD..',
];

/** Schooler pixel fish */
const SCHOOLER_FISH_MATRIX = [
  '....HHHH....',
  '..HHBBBBHH..',
  'TTBBBBBEBBBH',
  'TTBBBBBBBBBH',
  '..LLBBBBLL..',
  '....LLLL....',
];

/**
 * Shared Krillion-accurate tier creature renderer used across RevealPanel,
 * Dive Log, The Bearing, and The Catch.
 */
export function drawTierCreature(
  ctx: CanvasRenderingContext2D,
  tier: TierId,
  cx: number,
  cy: number,
  scale: number,
  time: number
): void {
  if (tier === 'beebillion') {
    drawKrill(ctx, cx, cy + scale * 0.4, scale * 0.92, true, time, scale >= 2.2);
    return;
  }

  if (tier === 'deepCut') {
    if (scale >= 2.2) {
      const lureX = cx + scale * 5.2;
      const lureY = cy - scale * 2.2;
      const g = ctx.createRadialGradient(lureX, lureY, scale * 0.5, lureX, lureY, scale * 10);
      g.addColorStop(0, 'rgba(180, 150, 255, 0.72)');
      g.addColorStop(0.5, 'rgba(157, 130, 255, 0.25)');
      g.addColorStop(1, 'rgba(157, 130, 255, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(lureX, lureY, scale * 10, 0, Math.PI * 2);
      ctx.fill();
    }
    drawPixelMatrix(
      ctx,
      ANGLER_MATRIX,
      {
        D: '#252B4A',
        B: '#4C5180',
        E: '#E9D5FF',
        W: '#F8FAFC',
        T: '#31375C',
        G: '#A78BFA',
      },
      cx,
      cy,
      scale
    );
    return;
  }

  if (tier === 'rare') {
    if (scale >= 2.2) {
      const g = ctx.createRadialGradient(cx, cy, scale, cx, cy, scale * 11);
      g.addColorStop(0, 'rgba(240, 78, 110, 0.48)');
      g.addColorStop(1, 'rgba(240, 78, 110, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 11, 0, Math.PI * 2);
      ctx.fill();
    }
    drawPixelMatrix(
      ctx,
      CORAL_MATRIX,
      {
        H: '#FFA8BA',
        B: '#F04E6E',
        D: '#9E1F3D',
      },
      cx,
      cy,
      scale
    );
    return;
  }

  if (tier === 'schooler') {
    if (scale >= 2.2) {
      const g = ctx.createRadialGradient(cx, cy, scale, cx, cy, scale * 10);
      g.addColorStop(0, 'rgba(82, 212, 238, 0.46)');
      g.addColorStop(1, 'rgba(82, 212, 238, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 10, 0, Math.PI * 2);
      ctx.fill();
    }
    drawPixelMatrix(
      ctx,
      SCHOOLER_FISH_MATRIX,
      {
        H: '#A5F3FC',
        B: '#52D4EE',
        L: '#22A8C9',
        T: '#0EA5E9',
        E: '#0F172A',
      },
      cx,
      cy,
      scale
    );
    return;
  }

  if (tier === 'tooClever') {
    if (scale >= 2.2) {
      const g = ctx.createRadialGradient(cx, cy, scale, cx, cy, scale * 10);
      g.addColorStop(0, 'rgba(74, 222, 128, 0.50)');
      g.addColorStop(1, 'rgba(74, 222, 128, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 10, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#4ADE80';
    ctx.fillRect(Math.round(cx - scale), Math.round(cy - scale * 4.5), Math.ceil(scale * 2), Math.ceil(scale * 9));
    ctx.fillRect(Math.round(cx - scale * 4.5), Math.round(cy - scale), Math.ceil(scale * 9), Math.ceil(scale * 2));
    ctx.fillStyle = '#BBF7D0';
    ctx.fillRect(Math.round(cx - scale * 1.6), Math.round(cy - scale * 1.6), Math.ceil(scale * 3.2), Math.ceil(scale * 3.2));
    return;
  }

  if (tier === 'plankton') {
    // Glossy translucent blue-white bubble cluster matching 10.54.11 PM!
    const drawBubble = (bx: number, by: number, r: number) => {
      const bg = ctx.createRadialGradient(bx - r * 0.3, by - r * 0.35, r * 0.1, bx, by, r);
      bg.addColorStop(0, 'rgba(240, 249, 255, 0.92)');
      bg.addColorStop(0.5, 'rgba(148, 197, 232, 0.42)');
      bg.addColorStop(1, 'rgba(71, 107, 148, 0.25)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(bx, by, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(210, 232, 250, 0.72)';
      ctx.lineWidth = Math.max(1, scale * 0.35);
      ctx.stroke();

      // Glossy highlight dot
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.beginPath();
      ctx.arc(bx - r * 0.32, by - r * 0.32, Math.max(1.2, r * 0.24), 0, Math.PI * 2);
      ctx.fill();
    };

    const bob = Math.sin(time * 2.8) * scale * 0.5;
    drawBubble(cx, cy - scale * 1.2 + bob, scale * 3.8);
    drawBubble(cx + scale * 3.6, cy + scale * 2.1 - bob * 0.6, scale * 1.8);
    drawBubble(cx - scale * 3.0, cy + scale * 2.8 + bob * 0.5, scale * 1.2);
    return;
  }

  // Miss: subtle dashed ring matching 10.55.50 PM
  ctx.save();
  ctx.strokeStyle = 'rgba(123, 146, 170, 0.55)';
  ctx.setLineDash([Math.max(2, scale), Math.max(2, scale)]);
  ctx.lineWidth = Math.max(1.2, scale * 0.5);
  ctx.beginPath();
  ctx.arc(cx, cy, scale * 3.4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

/**
 * Pixel-art underwater treasure chest (closed & open states).
 * Uses subtle white inner glow in-world, or Rare/Epic/Legendary color in modal.
 */
const CHEST_CLOSED_MATRIX = [
  '..YYYYYYYYYY..',
  '.YBBBBBBBBBBY.',
  'YBBWWWWWWWWBBY',
  'YBBBBBBBBBBBBY',
  'YYYYYYGGYYYYYY',
  'YDDDDDGGDDDDDY',
  'YDDDDDDDDDDDDY',
  'YDDDDDDDDDDDDY',
  '.YYYYYYYYYYYY.',
];

const CHEST_OPEN_LID_MATRIX = [
  '.YYYYYYYYYYYY.',
  'YBBBBBBBBBBBBY',
  'YBBBBBBBBBBBBY',
  '.YYYYYYYYYYYY.',
];

const CHEST_OPEN_BASE_MATRIX = [
  'YMMMMMMMMMMMMY',
  'YGGGGGGGGGGGGY',
  'YDDDDDGGDDDDDY',
  'YDDDDDDDDDDDDY',
  'YDDDDDDDDDDDDY',
  '.YYYYYYYYYYYY.',
];

export function drawTreasureChest(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  pixelSize: number,
  isOpen: boolean,
  glowColor: string,
  time: number,
  openProgress = 1
): void {
  const pulse = 0.8 + Math.sin(time * 3.8) * 0.2;

  if (isOpen) {
    const glowR = pixelSize * 12 * Math.max(0.5, openProgress) * pulse;
    const g = ctx.createRadialGradient(
      cx,
      cy - pixelSize * 1.5,
      pixelSize * 0.8,
      cx,
      cy - pixelSize * 1.5,
      glowR
    );
    g.addColorStop(0, glowColor);
    g.addColorStop(0.45, hexToRgba(glowColor, 0.36));
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy - pixelSize * 1.5, glowR, 0, Math.PI * 2);
    ctx.fill();

    const palette: Record<string, string> = {
      Y: '#D97706',
      B: '#92400E',
      D: '#78350F',
      G: '#FBBF24',
      M: glowColor,
    };

    const lidLift = Math.round(pixelSize * (3.8 + openProgress * 1.4));
    drawPixelMatrix(ctx, CHEST_OPEN_LID_MATRIX, palette, cx, cy - lidLift, pixelSize);

    ctx.fillStyle = glowColor;
    ctx.globalAlpha = 0.85 * Math.min(1, openProgress);
    ctx.fillRect(
      Math.round(cx - pixelSize * 6),
      Math.round(cy - pixelSize * 3.1),
      pixelSize * 12,
      pixelSize * 2.2
    );
    ctx.globalAlpha = 1;

    drawPixelMatrix(ctx, CHEST_OPEN_BASE_MATRIX, palette, cx, cy + pixelSize * 1.1, pixelSize);

    for (let i = 0; i < 6; i++) {
      const phase = (time * 0.9 + i * 0.19) % 1;
      const sx = cx + Math.sin(time * 2 + i * 1.7) * (pixelSize * 4.5);
      const sy = cy - pixelSize * 2.5 - phase * (pixelSize * 10);
      ctx.globalAlpha = (1 - phase) * 0.95;
      ctx.fillStyle = i % 2 === 0 ? '#FFFFFF' : glowColor;
      const sz = Math.max(2, Math.round(pixelSize * 0.85));
      ctx.fillRect(Math.round(sx), Math.round(sy), sz, sz);
    }
    ctx.globalAlpha = 1;
  } else {
    const auraR = pixelSize * 8.5 * pulse;
    const g = ctx.createRadialGradient(cx, cy, pixelSize, cx, cy, auraR);
    g.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
    g.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, auraR, 0, Math.PI * 2);
    ctx.fill();

    drawPixelMatrix(
      ctx,
      CHEST_CLOSED_MATRIX,
      {
        Y: '#D97706',
        B: '#92400E',
        W: '#FDE68A',
        D: '#78350F',
        G: '#FBBF24',
      },
      cx,
      cy,
      pixelSize
    );
  }
}
