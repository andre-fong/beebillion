import React, { useEffect, useRef, useState } from 'react';
import { drawTreasureChest } from '../canvas/sprites';
import { GiftItem } from '../data/gifts';

interface ChestRevealModalProps {
  gift: GiftItem;
  onComplete: () => void;
}

export const ChestRevealModal: React.FC<ChestRevealModalProps> = ({ gift, onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [stage, setStage] = useState<'rattling' | 'open'>('rattling');
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const openTimer = window.setTimeout(() => setStage('open'), 680);
    const doneTimer = window.setTimeout(() => onCompleteRef.current(), 2450);
    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
    };
  }, [gift.id]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const start = performance.now();

    const frame = (now: number) => {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isOpen = stage === 'open';
      const openProgress = isOpen ? Math.min(1, (t - 0.68) / 0.35) : 0;
      drawTreasureChest(
        ctx,
        canvas.width / 2,
        canvas.height / 2 + 12,
        9,
        isOpen,
        gift.glowColor,
        t,
        Math.max(0.1, openProgress)
      );
      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(rafId);
  }, [stage, gift.glowColor]);

  return (
    <div
      className="chest-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${gift.depthMeters}m ${gift.rarityLabel} chest opening`}
      onClick={onComplete}
    >
      <div className="chest-modal-stage">
        <div
          className={`chest-rays${stage === 'open' ? ' open' : ''}`}
          style={{
            background: `conic-gradient(from 0deg, transparent 0deg, ${gift.glowColor}66 20deg, transparent 45deg, ${gift.glowColor}44 90deg, transparent 120deg, ${gift.glowColor}66 180deg, transparent 210deg, ${gift.glowColor}44 270deg, transparent 320deg)`,
          }}
        />
        <div className={`chest-canvas-wrap${stage === 'rattling' ? ' rattling' : ''}`}>
          <canvas ref={canvasRef} width={220} height={190} className="pixel-art" />
        </div>

        <div className="chest-modal-eyebrow">
          {gift.depthMeters.toLocaleString()}m CHEST · PRESENT {gift.order} OF 4
        </div>
        <div
          className="chest-modal-title"
          style={{ color: gift.glowColor, textShadow: `0 0 24px ${gift.glowColor}88` }}
        >
          {stage === 'open' ? `${gift.rarityLabel} PRESENT` : 'UNLOCKING...'}
        </div>
        <div className="chest-modal-sub">
          {stage === 'open' ? 'Tap anywhere or wait to guess your gift!' : 'Something is glowing inside...'}
        </div>
      </div>
    </div>
  );
};
