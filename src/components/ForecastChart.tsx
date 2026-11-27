import React, { useState } from 'react';
import type { ForecastHorizonPoint } from '../lib/types.ts';

interface ForecastChartProps {
  symbol: string;
  points: ForecastHorizonPoint[];
}

export const ForecastChart: React.FC<ForecastChartProps> = ({ symbol, points }) => {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  if (!points || points.length < 2) {
    return (
      <div className="h-52 flex items-center justify-center bg-[#050505] border border-white/10 rounded-xl font-mono text-xs text-[#9CA3AF]">
        Loading multi-horizon trajectory...
      </div>
    );
  }

  const width = 620;
  const height = 220;
  const padL = 56;
  const padR = 18;
  const padT = 18;
  const padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const minVal = Math.min(...points.map((p) => p.lowP10)) * 0.94;
  const maxVal = Math.max(...points.map((p) => p.highP90)) * 1.04;
  const range = Math.max(0.0001, maxVal - minVal);

  const toX = (i: number) => padL + (i / (points.length - 1)) * plotW;
  const toY = (v: number) => padT + plotH - ((v - minVal) / range) * plotH;

  const medianPath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(p.medianGcu).toFixed(1)}`)
    .join(' ');
  const highPath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(p.highP90).toFixed(1)}`)
    .join(' ');
  const lowPath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(p.lowP10).toFixed(1)}`)
    .join(' ');

  const bandPolygon = [
    ...points.map((p, i) => `${toX(i).toFixed(1)},${toY(p.highP90).toFixed(1)}`),
    ...[...points].reverse().map((p, revIdx) => {
      const i = points.length - 1 - revIdx;
      return `${toX(i).toFixed(1)},${toY(p.lowP10).toFixed(1)}`;
    }),
  ].join(' ');

  const activeIdx = hoverIdx !== null ? hoverIdx : points.length - 1;
  const activePoint = points[activeIdx];
  const activeX = toX(activeIdx);
  const activeY = toY(activePoint.medianGcu);

  const yTicks = [minVal, minVal + range * 0.5, maxVal];
  const formatVal = (n: number) =>
    n >= 1000 ? n.toLocaleString('en-US', { maximumFractionDigits: 0 }) : n.toFixed(2);

  return (
    <div className="bg-[#050505] border border-white/10 rounded-xl p-3 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
        <div className="flex items-center gap-3">
          <span className="text-[#00F0FF]">— Median ({symbol})</span>
          <span className="text-[#00E5A0]">-- P90 Upper</span>
          <span className="text-[#8B5CF6]">-- P10 Floor</span>
        </div>
        <div className="text-[#D1D5DB] tabular-nums">
          {activePoint.year}:{' '}
          <span className="text-[#FFD700] font-semibold">{formatVal(activePoint.medianGcu)} GCU</span>{' '}
          <span className="text-[#9CA3AF]">
            ({formatVal(activePoint.lowP10)}–{formatVal(activePoint.highP90)})
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto block cursor-crosshair select-none"
        role="img"
        aria-label={`${symbol} Multi-Horizon AGI Forecast Trajectory`}
        onMouseLeave={() => setHoverIdx(null)}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const relX = ((e.clientX - rect.left) / rect.width) * width;
          const clamped = Math.max(padL, Math.min(width - padR, relX));
          const ratio = (clamped - padL) / plotW;
          const idx = Math.round(ratio * (points.length - 1));
          setHoverIdx(Math.max(0, Math.min(points.length - 1, idx)));
        }}
      >
        {yTicks.map((tick, idx) => {
          const y = toY(tick);
          return (
            <g key={idx}>
              <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
              <text
                x={padL - 8}
                y={y + 3}
                textAnchor="end"
                fill="#9CA3AF"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {formatVal(tick)}
              </text>
            </g>
          );
        })}

        <polygon points={bandPolygon} fill="rgba(0, 240, 255, 0.11)" />
        <path d={highPath} fill="none" stroke="#00E5A0" strokeWidth="1.25" strokeDasharray="4 3" strokeOpacity="0.8" />
        <path d={lowPath} fill="none" stroke="#8B5CF6" strokeWidth="1.25" strokeDasharray="4 3" strokeOpacity="0.8" />
        <path d={medianPath} fill="none" stroke="#00F0FF" strokeWidth="2.2" strokeLinejoin="round" />

        {/* Crosshair guide */}
        <line
          x1={activeX}
          y1={padT}
          x2={activeX}
          y2={height - padB}
          stroke="rgba(255, 215, 0, 0.45)"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
        <circle cx={activeX} cy={activeY} r="4.5" fill="#FFD700" stroke="#050505" strokeWidth="1.5" />

        {/* X-Axis Endpoints + Midpoint */}
        {[0, Math.floor((points.length - 1) / 2), points.length - 1].map((idx) => (
          <text
            key={idx}
            x={toX(idx)}
            y={height - 10}
            textAnchor="middle"
            fill="#9CA3AF"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
          >
            {points[idx].year}
          </text>
        ))}
      </svg>
    </div>
  );
};
