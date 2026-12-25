import React, { useEffect, useRef, useState } from 'react';
import { ChestCrackStage, drawModalChest } from '../canvas/sprites';
import { GiftItem } from '../data/gifts';
import { soundEngine } from '../engine/audio';

interface ChestRevealModalProps {
  gift: GiftItem;
  onComplete: () => void;
}

const LOGICAL_W = 480;
const LOGICAL_H = 320;

const CRACK_1_AT_MS = 900;
const CRACK_2_AT_MS = 1480;
const CRACK_3_AT_MS = 2100;
const OPEN_AT_MS = 2800;
const READY_AFTER_OPEN_MS = 350;

export const ChestRevealModal: React.FC<ChestRevealModalProps> = ({ gift, onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [stage, setStage] = useState<ChestCrackStage>('shake');
  const [canProceed, setCanProceed] = useState(false);

  const stageRef = useRef<ChestCrackStage>('shake');
  const stageStartedAtRef = useRef<number>(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // Orchestrate shake -> crack 1 -> crack 2 -> crack 3 -> open (waits for click to proceed)
  useEffect(() => {
    setStage('shake');
    setCanProceed(false);
    stageRef.current = 'shake';
    stageStartedAtRef.current = performance.now();

    const advance = (next: ChestCrackStage) => {
      stageRef.current = next;
      stageStartedAtRef.current = performance.now();
      setStage(next);
    };

    const t1 = window.setTimeout(() => {
      advance('crack1');
      soundEngine.playChestCrack(1);
    }, CRACK_1_AT_MS);

    const t2 = window.setTimeout(() => {
      advance('crack2');
      soundEngine.playChestCrack(2);
    }, CRACK_2_AT_MS);

    const t3 = window.setTimeout(() => {
      advance('crack3');
      soundEngine.playChestCrack(3);
    }, CRACK_3_AT_MS);

    const tOpen = window.setTimeout(() => {
      advance('open');
      soundEngine.playChestReveal(gift.rarity);
    }, OPEN_AT_MS);

    const tReady = window.setTimeout(() => {
      setCanProceed(true);
    }, OPEN_AT_MS + READY_AFTER_OPEN_MS);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tOpen);
      window.clearTimeout(tReady);
    };
  }, [gift.id, gift.rarity]);

  // Allow keyboard Enter/Space to proceed once chest is open
  useEffect(() => {
    if (!canProceed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        soundEngine.playDescendClick();
        onCompleteRef.current();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [canProceed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(LOGICAL_W * dpr);
    canvas.height = Math.floor(LOGICAL_H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;

    let rafId = 0;
    const start = performance.now();
    stageStartedAtRef.current = start;

    const frame = (now: number) => {
      const totalTime = (now - start) / 1000;
      const stageElapsed = Math.max(0, (now - stageStartedAtRef.current) / 1000);
      ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
      drawModalChest(
        ctx,
        LOGICAL_W,
        LOGICAL_H,
        stageRef.current,
        stageElapsed,
        totalTime,
        gift.glowColor
      );
      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(rafId);
  }, [gift.id, gift.glowColor]);

  const handleProceed = () => {
    if (!canProceed) return;
    soundEngine.playDescendClick();
    onCompleteRef.current();
  };

  const subtitleText =
    stage === 'open'
      ? 'Click anywhere to proceed'
      : stage === 'shake'
        ? 'Something is stirring inside...'
        : 'Light is breaking through...';

  return (
    <div
      className={`chest-modal-backdrop${canProceed ? ' ready' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${gift.depthMeters}m ${gift.rarityLabel} chest opening`}
      onClick={handleProceed}
    >
      <div className="chest-modal-stage">
        <div className="chest-canvas-wrap">
          <canvas
            ref={canvasRef}
            className="chest-canvas"
            style={{ width: `${LOGICAL_W}px`, height: `${LOGICAL_H}px` }}
          />
        </div>

        <div className="chest-modal-eyebrow">
          {gift.depthMeters.toLocaleString()}m CHEST · PRESENT {gift.order} OF 4
        </div>
        <div
          className="chest-modal-title"
          style={
            stage === 'open'
              ? { color: gift.glowColor, textShadow: `0 0 24px ${gift.glowColor}88` }
              : { color: 'var(--ink-muted)' }
          }
        >
          {stage === 'open' ? `${gift.rarityLabel} PRESENT` : 'UNLOCKING...'}
        </div>
        <div className={`chest-modal-sub${canProceed ? ' ready' : ''}`}>
          {subtitleText}
        </div>
      </div>
    </div>
  );
};
