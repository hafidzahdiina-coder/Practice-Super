import React, { useState } from 'react';
import { BabNumber } from '../data/grade7Data';

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export const TpVisualExplorer: React.FC<{ babNumber: BabNumber }> = ({ babNumber }) => {
  // Bab 1 state: Number line stepper
  const [startVal, setStartVal] = useState(-3);
  const [stepVal, setStepVal] = useState(7);

  // Bab 2 state: Fraction <-> Decimal <-> Percent visualizer
  const [num, setNum] = useState(3);
  const [den, setDen] = useState(5);

  // Bab 3 state: Ratio simulator (senilai vs berbalik nilai)
  const [ratioMode, setRatioMode] = useState<'senilai' | 'berbalik'>('senilai');
  const [scaleFactor, setScaleFactor] = useState(3);

  if (babNumber === 1) {
    const endVal = Math.max(-10, Math.min(10, startVal + stepVal));
    const width = 420;
    const height = 82;
    const padX = 24;
    const y = 46;
    const toX = (v: number) => padX + ((v + 10) / 20) * (width - padX * 2);
    const ticks = Array.from({ length: 21 }, (_, idx) => idx - 10);

    return (
      <div className="bg-sky-50/60 border border-sky-200 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-sm font-bold text-slate-900">Simulator Garis Bilangan Interaktif</div>
            <div className="text-xs text-slate-600">
              Geser nilai awal dan langkah untuk melihat operasi penjumlahan &amp; pengurangan bulat.
            </div>
          </div>
          <div className="font-mono-num text-sm font-bold text-sky-800 bg-white border border-sky-200 rounded-xl px-3 py-1.5">
            {startVal} {stepVal >= 0 ? `+ ${stepVal}` : `- ${Math.abs(stepVal)}`} = {startVal + stepVal}
          </div>
        </div>

        <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-xl h-auto overflow-visible mx-auto block">
          <line x1={12} y1={y} x2={width - 12} y2={y} stroke="#0C4A6E" strokeWidth="2" />
          {ticks.map((t) => (
            <g key={t}>
              <line x1={toX(t)} y1={y - 4} x2={toX(t)} y2={y + 4} stroke="#0369A1" strokeWidth={t === 0 ? '2.2' : '1.2'} />
              {t % 2 === 0 && (
                <text x={toX(t)} y={y + 18} textAnchor="middle" fontSize="10" fill="#0B2545" fontFamily="JetBrains Mono, monospace">
                  {t}
                </text>
              )}
            </g>
          ))}
          <path
            d={`M ${toX(startVal)} ${y - 6} Q ${(toX(startVal) + toX(endVal)) / 2} ${y - 34} ${toX(endVal)} ${y - 8}`}
            fill="none"
            stroke="#0284C7"
            strokeWidth="2.4"
            strokeDasharray="4 3"
          />
          <circle cx={toX(startVal)} cy={y} r="5" fill="#0369A1" />
          <circle cx={toX(endVal)} cy={y} r="5.5" fill="#0D9488" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x={toX(startVal)} y={y - 11} textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">
            Awal
          </text>
          <text x={toX(endVal)} y={y - 11} textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F766E">
            Hasil
          </text>
        </svg>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <label className="block space-y-1">
            <div className="flex justify-between font-semibold text-slate-700">
              <span>Titik Awal</span>
              <span className="font-mono-num text-sky-800">{startVal}</span>
            </div>
            <input
              type="range"
              min={-8}
              max={8}
              value={startVal}
              onChange={(e) => setStartVal(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </label>
          <label className="block space-y-1">
            <div className="flex justify-between font-semibold text-slate-700">
              <span>Langkah (+ kanan, - kiri)</span>
              <span className="font-mono-num text-sky-800">{stepVal >= 0 ? `+${stepVal}` : stepVal}</span>
            </div>
            <input
              type="range"
              min={-8}
              max={8}
              value={stepVal}
              onChange={(e) => setStepVal(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </label>
        </div>
      </div>
    );
  }

  if (babNumber === 2) {
    const safeNum = Math.min(num, den);
    const factor = gcd(safeNum, den);
    const simpN = safeNum / factor;
    const simpD = den / factor;
    const decimalVal = (safeNum / den).toFixed(3).replace(/\.?0+$/, '');
    const percentVal = ((safeNum / den) * 100).toFixed(1).replace(/\.0$/, '');

    return (
      <div className="bg-sky-50/60 border border-sky-200 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-sm font-bold text-slate-900">Simulator Pecahan, Desimal &amp; Persen</div>
            <div className="text-xs text-slate-600">
              Ubah pembilang dan penyebut untuk melihat bentuk paling sederhana, desimal, dan persen secara langsung.
            </div>
          </div>
          <div className="font-mono-num text-sm font-bold text-sky-900 bg-white border border-sky-200 rounded-xl px-3 py-1.5">
            {safeNum}/{den} = {simpN}/{simpD} = {decimalVal.replace('.', ',')} = {percentVal.replace('.', ',')}%
          </div>
        </div>

        {/* Visual segmented bar */}
        <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${den}, minmax(0, 1fr))` }}>
          {Array.from({ length: den }, (_, idx) => (
            <div
              key={idx}
              className={`h-7 rounded-lg border transition-colors ${
                idx < safeNum
                  ? 'bg-sky-600 border-sky-700'
                  : 'bg-white border-sky-200'
              }`}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <label className="block space-y-1">
            <div className="flex justify-between font-semibold text-slate-700">
              <span>Pembilang (Bagian terarsir)</span>
              <span className="font-mono-num text-sky-800">{safeNum}</span>
            </div>
            <input
              type="range"
              min={1}
              max={den}
              value={safeNum}
              onChange={(e) => setNum(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </label>
          <label className="block space-y-1">
            <div className="flex justify-between font-semibold text-slate-700">
              <span>Penyebut (Total bagian)</span>
              <span className="font-mono-num text-sky-800">{den}</span>
            </div>
            <input
              type="range"
              min={2}
              max={12}
              value={den}
              onChange={(e) => {
                const nextDen = Number(e.target.value);
                setDen(nextDen);
                if (num > nextDen) setNum(nextDen);
              }}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </label>
        </div>
      </div>
    );
  }

  // Bab 3: Ratio Explorer
  const sirup = scaleFactor;
  const air = scaleFactor * 4;
  const workers = scaleFactor * 2;
  const days = Math.round((48 / workers) * 10) / 10;

  return (
    <div className="bg-sky-50/60 border border-sky-200 rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-sm font-bold text-slate-900">Simulator Rasio Senilai vs Berbalik Nilai</div>
          <div className="text-xs text-slate-600">
            Bandingkan bagaimana dua besaran berubah searah (senilai) atau berlawanan arah (berbalik nilai).
          </div>
        </div>
        <div className="flex items-center gap-1 p-1 bg-white border border-sky-200 rounded-xl text-xs">
          <button
            type="button"
            onClick={() => setRatioMode('senilai')}
            className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer whitespace-nowrap ${
              ratioMode === 'senilai' ? 'bg-sky-600 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Rasio Senilai
          </button>
          <button
            type="button"
            onClick={() => setRatioMode('berbalik')}
            className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer whitespace-nowrap ${
              ratioMode === 'berbalik' ? 'bg-sky-600 text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Berbalik Nilai
          </button>
        </div>
      </div>

      {ratioMode === 'senilai' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div className="bg-white border border-sky-200 rounded-xl p-3 space-y-2">
            <div className="text-xs font-semibold text-slate-500">Takaran Sirup (1 bagian)</div>
            <div className="font-mono-num text-xl font-bold text-sky-800">{sirup} gelas</div>
            <div className="h-2.5 bg-sky-100 rounded-full overflow-hidden">
              <div className="h-full bg-sky-600 rounded-full" style={{ width: `${(sirup / 6) * 100}%` }} />
            </div>
          </div>
          <div className="bg-white border border-sky-200 rounded-xl p-3 space-y-2">
            <div className="text-xs font-semibold text-slate-500">Takaran Air (4 bagian · Rasio 1 : 4)</div>
            <div className="font-mono-num text-xl font-bold text-teal-700">{air} gelas</div>
            <div className="h-2.5 bg-teal-100 rounded-full overflow-hidden">
              <div className="h-full bg-teal-600 rounded-full" style={{ width: `${(air / 24) * 100}%` }} />
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div className="bg-white border border-sky-200 rounded-xl p-3 space-y-2">
            <div className="text-xs font-semibold text-slate-500">Banyak Pekerja</div>
            <div className="font-mono-num text-xl font-bold text-sky-800">{workers} pekerja</div>
            <div className="h-2.5 bg-sky-100 rounded-full overflow-hidden">
              <div className="h-full bg-sky-600 rounded-full" style={{ width: `${(workers / 12) * 100}%` }} />
            </div>
          </div>
          <div className="bg-white border border-sky-200 rounded-xl p-3 space-y-2">
            <div className="text-xs font-semibold text-slate-500">Waktu Selesai (Total = 48 orang-hari)</div>
            <div className="font-mono-num text-xl font-bold text-amber-700">{days} hari</div>
            <div className="h-2.5 bg-amber-100 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 rounded-full" style={{ width: `${(days / 24) * 100}%` }} />
            </div>
          </div>
        </div>
      )}

      <label className="block space-y-1 text-xs">
        <div className="flex justify-between font-semibold text-slate-700">
          <span>Geser Faktor Skala</span>
          <span className="font-mono-num text-sky-800">{scaleFactor}×</span>
        </div>
        <input
          type="range"
          min={1}
          max={6}
          value={scaleFactor}
          onChange={(e) => setScaleFactor(Number(e.target.value))}
          className="w-full accent-sky-600 cursor-pointer"
        />
      </label>
    </div>
  );
};
