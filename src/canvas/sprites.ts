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

/** Detailed Krillion-accurate deep-sea anglerfish (30x24, facing left) */
const ANGLER_MATRIX = [
  '......OOOOO...................',
  '....OOHMMMMOO.................',
  '...OHMO...OOMO................',
  '..OMO......OHMO...............',
  '..OLO.......OMOO....OOO.......',
  '..LLLW......OMOO...OMMMO......',
  '.LWWWWW...OOOMOOO.OMBBMMO..OO.',
  '.LWWWWL..OHMMBMMOOBMBBBMO.OMMO',
  '..LLLL..OHHHHBBBMMBMBBBMOOMBMO',
  '...LL..OHHHBBBBMBMBMBBBOOBBBMO',
  '......OHHBBOODBBMBMBMBBOOBBMMO',
  '.....OHHBBODTDBBMBMBMBBMBBBMMO',
  '....OHMBOODKKDBBMBMBMBMBBBBMMO',
  '....OMOKTKTKTKDBBMBMBMBMBBBMMO',
  '...OOKTKtKtKtKDBBMBMBBBOBBBMO.',
  '...OOKTKKKKKtKDBBMBMBBO.OBMMO.',
  '...OOKKKKKKKKKDBBMBMBBO..OOO..',
  '...OOKtKtKKKtKDBBMBBMOO.......',
  '..OOBTKtKTKTKTMBBMBBMO........',
  '..OOBBBBBBBBBBMBBMBMBMO.......',
  '...OOBBBBBBBBBMBBBMBBMO.......',
  '.....OOOBBBBBBBBBBMMMO........',
  '.........OOOOOOOMMMOO.........',
  '...............OOOO...........',
];

const ANGLER_PALETTE: Record<string, string> = {
  O: '#090E18',
  K: '#060A13',
  D: '#1C2B3B',
  B: '#2E4459',
  M: '#425D77',
  H: '#5D7D99',
  T: '#D4DCE6',
  t: '#8D9FB5',
  W: '#FFFFFF',
  L: '#DCEEFF',
};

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

const SCHOOLER_FISH_PALETTE: Record<string, string> = {
  H: '#A5F3FC',
  B: '#52D4EE',
  L: '#22A8C9',
  T: '#0EA5E9',
  E: '#0F172A',
};

/** Too Clever pixel fishhook with wriggling orange-brown worm bait */
const HOOK_WORM_MATRIX = [
  '....GGG....',
  '...G.D.G...',
  '....GGG....',
  '.....Y.....',
  '....wYW....',
  '.G..WwYW...',
  'GY...Y.wW..',
  '.Y...YWW...',
  '.Y...wWW...',
  '.Y...Y.w...',
  '.DYYYY.W...',
  '..DDD..r...',
];

const HOOK_WORM_PALETTE: Record<string, string> = {
  G: '#FDE68A',
  Y: '#D98E34',
  D: '#7A3E12',
  W: '#FFB05C',
  w: '#E07A2F',
  r: '#9E4218',
};

