'use client';
import { useMemo, useState } from 'react';
import { CATEGORIES, TOTAL_SUPPLY, LISTING_PRICE } from '../../lib/tokenomicsData';

type View = 'monthly' | 'quarterly' | 'yearly';
type Mode = 'released' | 'cumulative';
type Unit = 'tokens' | 'pct' | 'usd';

const fmtTokens = (n: number) => Math.round(n).toLocaleString('en-US');
const fmtPct = (n: number) => (n / TOTAL_SUPPLY * 100).toFixed(2) + '%';
const fmtUsd = (n: number) => '$' + Math.round(n * LISTING_PRICE).toLocaleString('en-US');

function periods(view: View): { label: string; from: number; to: number }[] {
  const out = [{ label: 'TGE (Month 0)', from: 0, to: 0 }];
  if (view === 'monthly') { for (let m = 1; m <= 48; m++) out.push({ label: 'Month ' + m, from: m, to: m }); }
  if (view === 'quarterly') { for (let q = 1; q <= 16; q++) out.push({ label: 'Q' + q + ' (M' + ((q - 1) * 3 + 1) + '-' + q * 3 + ')', from: (q - 1) * 3 + 1, to: q * 3 }); }
  if (view === 'yearly') { for (let y = 1; y <= 4; y++) out.push({ label: 'Year ' + y + ' (M' + ((y - 1) * 12 + 1) + '-' + y * 12 + ')', from: (y - 1) * 12 + 1, to: y * 12 }); }
  return out;
}

