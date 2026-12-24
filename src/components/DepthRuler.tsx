import React from 'react';
import { GIFTS } from '../data/gifts';

interface DepthRulerProps {
  displayDepth: number;
  openedGiftIds: string[];
}

export const DepthRuler: React.FC<DepthRulerProps> = ({ displayDepth, openedGiftIds }) => {
  const spanHalf = 450;
  const minD = Math.max(0, Math.floor((displayDepth - spanHalf) / 50) * 50);
  const maxD = Math.ceil((displayDepth + spanHalf) / 50) * 50;

  const ticks: number[] = [];
  for (let d = minD; d <= maxD; d += 50) {
    ticks.push(d);
  }

  const depthToPct = (d: number) => 50 + ((d - displayDepth) / (spanHalf * 2)) * 100;

  return (
    <aside className="depth-ruler" aria-hidden="true">
      {ticks.map((d) => {
        const pct = depthToPct(d);
        if (pct < 2 || pct > 98) return null;
        const isMajor = d % 100 === 0;
        const overlapsPointer = Math.abs(d - displayDepth) < 42;
        return (
          <div
            key={d}
            className={`depth-ruler-tick${isMajor ? ' major' : ''}`}
            style={{ top: `${pct}%` }}
          >
            {isMajor && !overlapsPointer && (
              <span className="depth-ruler-tick-label">
                {d === 0 ? '0m' : `-${d.toLocaleString()}m`}
              </span>
            )}
            <span className="depth-ruler-tick-line" />
          </div>
        );
      })}

      {GIFTS.map((gift) => {
        const pct = depthToPct(gift.depthMeters);
        if (pct < 2 || pct > 98) return null;
        const unlocked = openedGiftIds.includes(gift.id);
        return (
          <div
            key={gift.id}
            className="depth-ruler-chest"
            style={{
              top: `${pct}%`,
              background: unlocked ? gift.glowColor : '#E2E8F0',
              boxShadow: unlocked ? `0 0 8px ${gift.glowColor}` : '0 0 6px rgba(255,255,255,0.65)',
            }}
          />
        );
      })}

      <div className="depth-ruler-pointer">
        <span className="depth-ruler-pointer-label">YOU</span>
        <span className="depth-ruler-pointer-arrow" />
      </div>
    </aside>
  );
};