/** Draws a rotated/flipped Schooler blue pixel fish (used for school & X-crossing effects) */
export function drawSchoolerFishSprite(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  flipX = false,
  rotationRad = 0,
  alpha = 1
): void {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(Math.round(x), Math.round(y));
  if (rotationRad !== 0) ctx.rotate(rotationRad);
  drawPixelMatrix(ctx, SCHOOLER_FISH_MATRIX, SCHOOLER_FISH_PALETTE, 0, 0, scale, flipX);
  ctx.restore();
}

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
    const px = scale * 0.5;
    if (scale >= 2.2) {
      // Soft deep violet ambient halo behind the fish
      const bg = ctx.createRadialGradient(cx, cy, px * 2, cx, cy, px * 22);
      bg.addColorStop(0, 'rgba(130, 108, 224, 0.28)');
      bg.addColorStop(0.55, 'rgba(98, 82, 180, 0.12)');
      bg.addColorStop(1, 'rgba(98, 82, 180, 0)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(cx, cy, px * 22, 0, Math.PI * 2);
      ctx.fill();

      // Crisp cool white-blue glow centered on the hanging lure bulb (col ~3, row ~6.8)
      const lureX = cx - px * 12;
      const lureY = cy - px * 5.2;
      const lg = ctx.createRadialGradient(lureX, lureY, px * 0.5, lureX, lureY, px * 8.5);
      lg.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
      lg.addColorStop(0.4, 'rgba(210, 232, 255, 0.36)');
      lg.addColorStop(1, 'rgba(160, 185, 240, 0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(lureX, lureY, px * 8.5, 0, Math.PI * 2);
      ctx.fill();
    }
    drawPixelMatrix(ctx, ANGLER_MATRIX, ANGLER_PALETTE, cx, cy, px);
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
    drawPixelMatrix(ctx, SCHOOLER_FISH_MATRIX, SCHOOLER_FISH_PALETTE, cx, cy, scale);
    return;
  }

  if (tier === 'tooClever') {
    if (scale >= 2.2) {
      const g = ctx.createRadialGradient(cx, cy, scale, cx, cy, scale * 10);
      g.addColorStop(0, 'rgba(232, 145, 58, 0.48)');
      g.addColorStop(1, 'rgba(232, 145, 58, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 10, 0, Math.PI * 2);
      ctx.fill();
    }
    drawPixelMatrix(ctx, HOOK_WORM_MATRIX, HOOK_WORM_PALETTE, cx, cy, scale * 0.92);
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

function mixHex(hexA: string, hexB: string, t: number): string {
  const parse = (h: string): [number, number, number] => {
    const clean = h.replace('#', '');
    const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
    const n = parseInt(full, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const [r1, g1, b1] = parse(hexA);
  const [r2, g2, b2] = parse(hexB);
  const k = Math.max(0, Math.min(1, t));
  const r = Math.round(r1 + (r2 - r1) * k);
  const g = Math.round(g1 + (g2 - g1) * k);
  const b = Math.round(b1 + (b2 - b1) * k);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export type ChestCrackStage = 'shake' | 'crack1' | 'crack2' | 'crack3' | 'open';

const MODAL_CHEST_LID_MATRIX = [
  '..YYYYYYYYYYY..',
  '.YYWWWWGWWWWYY.',
  'YBBBBBBGBBBBBBY',
  'YDDDDDDGDDDDDDY',
  'YYYYYYHHHYYYYYY',
];

// 17-col tilted-back open lid: flares wider toward the viewer and angles inward
// at its bottom hinge edge so it unmistakably reads as swung open.
const MODAL_CHEST_OPEN_LID_MATRIX = [
  '.YYYYYYYYYYYYYYY.',
  'YYWWWWWWGWWWWWWYY',
  'YBBBBBBBGBBBBBBBY',
  '.YDDDDDDGDDDDDDY.',
  '..YYYYYYHYYYYYY..',
];

const MODAL_CHEST_BASE_MATRIX = [
  'YYYYYYHHHYYYYYY',
  'YYddddGGGddddYY',
  'YDDDDDGKGDDDDDY',
  'YdddddGGGdddddY',
  'YYDDDDDDDDDDDYY',
  'YYYYYYYYYYYYYYY',
];

const MODAL_CHEST_PALETTE: Record<string, string> = {
  Y: '#D4A138',
  H: '#F3C969',
  G: '#E5B447',
  K: '#261409',
  W: '#9B5A28',
  B: '#7A421C',
  D: '#5E3012',
  d: '#43200B',
};

function drawEllipticalGlow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  stops: [number, string][]
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  for (const [offset, color] of stops) {
    g.addColorStop(offset, color);
  }
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * High-detail modal chest renderer matching the reference lighting:
 * - Shake -> 3 progressive rarity-light cracks -> open pop
 * - Light originates strictly inside the chest opening (horizontal side wings +
 *   soft upward volumetric fan + glowing interior mouth + rising sparkles)
 * - ZERO circular glow bleeding below the bottom of the chest.
 */
export function drawModalChest(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  stage: ChestCrackStage,
  stageElapsed: number,
  totalTime: number,
  glowColor: string
): void {
  const p = 9;
  const cols = MODAL_CHEST_BASE_MATRIX[0].length; // 15
  const lidRows = MODAL_CHEST_LID_MATRIX.length; // 5
  const baseRows = MODAL_CHEST_BASE_MATRIX.length; // 6
  const chestW = cols * p; // 135
  const lidH = lidRows * p; // 45
  const baseH = baseRows * p; // 54

  const cx = Math.round(width / 2);
  const baseBottomY = height - 42; // 278 on 480x320
  const baseTopY = baseBottomY - baseH; // 224
  const lightTint = mixHex(glowColor, '#FFFFFF', 0.58);
  const paleTint = mixHex(glowColor, '#FFFFFF', 0.84);

  // Subtle grounded dark drop shadow directly beneath the chest (no colored glow!)
  drawEllipticalGlow(ctx, cx, baseBottomY + 6, chestW * 0.62, 11, [
    [0, 'rgba(0, 0, 0, 0.58)'],
    [0.6, 'rgba(0, 0, 0, 0.25)'],
    [1, 'rgba(0, 0, 0, 0)'],
  ]);

  // Shake & jolt physics synchronized with crack beats
  let shakeX = 0;
  let shakeY = 0;
  let shakeRot = 0;
  if (stage === 'shake') {
    const ramp = Math.min(1, stageElapsed / 0.9);
    const amp = 1.4 + ramp * 3.2;
    const wave = Math.sin(totalTime * (26 + ramp * 22));
    const micro = Math.cos(totalTime * 53);
    shakeX = wave * amp * 0.85;
    shakeY = Math.abs(micro) * ramp * -1.4;
    shakeRot = wave * (0.012 + ramp * 0.028);
  } else if (stage === 'crack1') {
    const jolt = Math.exp(-stageElapsed * 9);
    shakeX = Math.sin(totalTime * 58) * (2.0 + jolt * 6.5);
    shakeY = -jolt * 4.2 + Math.sin(totalTime * 41) * 0.8;
    shakeRot = Math.sin(totalTime * 49) * (0.016 + jolt * 0.055);
  } else if (stage === 'crack2') {
    const jolt = Math.exp(-stageElapsed * 8);
    shakeX = Math.sin(totalTime * 64) * (2.8 + jolt * 8.0);
    shakeY = -jolt * 5.2 + Math.sin(totalTime * 46) * 1.1;
    shakeRot = Math.sin(totalTime * 54) * (0.022 + jolt * 0.068);
  } else if (stage === 'crack3') {
    const build = Math.min(1, stageElapsed / 0.7);
    const jolt = Math.exp(-stageElapsed * 8);
    shakeX = Math.sin(totalTime * (68 + build * 24)) * (3.5 + build * 3.2 + jolt * 6.5);
    shakeY = -1.5 - build * 2.5 - jolt * 5.0;
    shakeRot = Math.sin(totalTime * (60 + build * 18)) * (0.028 + build * 0.03 + jolt * 0.05);
  } else {
    // Tiny settling rebound right as the lid pops open
    const popDecay = Math.exp(-stageElapsed * 10);
    shakeY = Math.sin(stageElapsed * 24) * popDecay * 3.5;
  }

  // Compute lid lift height
  let lidLift = 0;
  let openProgress = 0;
  let flashBoost = 0;
  if (stage === 'crack3') {
    const crackOpen = Math.min(1, stageElapsed / 0.55);
    lidLift = 3 + crackOpen * 4;
  } else if (stage === 'open') {
    openProgress = Math.min(1, stageElapsed / 0.34);
    // Ease-out back overshoot for snappy satisfying lid pop
    const c1 = 1.9;
    const c3 = c1 + 1;
    const u = openProgress - 1;
    const easedBack = 1 + c3 * u * u * u + c1 * u * u;
    const idleBob = Math.sin(totalTime * 2.2) * 1.4;
    lidLift = 7 + easedBack * 23 + (openProgress >= 1 ? idleBob : 0);
    flashBoost = Math.exp(-stageElapsed * 6.2);
  }

  const pulse = 0.94 + Math.sin(totalTime * 3.6) * 0.06;
  const mouthCenterY = baseTopY - Math.max(0, lidLift) * 0.45;
  const lidBottomY = baseTopY - lidLift;
  const lidTopY = lidBottomY - lidH;
  const leftX = Math.round(cx - chestW / 2);

  // Strict vertical clip preventing ANY bright glow from reaching the bottom of the chest
  const glowClipBottom = baseBottomY - p * 1.3;

  ctx.save();
  ctx.translate(cx, baseBottomY);
  ctx.rotate(shakeRot);
  ctx.translate(-cx + shakeX, -baseBottomY + shakeY);

  // -----------------------------------------------------------------
  // BACK VOLUMETRIC LIGHT (strictly above bottom of chest)
  // -----------------------------------------------------------------
  if (stage === 'crack1' || stage === 'crack2' || stage === 'crack3') {
    const crackStrength =
      stage === 'crack1'
        ? 0.24 + Math.exp(-stageElapsed * 6) * 0.14
        : stage === 'crack2'
          ? 0.42 + Math.exp(-stageElapsed * 6) * 0.16
          : 0.65 + Math.min(1, stageElapsed / 0.7) * 0.25;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, glowClipBottom);
    ctx.clip();

    if (stage === 'crack1') {
      drawEllipticalGlow(ctx, leftX + p * 3.5, baseTopY, 64, 18, [
        [0, hexToRgba(lightTint, crackStrength * 0.8)],
        [0.45, hexToRgba(glowColor, crackStrength * 0.4)],
        [1, 'rgba(0,0,0,0)'],
      ]);
    } else if (stage === 'crack2') {
      drawEllipticalGlow(ctx, cx, baseTopY, 128, 24, [
        [0, hexToRgba(glowColor, crackStrength * 0.48)],
        [0.5, hexToRgba(glowColor, crackStrength * 0.18)],
        [1, 'rgba(0,0,0,0)'],
      ]);
      drawEllipticalGlow(ctx, leftX + p * 3.5, baseTopY, 74, 20, [
        [0, hexToRgba(lightTint, crackStrength * 0.72)],
        [1, 'rgba(0,0,0,0)'],
      ]);
      drawEllipticalGlow(ctx, leftX + p * 11.5, baseTopY, 74, 20, [
        [0, hexToRgba(lightTint, crackStrength * 0.72)],
        [1, 'rgba(0,0,0,0)'],
      ]);
    } else {
      // Crack 3: horizontal side wings peeking out + soft upward leak
      drawEllipticalGlow(ctx, cx, mouthCenterY, 178 + flashBoost * 20, 32, [
        [0, hexToRgba(paleTint, 0.42 * crackStrength)],
        [0.35, hexToRgba(glowColor, 0.34 * crackStrength)],
        [0.75, hexToRgba(glowColor, 0.11 * crackStrength)],
        [1, 'rgba(0,0,0,0)'],
      ]);
      drawEllipticalGlow(ctx, cx, baseTopY - 26, 98, 52, [
        [0, hexToRgba(glowColor, 0.24 * crackStrength)],
        [1, 'rgba(0,0,0,0)'],
      ]);
    }

    ctx.restore();
  }

  if (stage === 'open') {
    const intensity = Math.min(1, openProgress * 1.4) * pulse;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, glowClipBottom);
    ctx.clip();

    // 1. Wide flat horizontal light wings spilling left & right from the mouth
    drawEllipticalGlow(ctx, cx, mouthCenterY + 2, 210 + flashBoost * 24, 38 + flashBoost * 8, [
      [0, hexToRgba(lightTint, Math.min(0.75, 0.56 * intensity + flashBoost * 0.22))],
      [0.34, hexToRgba(glowColor, Math.min(0.62, 0.42 * intensity + flashBoost * 0.18))],
      [0.68, hexToRgba(glowColor, 0.14 * intensity)],
      [1, 'rgba(0,0,0,0)'],
    ]);

    // Focused left & right flare wings just outside chest rim
    drawEllipticalGlow(ctx, leftX - 4, mouthCenterY + 4, 118 + flashBoost * 22, 26 + flashBoost * 8, [
      [0, hexToRgba(glowColor, 0.46 * intensity + flashBoost * 0.16)],
      [0.5, hexToRgba(glowColor, 0.16 * intensity)],
      [1, 'rgba(0,0,0,0)'],
    ]);
    drawEllipticalGlow(ctx, leftX + chestW + 4, mouthCenterY + 4, 118 + flashBoost * 22, 26 + flashBoost * 8, [
      [0, hexToRgba(glowColor, 0.46 * intensity + flashBoost * 0.16)],
      [0.5, hexToRgba(glowColor, 0.16 * intensity)],
      [1, 'rgba(0,0,0,0)'],
    ]);

    ctx.restore();

    // 2. Soft upward volumetric light fan strictly AT & ABOVE the base opening lip
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, baseTopY + 4);
    ctx.clip();

    // Wide soft upward mist rising past the lid
    drawEllipticalGlow(ctx, cx, mouthCenterY - 46, 134 + flashBoost * 26, 114 + flashBoost * 26, [
      [0, hexToRgba(lightTint, 0.36 * intensity + flashBoost * 0.2)],
      [0.42, hexToRgba(glowColor, 0.22 * intensity + flashBoost * 0.12)],
      [0.78, hexToRgba(glowColor, 0.06 * intensity)],
      [1, 'rgba(0,0,0,0)'],
    ]);

    // Stepped soft volumetric fan trapezoid radiating out from the opening mouth
    const fanLayers = [
      { topSpread: 96, topY: Math.max(10, lidTopY - 82), alpha: 0.16 },
      { topSpread: 78, topY: Math.max(20, lidTopY - 52), alpha: 0.24 },
      { topSpread: 64, topY: Math.max(30, lidTopY - 22), alpha: 0.3 },
    ];
    for (const fl of fanLayers) {
      const fanGrad = ctx.createLinearGradient(0, baseTopY + 2, 0, fl.topY);
      fanGrad.addColorStop(0, hexToRgba(paleTint, fl.alpha * intensity + flashBoost * 0.12));
      fanGrad.addColorStop(0.45, hexToRgba(glowColor, fl.alpha * 0.58 * intensity));
      fanGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = fanGrad;
      ctx.beginPath();
      ctx.moveTo(leftX + p, baseTopY + 2);
      ctx.lineTo(leftX + chestW - p, baseTopY + 2);
      ctx.lineTo(cx + fl.topSpread, fl.topY);
      ctx.lineTo(cx - fl.topSpread, fl.topY);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }

  // -----------------------------------------------------------------
  // OPEN CAVITY INTERIOR (angled brass hinge rails + molten glowing interior)
  // -----------------------------------------------------------------
  if (stage === 'open' || (stage === 'crack3' && lidLift > 1)) {
    const gapTop = lidBottomY - 2;
    const gapBottom = baseTopY + 3;
    const topOuterHalf = stage === 'open' ? p * 6.5 : p * 7.5;
    const botOuterHalf = p * 7.5;
    const topInnerHalf = topOuterHalf - p * 0.9;
    const botInnerHalf = botOuterHalf - p * 0.9;

    // Angled dark recessed frame connecting narrower hinge edge out to base top corners
    ctx.fillStyle = '#3B1E0B';
    ctx.beginPath();
    ctx.moveTo(cx - botOuterHalf + 2, gapBottom);
    ctx.lineTo(cx - topOuterHalf + 2, gapTop);
    ctx.lineTo(cx + topOuterHalf - 2, gapTop);
    ctx.lineTo(cx + botOuterHalf - 2, gapBottom);
    ctx.closePath();
    ctx.fill();

    // Inner glowing cavity wall clipped cleanly to the angled opening trapezoid
    const cavityGrad = ctx.createLinearGradient(0, gapBottom, 0, gapTop);
    cavityGrad.addColorStop(0, '#FFFFFF');
    cavityGrad.addColorStop(0.28, paleTint);
    cavityGrad.addColorStop(0.62, hexToRgba(glowColor, stage === 'open' ? 0.94 : 0.85));
    cavityGrad.addColorStop(1, hexToRgba(mixHex(glowColor, '#12081A', 0.45), 0.95));
    ctx.fillStyle = cavityGrad;
    ctx.beginPath();
    ctx.moveTo(cx - botInnerHalf, gapBottom);
    ctx.lineTo(cx - topInnerHalf, gapTop);
    ctx.lineTo(cx + topInnerHalf, gapTop);
    ctx.lineTo(cx + botInnerHalf, gapBottom);
    ctx.closePath();
    ctx.fill();

    // Angled brass side hinge rails framing the light cavity (matches reference perspective!)
    if (stage === 'open') {
      ctx.fillStyle = '#B88424';
      ctx.beginPath();
      ctx.moveTo(cx - botOuterHalf + 2, gapBottom);
      ctx.lineTo(cx - topOuterHalf + 2, gapTop);
      ctx.lineTo(cx - topInnerHalf, gapTop);
      ctx.lineTo(cx - botInnerHalf, gapBottom);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(cx + botOuterHalf - 2, gapBottom);
      ctx.lineTo(cx + topOuterHalf - 2, gapTop);
      ctx.lineTo(cx + topInnerHalf, gapTop);
      ctx.lineTo(cx + botInnerHalf, gapBottom);
      ctx.closePath();
      ctx.fill();

      // Inner lit edge of angled brass side rails
      ctx.strokeStyle = hexToRgba(paleTint, 0.72);
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - botInnerHalf + 1, gapBottom);
      ctx.lineTo(cx - topInnerHalf + 1, gapTop);
      ctx.moveTo(cx + botInnerHalf - 1, gapBottom);
      ctx.lineTo(cx + topInnerHalf - 1, gapTop);
      ctx.stroke();

      // Perspective glowing top plane of the chest interior mouth (right above base rim)
      const rimDepth = Math.min(13, Math.max(4, lidLift * 0.4));
      const mouthGrad = ctx.createLinearGradient(0, baseTopY + 1, 0, baseTopY - rimDepth);
      mouthGrad.addColorStop(0, '#FFFFFF');
      mouthGrad.addColorStop(0.5, paleTint);
      mouthGrad.addColorStop(1, hexToRgba(glowColor, 0.35));
      ctx.fillStyle = mouthGrad;
      ctx.beginPath();
      ctx.moveTo(cx - botInnerHalf + 2, baseTopY + 1);
      ctx.lineTo(cx + botInnerHalf - 2, baseTopY + 1);
      ctx.lineTo(cx + topInnerHalf, baseTopY - rimDepth);
      ctx.lineTo(cx - topInnerHalf, baseTopY - rimDepth);
      ctx.closePath();
      ctx.fill();
    }
  }

  // -----------------------------------------------------------------
  // CHEST SPRITE (Base drawn over lower light edge + Lid lifted above)
  // -----------------------------------------------------------------
  drawPixelMatrix(
    ctx,
    MODAL_CHEST_BASE_MATRIX,
    MODAL_CHEST_PALETTE,
    cx,
    baseTopY + baseH / 2,
    p
  );

  drawPixelMatrix(
    ctx,
    stage === 'open' ? MODAL_CHEST_OPEN_LID_MATRIX : MODAL_CHEST_LID_MATRIX,
    MODAL_CHEST_PALETTE,
    cx,
    lidTopY + lidH / 2,
    p
  );

  // Subtle metallic highlight rivets on brass corners of the base
  ctx.fillStyle = '#FDE68A';
  ctx.fillRect(leftX + 3, baseBottomY - p + 2, 3, 3);
  ctx.fillRect(leftX + chestW - 6, baseBottomY - p + 2, 3, 3);
  ctx.fillRect(leftX + 3, baseTopY + 2, 3, 3);
  ctx.fillRect(leftX + chestW - 6, baseTopY + 2, 3, 3);

  // Crisp bounce light strictly on facing rims (never washing over lower wooden face!)
  if (stage === 'open') {
    const bounceA = Math.min(1, openProgress * 1.4) * pulse;
    // Top rim edge of base catching intense light from inside
    const rimGrad = ctx.createLinearGradient(0, baseTopY, 0, baseTopY + p * 1.3);
    rimGrad.addColorStop(0, hexToRgba('#FFFFFF', 0.85 * bounceA));
    rimGrad.addColorStop(0.35, hexToRgba(lightTint, 0.55 * bounceA));
    rimGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rimGrad;
    ctx.fillRect(leftX + p * 0.5, baseTopY, chestW - p, p * 1.3);

    // Underside rim of angled open lid catching upward glow (matched to stepped width!)
    const lidRimGrad = ctx.createLinearGradient(0, lidBottomY, 0, lidBottomY - p * 1.4);
    lidRimGrad.addColorStop(0, hexToRgba('#FFFFFF', 0.82 * bounceA));
    lidRimGrad.addColorStop(0.45, hexToRgba(lightTint, 0.45 * bounceA));
    lidRimGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = lidRimGrad;
    ctx.fillRect(Math.round(cx - p * 6.4), lidBottomY - p, Math.round(p * 12.8), p);
    ctx.fillRect(Math.round(cx - p * 7.2), lidBottomY - p * 1.4, Math.round(p * 14.4), Math.round(p * 0.45));

    // Tiny bright brass latch lip hanging at the center of the open lid edge
    ctx.fillStyle = '#E5B447';
    ctx.fillRect(Math.round(cx - p * 0.5), Math.round(lidBottomY - 1), p, Math.round(p * 0.65));
    ctx.fillStyle = '#FFFFFF';
    ctx.globalAlpha = 0.72 * bounceA;
    ctx.fillRect(Math.round(cx - p * 0.5 + 1), Math.round(lidBottomY + p * 0.65 - 3), p - 2, 2);
    ctx.globalAlpha = 1;

    // Soft bright inner mouth core sheen right along the opening rim (clipped above lock!)
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, baseTopY + 4);
    ctx.clip();
    drawEllipticalGlow(ctx, cx, baseTopY - 6, 82 + flashBoost * 24, 20 + flashBoost * 10, [
      [0, hexToRgba('#FFFFFF', Math.min(0.95, 0.78 * bounceA + flashBoost * 0.25))],
      [0.35, hexToRgba(lightTint, 0.62 * bounceA)],
      [0.7, hexToRgba(glowColor, 0.26 * bounceA)],
      [1, 'rgba(0,0,0,0)'],
    ]);
    ctx.restore();
  }

  // -----------------------------------------------------------------
  // PROGRESSIVE CRACKS OF LIGHT (1 -> 2 -> 3)
  // -----------------------------------------------------------------
  if (stage === 'crack1' || stage === 'crack2' || stage === 'crack3') {
    const drawPixelCrack = (
      segments: [number, number, number, number][],
      glowRadius: number
    ) => {
      // Soft halo around crack segment
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, glowClipBottom);
      ctx.clip();
      for (const [x, y, w, h] of segments) {
        drawEllipticalGlow(ctx, x + w / 2, y + h / 2, glowRadius, glowRadius * 0.62, [
          [0, hexToRgba(lightTint, 0.72)],
          [0.45, hexToRgba(glowColor, 0.35)],
          [1, 'rgba(0,0,0,0)'],
        ]);
      }
      ctx.restore();

      // Dark outer hairline + vivid rarity rim + white-hot core
      for (const [x, y, w, h] of segments) {
        ctx.fillStyle = '#140804';
        ctx.fillRect(Math.round(x - 1), Math.round(y - 1), Math.round(w + 2), Math.round(h + 2));
      }
      for (const [x, y, w, h] of segments) {
        ctx.fillStyle = glowColor;
        ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
      }
      for (const [x, y, w, h] of segments) {
        ctx.fillStyle = '#FFFFFF';
        const cw = Math.max(1, w - 2);
        const ch = Math.max(1, h - 2);
        ctx.fillRect(Math.round(x + (w - cw) / 2), Math.round(y + (h - ch) / 2), Math.round(cw), Math.round(ch));
      }
    };

    const seamY = baseTopY - 1;

    // Crack 1: Left seam + jagged split climbing up left lid
    const c1: [number, number, number, number][] = [
      [leftX + p * 0.8, seamY - 1, p * 4.8, 4],
      [leftX + p * 2.8, seamY - p * 1.1, 4, p * 1.2],
      [leftX + p * 3.1, seamY - p * 2.0, 3, p * 1.1],
      ...(stage === 'crack3'
        ? ([[leftX + p * 3.5, seamY - p * 2.9, 3, p * 1.0]] as [number, number, number, number][])
        : []),
    ];
    drawPixelCrack(c1, stage === 'crack1' ? 20 : 28);

    // Crack 2: Right seam + jagged split climbing up right lid + tiny downward notch
    if (stage === 'crack2' || stage === 'crack3') {
      const c2: [number, number, number, number][] = [
        [leftX + p * 9.3, seamY - 1, p * 4.9, 5],
        [leftX + p * 11.4, seamY - p * 1.2, 4, p * 1.3],
        [leftX + p * 10.7, seamY - p * 2.2, 4, p * 1.2],
        [leftX + p * 12.2, seamY + 2, 3, p * 0.8],
        ...(stage === 'crack3'
          ? ([[leftX + p * 10.2, seamY - p * 3.0, 3, p * 1.0]] as [number, number, number, number][])
          : []),
      ];
      drawPixelCrack(c2, stage === 'crack2' ? 24 : 32);
    }

    // Crack 3: Full seam breaks straight through behind the center clasp + 3rd lid fissure
    if (stage === 'crack3') {
      const c3: [number, number, number, number][] = [
        [leftX + 2, seamY - 2, chestW - 4, 6],
        [leftX + p * 6.0, seamY - p * 1.4, 4, p * 1.4],
        [leftX + p * 5.6, seamY - p * 2.6, 4, p * 1.3],
        [leftX + p * 5.9, seamY - p * 3.5, 3, p * 1.0],
      ];
      drawPixelCrack(c3, 36);
    }
  }

  // -----------------------------------------------------------------
  // SPARKS & GLOWING MOTES rising from cracks / open cavity
  // -----------------------------------------------------------------
  if (stage !== 'shake') {
    const particleCount =
      stage === 'crack1' ? 6 : stage === 'crack2' ? 12 : stage === 'crack3' ? 20 : 38;
    const maxRise =
      stage === 'crack1' ? 42 : stage === 'crack2' ? 64 : stage === 'crack3' ? 92 : 158;

    for (let i = 0; i < particleCount; i++) {
      const seedA = (Math.sin(i * 127.1 + 31.7) * 43758.5453) % 1;
      const seedB = (Math.sin(i * 269.5 + 18.3) * 43758.5453) % 1;
      const r1 = seedA < 0 ? seedA + 1 : seedA;
      const r2 = seedB < 0 ? seedB + 1 : seedB;

      const speed = 0.42 + r1 * 0.55;
      const phase = (totalTime * speed + r2) % 1;

      let spawnX = cx + (r1 - 0.5) * (chestW - 22);
      if (stage === 'crack1') {
        spawnX = leftX + p * (1.2 + r1 * 4.2);
      } else if (stage === 'crack2') {
        spawnX = i % 2 === 0 ? leftX + p * (1.2 + r1 * 4.2) : leftX + p * (9.5 + r1 * 4.2);
      }

      const spreadFactor = stage === 'open' ? 1 + phase * 0.65 : 1 + phase * 0.35;
      const dx = (spawnX - cx) * spreadFactor;
      const px = cx + dx + Math.sin(totalTime * (2.4 + r2 * 2) + i) * (5 + phase * 9);
      const py = baseTopY - 4 - phase * maxRise;
      const alpha = Math.sin(Math.min(1, phase) * Math.PI) * (stage === 'open' ? 0.95 : 0.85);

      if (alpha <= 0.04) continue;

      if (i % 4 === 0 && stage === 'open') {
        // Soft luminous bokeh orb inside & rising from the mouth
        const orbR = 5 + r2 * 7;
        drawEllipticalGlow(ctx, px, py, orbR, orbR, [
          [0, hexToRgba('#FFFFFF', alpha * 0.85)],
          [0.38, hexToRgba(lightTint, alpha * 0.45)],
          [1, 'rgba(0,0,0,0)'],
        ]);
      } else {
        // Crisp glowing pixel spark square
        const sz = i % 3 === 0 ? 4 : i % 2 === 0 ? 3 : 2;
        ctx.fillStyle = hexToRgba(
          i % 3 === 0 ? '#FFFFFF' : i % 3 === 1 ? lightTint : glowColor,
          alpha
        );
        ctx.fillRect(Math.round(px - sz / 2), Math.round(py - sz / 2), sz, sz);
      }
    }
  }

  ctx.restore();
}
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
    const chestW = 14 * pixelSize;
    const baseBottomY = cy + pixelSize * 4.5;
    const mouthY = cy - pixelSize * 2.2;
    const lightTint = mixHex(glowColor, '#FFFFFF', 0.62);

    // Clip glow strictly above the bottom of the chest (no circular bottom bleed!)
    ctx.save();
    ctx.beginPath();
    ctx.rect(
      Math.round(cx - pixelSize * 14),
      Math.round(cy - pixelSize * 18),
      Math.round(pixelSize * 28),
      Math.round(baseBottomY - pixelSize * 1.2 - (cy - pixelSize * 18))
    );
    ctx.clip();

    drawEllipticalGlow(
      ctx,
      cx,
      mouthY,
      pixelSize * 11.5 * Math.max(0.5, openProgress) * pulse,
      pixelSize * 3.4 * pulse,
      [
        [0, hexToRgba(lightTint, 0.72)],
        [0.45, hexToRgba(glowColor, 0.34)],
        [1, 'rgba(0,0,0,0)'],
      ]
    );
    drawEllipticalGlow(
      ctx,
      cx,
      mouthY - pixelSize * 2.2,
      pixelSize * 7.8 * pulse,
      pixelSize * 6.2 * pulse,
      [
        [0, hexToRgba(glowColor, 0.34)],
        [1, 'rgba(0,0,0,0)'],
      ]
    );
    ctx.restore();

    const palette: Record<string, string> = {
      Y: '#D97706',
      B: '#92400E',
      D: '#78350F',
      G: '#FBBF24',
      M: lightTint,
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
    ctx.fillStyle = '#FFFFFF';
    ctx.globalAlpha = 0.55 * Math.min(1, openProgress);
    ctx.fillRect(
      Math.round(cx - pixelSize * 5.2),
      Math.round(cy - pixelSize * 2.1),
      pixelSize * 10.4,
      Math.max(1.5, pixelSize * 0.9)
    );
    ctx.globalAlpha = 1;

    drawPixelMatrix(ctx, CHEST_OPEN_BASE_MATRIX, palette, cx, cy + pixelSize * 1.1, pixelSize);

    for (let i = 0; i < 6; i++) {
      const phase = (time * 0.9 + i * 0.19) % 1;
      const sx = cx + Math.sin(time * 2 + i * 1.7) * (chestW * 0.35);
      const sy = cy - pixelSize * 2.5 - phase * (pixelSize * 9);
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
