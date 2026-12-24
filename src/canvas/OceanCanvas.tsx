import React, { useEffect, useRef } from 'react';
import { GIFTS } from '../data/gifts';
import { ANSWER_TIERS } from '../data/tiers';
import { GamePhase, RevealPayload } from '../engine/gameReducer';
import { drawSurfaceScene } from './surfaceScene';
import {
  ActiveSinkVisual,
  PX_PER_METER,
  TrailBubble,
  drawUnderwaterScene,
} from './underwaterScene';

interface OceanCanvasProps {
  phase: GamePhase;
  targetDepth: number;
  sinkingPayload: RevealPayload | null;
  sinkingPromptNumber: number;
  sinkingPromptText: string;
  isGoldenKrill: boolean;
  openedGiftIds: string[];
  onDisplayDepthChange: (depthMeters: number) => void;
  onThresholdCross: (tierIndex: number) => void;
  onChestCross: (giftId: string) => void;
  onSinkComplete: () => void;
  onSurfaceComplete: () => void;
}

function getKrillTarget(
  phase: GamePhase,
  width: number,
  height: number,
  waterY: number,
  targetDepth: number,
  time: number,
  sinkingAnswer: string
): { x: number; y: number } {
  const isNarrow = width < 700;

  switch (phase) {
    case 'TITLE':
      return {
        x: width * 0.7 + Math.sin(time * 0.55) * 14,
        y: waterY + (height - waterY) * 0.42 + Math.cos(time * 0.9) * 8,
      };

    case 'ROUND_PREVIEW': {
      // Float to the RIGHT of the prompt box with margin, hovering as if introducing it
      const promptCenterY =
        targetDepth < 100
          ? Math.min(240, Math.max(168, height * 0.31)) + 72
          : height * 0.5 - 12;
      if (isNarrow) {
        return {
          x: width * 0.78 + Math.sin(time * 1.1) * 8,
          y: Math.max(118, height * 0.2) + Math.cos(time * 1.4) * 6,
        };
      }
      return {
        x: Math.min(width - 96, width * 0.5 + 322) + Math.sin(time * 1.0) * 10,
        y: promptCenterY + Math.cos(time * 1.35) * 10,
      };
    }

    case 'ROUND_ACTIVE':
    case 'GIFT_PROMPT':
      // Float over to the BOTTOM-LEFT of the screen once input opens
      if (isNarrow) {
        return {
          x: 48 + Math.sin(time * 0.9) * 6,
          y: height - 134 + Math.cos(time * 1.1) * 6,
        };
      }
      return {
        x: Math.max(84, width * 0.085) + Math.sin(time * 0.8) * 12,
        y: height - 162 + Math.cos(time * 1.05) * 10,
      };

    case 'SINKING': {
      // Float over beside the right edge of the descending answer pill
      const estHalfW = Math.min(220, Math.max(96, sinkingAnswer.length * 7 + 36));
      return {
        x: Math.min(width - 88, width * 0.5 + estHalfW + 30) + Math.sin(time * 2.2) * 5,
        y: height * 0.5 - 4 + Math.sin(time * 2.8) * 14,
      };
    }

    case 'ROUND_REVEAL':
    case 'GIFT_ACCEPTED':
    case 'CHEST_REVEAL':
      // Float smoothly up to the TOP-LEFT of the screen when result pops up
      if (isNarrow) {
        return {
          x: 54 + Math.sin(time * 0.9) * 8,
          y: Math.max(126, height * 0.2) + Math.cos(time * 1.15) * 6,
        };
      }
      return {
        x: Math.max(115, width * 0.19) + Math.sin(time * 0.8) * 12,
        y: Math.max(162, height * 0.34) + Math.cos(time * 1.1) * 10,
      };

    case 'SURFACING':
    case 'END_SUMMARY':
      return {
        x: width * 0.82 + Math.sin(time * 0.7) * 8,
        y: Math.max(92, height * 0.16) + Math.cos(time * 1.1) * 6,
      };
  }
}

