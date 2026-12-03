"use client";

import type { CSSProperties } from "react";

export function ScoreRing({ value, size = 170 }: { value: number; size?: number }) {
  const r = 70;
  const c = 2 * Math.PI * r;
  const off = c * (1 - value / 100);
  return (
    <div className="score-ring" style={{ width: size, height: size }} role="img" aria-label={`Fit score ${value} percent`}>
      <svg viewBox="0 0 170 170" aria-hidden="true">
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--honey-300)" />
            <stop offset="60%" stopColor="var(--primary)" />
            <stop offset="100%" stopColor="var(--honey-600)" />
          </linearGradient>
        </defs>
        <circle className="ring-track" cx="85" cy="85" r={r} />
        <circle
          className="ring-val"
          cx="85"
          cy="85"
          r={r}
          strokeDasharray={c}
          style={{ "--off": off } as CSSProperties}
        />
      </svg>
      <div className="ring-lab">
        <strong>
          {value}
          <small>%</small>
        </strong>
        <span>fit score</span>
      </div>
    </div>
  );
}