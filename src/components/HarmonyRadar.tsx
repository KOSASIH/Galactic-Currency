import React from 'react';
import type { HarmonyAxes } from '../lib/types.ts';

interface HarmonyRadarProps {
  axes: HarmonyAxes;
  nominalLabel: string;
  alertLabel: string;
}

const FULL_TURN = 6.283185307179586;
const QUARTER_TURN = 1.5707963267948966;

const AXIS_LABELS: Array<{ key: keyof HarmonyAxes; label: string }> = [
  { key: 'economy', label: 'ECONOMY' },
  { key: 'brain', label: 'BRAIN' },
  { key: 'ecology', label: 'ECOLOGY' },
  { key: 'heart', label: 'HEART' },
  { key: 'law', label: 'LAW' },
  { key: 'soul', label: 'SOUL' },
  { key: 'network', label: 'NETWORK' },
];

export const HarmonyRadar: React.FC<HarmonyRadarProps> = ({
  axes,
  nominalLabel,
  alertLabel,
}) => {
  const cx = 160;
  const cy = 152;
  const maxR = 104;
  const levels = [0.25, 0.5, 0.75, 1];

  const values = AXIS_LABELS.map((a) => axes[a.key]);
  const avg = values.reduce((acc, v) => acc + v, 0) / values.length;
  const hasDrop = values.some((v) => v < 60);

  const strokeColor = hasDrop ? '#FF2D55' : '#00F0FF';
  const fillColor = hasDrop ? 'rgba(255, 45, 85, 0.22)' : 'rgba(0, 240, 255, 0.16)';
  const accentText = hasDrop ? 'text-[#FF2D55]' : 'text-[#00E5A0]';

  const getPoint = (index: number, ratio: number) => {
    const angle = (FULL_TURN * index) / AXIS_LABELS.length - QUARTER_TURN;
    return {
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio,
    };
  };

  const dataPolygon = AXIS_LABELS.map((item, idx) => {
    const pt = getPoint(idx, Math.max(0, Math.min(100, axes[item.key])) / 100);
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }).join(' ');

  return (
    <div className="flex flex-col items-center">
      <div className="w-full flex items-center justify-between mb-2">
        <span className="font-mono text-xs text-[#9CA3AF] tabular-nums">
          HARMONY INDEX: <strong className="text-[#F4F4F6]">{avg.toFixed(1)}%</strong>
        </span>
        <span className={`font-mono text-xs font-medium ${accentText}`}>
          {hasDrop ? `▲ ${alertLabel}` : `● ${nominalLabel}`}
        </span>
      </div>

      <svg
        viewBox="0 0 320 304"
        className="w-full max-w-[300px]"
        role="img"
        aria-label="Civilization Harmony Radar"
      >
        {levels.map((lvl) => {
          const pts = AXIS_LABELS.map((_, idx) => {
            const pt = getPoint(idx, lvl);
            return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
          }).join(' ');
          return (
            <polygon
              key={lvl}
              points={pts}
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
            />
          );
        })}

        {AXIS_LABELS.map((item, idx) => {
          const outer = getPoint(idx, 1);
          const labelPt = getPoint(idx, 1.2);
          const val = axes[item.key];
          const isLow = val < 60;
          return (
            <g key={item.key}>
              <line
                x1={cx}
                y1={cy}
                x2={outer.x}
                y2={outer.y}
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1"
              />
              <text
                x={labelPt.x}
                y={labelPt.y + 3}
                textAnchor="middle"
                fill={isLow ? '#FF2D55' : '#9CA3AF'}
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
                fontWeight={isLow ? '700' : '500'}
              >
                {item.label}
              </text>
            </g>
          );
        })}

        <polygon
          points={dataPolygon}
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth="2"
          className="transition-all duration-300"
        />

        {AXIS_LABELS.map((item, idx) => {
          const val = axes[item.key];
          const pt = getPoint(idx, Math.max(0, Math.min(100, val)) / 100);
          return (
            <circle
              key={item.key}
              cx={pt.x}
              cy={pt.y}
              r={val < 60 ? 4.5 : 3.5}
              fill={val < 60 ? '#FF2D55' : '#FFD700'}
              stroke="#050505"
              strokeWidth="1.2"
            />
          );
        })}
      </svg>
    </div>
  );
};
