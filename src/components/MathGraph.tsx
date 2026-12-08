import React from 'react';
import { GraphSpec } from '../data/grade7Data';

const SimpleNumberLine: React.FC<{
  min: number;
  max: number;
  step?: number;
  highlightPoints?: { val: number; label: string; color?: string }[];
  jumpArrow?: { from: number; to: number; label: string };
  caption?: string;
}> = ({ min, max, step = 1, highlightPoints = [], jumpArrow, caption }) => {
  const width = 380;
  const height = jumpArrow ? 84 : 62;
  const padX = 28;
  const y = jumpArrow ? 46 : 26;
  const toX = (v: number) => padX + ((v - min) / (max - min)) * (width - padX * 2);

  const ticks: number[] = [];
  for (let v = min; v <= max; v += step) ticks.push(v);

  return (
    <div className="bg-sky-50/70 border border-sky-200 rounded-2xl p-3 inline-block max-w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full max-w-[380px] h-auto overflow-visible"
        role="img"
        aria-label={caption ?? 'Garis bilangan'}
      >
        <line x1={12} y1={y} x2={width - 12} y2={y} stroke="#0C4A6E" strokeWidth="2" />
        <polygon points={`6,${y} 14,${y - 4} 14,${y + 4}`} fill="#0C4A6E" />
        <polygon points={`${width - 6},${y} ${width - 14},${y - 4} ${width - 14},${y + 4}`} fill="#0C4A6E" />

        {ticks.map((t) => (
          <g key={t}>
            <line x1={toX(t)} y1={y - 4} x2={toX(t)} y2={y + 4} stroke="#0369A1" strokeWidth="1.5" />
            <text
              x={toX(t)}
              y={y + 18}
              textAnchor="middle"
              fontSize="10.5"
              fill="#0B2545"
              fontFamily="JetBrains Mono, monospace"
            >
              {t}
            </text>
          </g>
        ))}

        {jumpArrow && (
          <g>
            <path
              d={`M ${toX(jumpArrow.from)} ${y - 6} Q ${(toX(jumpArrow.from) + toX(jumpArrow.to)) / 2} ${y - 34} ${toX(jumpArrow.to)} ${y - 8}`}
              fill="none"
              stroke="#0284C7"
              strokeWidth="2.2"
              strokeDasharray="4 3"
            />
            <text
              x={(toX(jumpArrow.from) + toX(jumpArrow.to)) / 2}
              y={y - 26}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill="#0369A1"
            >
              {jumpArrow.label}
            </text>
          </g>
        )}

        {highlightPoints.map((pt) => (
          <g key={`${pt.val}-${pt.label}`}>
            <circle cx={toX(pt.val)} cy={y} r="5.5" fill={pt.color ?? '#0284C7'} stroke="#FFFFFF" strokeWidth="1.5" />
            <text
              x={toX(pt.val)}
              y={y - 10}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#082F49"
            >
              {pt.label}
            </text>
          </g>
        ))}
      </svg>
      {caption && <div className="text-xs font-semibold text-sky-800 text-center mt-1">{caption}</div>}
    </div>
  );
};

export const MathGraph: React.FC<{ spec: GraphSpec }> = ({ spec }) => {
  if (spec.kind === 'numline_tp11_p') {
    return (
      <SimpleNumberLine
        min={-6}
        max={4}
        highlightPoints={[
          { val: 2, label: 'Awal (2)', color: '#0369A1' },
          { val: -4, label: 'P (?)', color: '#F59E0B' },
        ]}
        jumpArrow={{ from: 2, to: -4, label: '6 satuan ke kiri' }}
        caption="Ilustrasi Garis Bilangan Titik P"
      />
    );
  }

  if (spec.kind === 'numline_tp11_k') {
    return (
      <SimpleNumberLine
        min={-6}
        max={7}
        highlightPoints={[
          { val: -4, label: 'Awal (-4)', color: '#0369A1' },
          { val: 5, label: 'K (?)', color: '#0D9488' },
        ]}
        jumpArrow={{ from: -4, to: 5, label: '9 satuan ke kanan' }}
        caption="Ilustrasi Garis Bilangan Titik K"
      />
    );
  }

  // numline_tp11_cities
  return (
    <SimpleNumberLine
      min={-14}
      max={6}
      step={2}
      highlightPoints={[
        { val: -12, label: 'Moskow', color: '#0284C7' },
        { val: -6, label: 'Oslo', color: '#0EA5E9' },
        { val: 1, label: 'London', color: '#0D9488' },
        { val: 4, label: 'Tokyo', color: '#F59E0B' },
      ]}
      caption="Posisi Suhu Kota pada Garis Bilangan (°C)"
    />
  );
};
