import React, { useEffect, useRef } from 'react';
import { drawTierCreature } from '../canvas/sprites';
import { TierId } from '../data/tiers';

export const MenuIcon: React.FC = () => (
  <svg width="16" height="14" viewBox="0 0 16 14" fill="currentColor" aria-hidden="true">
    <rect x="0" y="0" width="16" height="2.2" />
    <rect x="0" y="5.9" width="16" height="2.2" />
    <rect x="0" y="11.8" width="16" height="2.2" />
  </svg>
);

export const SpeakerIcon: React.FC<{ muted: boolean }> = ({ muted }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M2 6h3l4-3.5v11L5 10H2z" />
    {muted ? (
      <path d="M11.5 5.5l3 5m0-5l-3 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" fill="none" />
    ) : (
      <>
        <rect x="11.2" y="5.5" width="1.5" height="5" />
        <rect x="13.7" y="4" width="1.5" height="8" />
      </>
    )}
  </svg>
);

export const InfinityIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 24,
  color = 'currentColor',
}) => (
  <svg
    width={size}
    height={Math.round((size * 14) / 24)}
    viewBox="0 0 24 14"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M6.5 2.8C9.5 2.8 14.5 11.2 17.5 11.2A4.2 4.2 0 1 0 17.5 2.8C14.5 2.8 9.5 11.2 6.5 11.2A4.2 4.2 0 1 1 6.5 2.8Z"
      stroke={color}
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const GiftIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 20,
  color = 'currentColor',
}) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="2" y="6" width="12" height="8" stroke={color} strokeWidth="1.5" />
    <rect x="1.5" y="4" width="13" height="2.5" fill={color} />
    <rect x="7.2" y="4" width="1.6" height="10" fill={color} />
    <rect x="4.5" y="2" width="3" height="2" stroke={color} strokeWidth="1.2" />
    <rect x="8.5" y="2" width="3" height="2" stroke={color} strokeWidth="1.2" />
  </svg>
);

export const LockIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 18,
  color = '#6b8299',
}) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M5 7V5a3 3 0 0 1 6 0v2" stroke={color} strokeWidth="1.5" />
    <rect x="3" y="7" width="10" height="7" stroke={color} strokeWidth="1.5" fill="rgba(16,25,42,0.5)" />
    <rect x="7.2" y="9.8" width="1.6" height="2.2" fill={color} />
  </svg>
);

/** Compact live canvas badge rendering exact Krillion tier creature icons */
export const TierCreatureIcon: React.FC<{
  tier: TierId;
  width?: number;
  height?: number;
  scale?: number;
  animate?: boolean;
}> = ({ tier, width = 128, height = 96, scale = 3.6, animate = true }) => {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!animate) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawTierCreature(ctx, tier, canvas.width / 2, canvas.height / 2, scale, 0.4);
      return;
    }

    let rafId = 0;
    const draw = (ms: number) => {
      const t = ms / 1000;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2 + 4;

      // Subtle rising hollow bubbles behind reveal creature (matches 10.53.09 & 10.54.11 PM)
      if (scale >= 2.5 && tier !== 'miss') {
        for (let i = 0; i < 6; i++) {
          const p = (t * 0.48 + i * 0.17) % 1;
          const bx = cx + Math.sin(t * 2 + i * 1.9) * 18;
          const by = cy - 6 - p * 44;
          ctx.strokeStyle = `rgba(210, 234, 250, ${(1 - p) * 0.42})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(bx, by, 1.8 + (i % 3), 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      drawTierCreature(ctx, tier, cx, cy, scale, t);
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [tier, scale, animate]);

  return (
    <canvas
      ref={ref}
      width={width}
      height={height}
      className="pixel-art"
      style={{ display: 'block' }}
      aria-hidden="true"
    />
  );
};