export default function UnlockExplorer() {
  const [view, setView] = useState<View>('quarterly');
  const [mode, setMode] = useState<Mode>('cumulative');
  const [unit, setUnit] = useState<Unit>('pct');
  const [hover, setHover] = useState<number>(0);

  const rows = useMemo(() => {
    return periods(view).map(p => {
      const vals = CATEGORIES.map(c => {
        if (mode === 'released') { let s = 0; for (let m = p.from; m <= p.to; m++) s += c.monthly[m]; return s; }
        let s = 0; for (let m = 0; m <= p.to; m++) s += c.monthly[m]; return s;
      });
      return { label: p.label, vals, total: vals.reduce((a, b) => a + b, 0) };
    });
  }, [view, mode]);

  const fmt = (n: number) => (unit === 'tokens' ? fmtTokens(n) : unit === 'pct' ? fmtPct(n) : fmtUsd(n));

  // cumulative stacked chart data by month
  const cumByMonth = useMemo(() => {
    const out: number[][] = [];
    for (let m = 0; m <= 48; m++) out.push(CATEGORIES.map(c => c.monthly.slice(0, m + 1).reduce((a, b) => a + b, 0)));
    return out;
  }, []);

  const W = 960, H = 300, padL = 44, padB = 28, padT = 10;
  const bw = (W - padL) / 49;
  const sy = (v: number) => padT + (H - padT - padB) * (1 - v / TOTAL_SUPPLY);
  const btn = (active: boolean) => 'px-3 py-1.5 text-sm rounded-lg border ' + (active ? 'bg-black text-white border-black' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50');
  const hv = cumByMonth[hover];

  return (
    <div>
      {/* Planned release chart */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 mb-10">
        <div className="overflow-x-auto">
          <svg viewBox={'0 0 ' + W + ' ' + H} className="w-full min-w-[640px]" role="img" aria-label="Cumulative circulating supply by month, stacked by allocation">
            {[0, 25, 50, 75, 100].map(p => (
              <g key={p}>
                <line x1={padL} x2={W} y1={sy(TOTAL_SUPPLY * p / 100)} y2={sy(TOTAL_SUPPLY * p / 100)} stroke="#e5e7eb" strokeWidth="1" />
                <text x={padL - 6} y={sy(TOTAL_SUPPLY * p / 100) + 4} textAnchor="end" fontSize="11" fill="#6b7280">{p}%</text>
              </g>
            ))}
            {cumByMonth.map((vals, m) => {
              let acc = 0;
              return (
                <g key={m} onMouseEnter={() => setHover(m)} onClick={() => setHover(m)} style={{ cursor: 'pointer' }}>
                  {vals.map((v, i) => {
                    const y1 = sy(acc + v), y0 = sy(acc); acc += v;
                    return <rect key={i} x={padL + m * bw + 1} y={y1} width={bw - 2} height={Math.max(0, y0 - y1)} fill={CATEGORIES[i].color} opacity={hover === m ? 1 : 0.85} />;
                  })}
                  <rect x={padL + m * bw} y={padT} width={bw} height={H - padT - padB} fill="transparent" />
                  {m % 6 === 0 && <text x={padL + m * bw + bw / 2} y={H - 8} textAnchor="middle" fontSize="11" fill="#6b7280">{m === 0 ? 'TGE' : 'M' + m}</text>}
                </g>
              );
            })}
          </svg>
        </div>
        <div className="mt-4 rounded-xl bg-gray-50 border border-gray-200 p-4">
          <p className="text-sm font-bold text-gray-900 mb-2">
            {hover === 0 ? 'At TGE' : 'Month ' + hover} · circulating {fmtTokens(hv.reduce((a, b) => a + b, 0))} UHR ({fmtPct(hv.reduce((a, b) => a + b, 0))} of supply)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
            {CATEGORIES.map((c, i) => (
              <div key={c.name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-gray-700"><span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: c.color }} />{c.name}</span>
                <span className="text-gray-900 font-semibold">{fmtTokens(hv[i])} <span className="text-gray-500 font-normal">({fmtPct(hv[i])})</span></span>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-3">Hover or tap a bar to see the exact amounts for that month.</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-x-6 gap-y-3 mb-4">
        <div className="flex gap-2 items-center"><span className="text-xs text-gray-500 uppercase tracking-wide">View</span>
          {(['monthly', 'quarterly', 'yearly'] as View[]).map(v => <button key={v} onClick={() => setView(v)} className={btn(view === v)}>{v[0].toUpperCase() + v.slice(1)}</button>)}
        </div>
        <div className="flex gap-2 items-center"><span className="text-xs text-gray-500 uppercase tracking-wide">Show</span>
          <button onClick={() => setMode('released')} className={btn(mode === 'released')}>Released in period</button>
          <button onClick={() => setMode('cumulative')} className={btn(mode === 'cumulative')}>Cumulative</button>
        </div>
        <div className="flex gap-2 items-center"><span className="text-xs text-gray-500 uppercase tracking-wide">Units</span>
          <button onClick={() => setUnit('tokens')} className={btn(unit === 'tokens')}>Tokens</button>
          <button onClick={() => setUnit('pct')} className={btn(unit === 'pct')}>% of supply</button>
          <button onClick={() => setUnit('usd')} className={btn(unit === 'usd')}>USD at $0.02</button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-gray-200 rounded-2xl bg-white">
        <table className="w-full text-xs sm:text-sm">
          <thead>
            <tr className="bg-black">
              <th className="text-left p-3 text-white font-semibold sticky left-0 bg-black">Period</th>
              {CATEGORIES.map(c => <th key={c.name} className="text-right p-3 text-white font-semibold whitespace-nowrap">{c.name.replace(' & ', ' & ')}</th>)}
              <th className="text-right p-3 text-yellow-300 font-bold whitespace-nowrap">Total</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.label} className={i % 2 ? 'bg-gray-50' : 'bg-white'}>
                <td className={'p-3 font-semibold text-gray-900 whitespace-nowrap sticky left-0 ' + (i % 2 ? 'bg-gray-50' : 'bg-white')}>{r.label}</td>
                {r.vals.map((v, j) => <td key={j} className={'p-3 text-right whitespace-nowrap ' + (v === 0 ? 'text-gray-400' : 'text-gray-800')}>{fmt(v)}</td>)}
                <td className="p-3 text-right font-bold text-gray-900 whitespace-nowrap">{fmt(r.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-gray-500 mt-3">USD values multiply token amounts by the $0.02 target listing price. They illustrate arithmetic only and are not a price forecast.</p>
    </div>
  );
}