export const OceanCanvas: React.FC<OceanCanvasProps> = ({
  phase,
  targetDepth,
  sinkingPayload,
  sinkingPromptNumber,
  sinkingPromptText,
  isGoldenKrill,
  openedGiftIds,
  onDisplayDepthChange,
  onThresholdCross,
  onChestCross,
  onSinkComplete,
  onSurfaceComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({
    phase,
    targetDepth,
    sinkingPayload,
    sinkingPromptNumber,
    sinkingPromptText,
    isGoldenKrill,
    openedGiftIds,
    onDisplayDepthChange,
    onThresholdCross,
    onChestCross,
    onSinkComplete,
    onSurfaceComplete,
  });

  stateRef.current = {
    phase,
    targetDepth,
    sinkingPayload,
    sinkingPromptNumber,
    sinkingPromptText,
    isGoldenKrill,
    openedGiftIds,
    onDisplayDepthChange,
    onThresholdCross,
    onChestCross,
    onSinkComplete,
    onSurfaceComplete,
  };

  const animRef = useRef({
    displayDepth: 0,
    sinkStartTime: 0,
    sinkDurationMs: 2200,
    sinkId: '',
    crossedTierIndices: new Set<number>(),
    inWorldPoppedChestIds: new Set<string>(),
    surfaceStartTime: 0,
    surfaceStartDepth: 0,
    surfaceActive: false,
    lastReportedDepth: -1,
    lastFrameMs: 0,
    // Persistent screen-space krill state (zero teleporting!)
    krillInit: false,
    krillX: 0,
    krillY: 0,
    krillVx: 0,
    krillVy: 0,
    krillFlipX: false,
    krillLastPhase: 'TITLE' as GamePhase,
    krillPhaseChangedAt: 0,
    krillTargetX: 0,
    krillTargetY: 0,
    trailBubbles: [] as TrailBubble[],
    lastBubbleAt: 0,
  });

  useEffect(() => {
    if (phase === 'TITLE' && targetDepth === 0) {
      animRef.current.displayDepth = 0;
      animRef.current.inWorldPoppedChestIds.clear();
      animRef.current.surfaceActive = false;
    }
  }, [phase, targetDepth]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
    };
    resize();
    window.addEventListener('resize', resize);

    const frame = (nowMs: number) => {
      const time = nowMs / 1000;
      const width = window.innerWidth;
      const height = window.innerHeight;
      const s = stateRef.current;
      const a = animRef.current;

      const dt = a.lastFrameMs === 0 ? 0.016 : Math.min(0.05, (nowMs - a.lastFrameMs) / 1000);
      a.lastFrameMs = nowMs;

      let sinkVisual: ActiveSinkVisual | null = null;

      if (s.phase === 'SINKING' && s.sinkingPayload) {
        const p = s.sinkingPayload;
        const sinkKey = `${p.prevDepth}-${p.newDepth}-${p.canonicalAnswer}`;
        if (a.sinkId !== sinkKey) {
          a.sinkId = sinkKey;
          a.sinkStartTime = nowMs;
          a.sinkDurationMs = Math.min(3600, Math.max(1350, 1050 + p.depthGain * 2.5));
          a.crossedTierIndices.clear();
        }

        const elapsed = nowMs - a.sinkStartTime;
        const rawT = Math.min(1, elapsed / a.sinkDurationMs);
        const eased = 1 - Math.pow(1 - rawT, 2.2);
        const curDepth = p.prevDepth + (p.newDepth - p.prevDepth) * eased;
        a.displayDepth = curDepth;

        ANSWER_TIERS.forEach((tier, idx) => {
          const thresholdDepth = p.prevDepth + tier.depthMeters;
          if (thresholdDepth <= p.newDepth && curDepth >= thresholdDepth && !a.crossedTierIndices.has(idx)) {
            a.crossedTierIndices.add(idx);
            s.onThresholdCross(idx);
          }
        });

        for (const gift of GIFTS) {
          if (
            !s.openedGiftIds.includes(gift.id) &&
            !a.inWorldPoppedChestIds.has(gift.id) &&
            p.prevDepth < gift.depthMeters &&
            curDepth >= gift.depthMeters
          ) {
            a.inWorldPoppedChestIds.add(gift.id);
            s.onChestCross(gift.id);
          }
        }

        sinkVisual = {
          prevDepth: p.prevDepth,
          newDepth: p.newDepth,
          currentDepth: curDepth,
          tier: p.tier,
          canonicalAnswer: p.canonicalAnswer,
          promptNumber: s.sinkingPromptNumber,
          promptText: s.sinkingPromptText,
          progress: rawT,
          landed: rawT >= 1,
        };

        if (rawT >= 1) {
          a.sinkId = '';
          a.displayDepth = p.newDepth;
          s.onSinkComplete();
        }
      } else if (s.phase === 'SURFACING') {
        if (!a.surfaceActive) {
          a.surfaceActive = true;
          a.surfaceStartTime = nowMs;
          a.surfaceStartDepth = Math.max(a.displayDepth, 400);
        }
        const elapsed = nowMs - a.surfaceStartTime;
        const t = Math.min(1, elapsed / 1450);
        const eased = 1 - Math.pow(1 - t, 3);
        a.displayDepth = a.surfaceStartDepth * (1 - eased);
        if (t >= 1) {
          a.surfaceActive = false;
          a.displayDepth = 0;
          s.onSurfaceComplete();
        }
      } else if (s.phase === 'TITLE' || s.phase === 'END_SUMMARY') {
        a.displayDepth += (0 - a.displayDepth) * 0.08;
        if (Math.abs(a.displayDepth) < 1) a.displayDepth = 0;
      } else {
        const diff = s.targetDepth - a.displayDepth;
        if (Math.abs(diff) > 1600 || Math.abs(diff) < 1.5) {
          a.displayDepth = s.targetDepth;
        } else {
          a.displayDepth += diff * 0.14;
        }
      }

      const roundedDepth = Math.round(a.displayDepth);
      if (roundedDepth !== a.lastReportedDepth) {
        a.lastReportedDepth = roundedDepth;
        s.onDisplayDepthChange(roundedDepth);
      }

      const titleMode = s.phase === 'TITLE' || s.phase === 'END_SUMMARY' || s.phase === 'SURFACING';
      const waterY = titleMode
        ? height * 0.615 - a.displayDepth * 0.12
        : height * 0.28 - a.displayDepth * PX_PER_METER;

      // Persistent smooth krill floating physics with subtle reaction delay
      const desired = getKrillTarget(
        s.phase,
        width,
        height,
        waterY,
        s.targetDepth,
        time,
        s.sinkingPayload?.canonicalAnswer ?? ''
      );

      if (!a.krillInit) {
        a.krillInit = true;
        a.krillX = desired.x;
        a.krillY = desired.y;
        a.krillTargetX = desired.x;
        a.krillTargetY = desired.y;
        a.krillLastPhase = s.phase;
        a.krillPhaseChangedAt = nowMs;
      } else {
        if (a.krillLastPhase !== s.phase) {
          a.krillLastPhase = s.phase;
          a.krillPhaseChangedAt = nowMs;
        }
        // Subtle natural reaction beat before swimming toward new target
        const delayMs = s.phase === 'SINKING' ? 60 : 130;
        if (nowMs - a.krillPhaseChangedAt >= delayMs) {
          a.krillTargetX = desired.x;
          a.krillTargetY = desired.y;
        }

        // Critically-damped spring steering for fluid organic glide
        const stiffness = s.phase === 'SINKING' ? 28 : 19;
        const damping = s.phase === 'SINKING' ? 9.5 : 8.2;
        const ax = (a.krillTargetX - a.krillX) * stiffness - a.krillVx * damping;
        const ay = (a.krillTargetY - a.krillY) * stiffness - a.krillVy * damping;
        a.krillVx += ax * dt;
        a.krillVy += ay * dt;
        a.krillX += a.krillVx * dt;
        a.krillY += a.krillVy * dt;

        // Flip smoothly based on horizontal swim velocity; default face left when idling
        if (a.krillVx > 38) {
          a.krillFlipX = true;
        } else if (a.krillVx < -38) {
          a.krillFlipX = false;
        }

        // Emit hollow circular swim-trail bubbles
        const speed = Math.hypot(a.krillVx, a.krillVy);
        const bubbleInterval = speed > 60 ? 55 : 280;
        if (nowMs - a.lastBubbleAt > bubbleInterval && s.phase !== 'CHEST_REVEAL') {
          a.lastBubbleAt = nowMs;
          a.trailBubbles.push({
            x: a.krillX + (Math.random() - 0.5) * 14,
            y: a.krillY - 6 + (Math.random() - 0.5) * 10,
            r: 1.6 + Math.random() * 2.2,
            alpha: speed > 60 ? 0.58 : 0.36,
            vy: 22 + Math.random() * 18,
          });
          if (a.trailBubbles.length > 26) {
            a.trailBubbles.shift();
          }
        }
      }

      // Advance & fade trail bubbles
      for (let i = a.trailBubbles.length - 1; i >= 0; i--) {
        const b = a.trailBubbles[i];
        b.y -= b.vy * dt;
        b.alpha -= 0.48 * dt;
        if (b.alpha <= 0.02) {
          a.trailBubbles.splice(i, 1);
        }
      }

      ctx.clearRect(0, 0, width, height);

      drawSurfaceScene(ctx, width, height, waterY, time);
      drawUnderwaterScene(
        ctx,
        width,
        height,
        waterY,
        a.displayDepth,
        time,
        {
          x: a.krillX,
          y: a.krillY,
          flipX: a.krillFlipX,
          isGolden: s.isGoldenKrill || (s.phase === 'SINKING' && s.sinkingPayload?.tier === 'beebillion'),
          trailBubbles: a.trailBubbles,
        },
        s.openedGiftIds,
        Array.from(a.inWorldPoppedChestIds),
        sinkVisual,
        s.phase !== 'CHEST_REVEAL',
        titleMode && a.displayDepth < 30
      );

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="ocean-canvas pixel-art" aria-hidden="true" />;
};
