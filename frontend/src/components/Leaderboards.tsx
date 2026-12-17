import React, { useState } from 'react'
import { Zap, Award, BarChart3, BrainCircuit, ScatterChart as ScatterIcon } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ScatterChart, Scatter as ScatterPoints, Cell } from 'recharts'
import { parsePct, parseQ4, scoreSource, fmtDate, fmtDateFull, DATA_AS_OF } from '../lib/parse'
import { licenseBadge, isOpenWeight } from '../lib/license'
import { BENCHMARKS, allModels } from '../hooks/useModels'
import type { Model } from '../lib/types'

const ICONS: Record<string, typeof Zap> = { zap: Zap, award: Award, chart: BarChart3, brain: BrainCircuit }

/** Analytics scatter: performance vs Q4 VRAM or vs input price, open vs closed. */
const SCATTER_METRICS: { id: string; label: string; y: (m: Model) => number | null; x: (m: Model) => number | null; xLabel: string }[] = [
  { id: 'vram', label: 'SWE-V vs Q4 VRAM', y: (m) => parsePct(m.swe_bench_verified), x: (m) => parseQ4(m.full_q4_vram_gb), xLabel: 'Q4 GB' },
  { id: 'price', label: 'SWE-V vs input price', y: (m) => parsePct(m.swe_bench_verified), x: (m) => m.price_in_usd_per_mtok, xLabel: '$ in / Mtok' },
]

/**
 * The "harness matters" note, DERIVED from the leaderboard lists.
 *
 * The previous text was a frozen snapshot ("TB 2.1 tight 88.3≈88.2≈87.9",
 * "DeepSWE 67.5>66.9>64.3", "best open 38.7% vs proprietary 59.1%") that went
 * stale as the catalog moved — those numbers stopped matching any row, and
 * nothing caught it. Every leader is now read off the same sorted lists the
 * boards render, so the note can never disagree with the boards above it.
 *
 * Exported for unit tests: the note's claims are asserted against the data
 * directly, not scraped out of rendered text.
 */
// eslint-disable-next-line react/only-export-components -- helper exported for vitest
export function frontierNote(leaderboards: Record<string, Model[]>): string {
  // Keep 2-decimal scores (e.g. Vals 65.15) intact; drop trailing zeros.
  const fmt = (n: number) => String(Number(n.toFixed(2)))
  const chain = (key: string, onlyOpen?: boolean) =>
    (leaderboards[key] ?? [])
      .filter((m) => (onlyOpen ? isOpenWeight(m.license) : true))
      .slice(0, 3)
      .map((m) => `${fmt(parsePct(m[key as keyof Model] as string | null) as number)} ${m.model}`)
      .join(' > ')
  return (
    'Current leaders, read straight off the boards above (all figures vendor-reported unless the cell says otherwise): ' +
    `TB 4.1 ${chain('terminal_bench_4_1')} · TB 4.0 ${chain('terminal_bench_4')} · TB 2.1 ${chain('terminal_bench')} · ` +
    `SWE-Pro ${chain('swe_bench_pro')} · LCB ${chain('livecodebench_v6')}. ` +
    `Best open-weight on each: TB 4.1 ${chain('terminal_bench_4_1', true)} · ` +
    `TB 4.0 ${chain('terminal_bench_4', true)} · TB 2.1 ${chain('terminal_bench', true)} · SWE-Pro ${chain('swe_bench_pro', true)}. ` +
    'Scores from different harnesses are not directly comparable — prefer a standardized run for apples-to-apples.'
  )
}

export default function Leaderboards({ leaderboards }: { leaderboards: Record<string, Model[]> }) {
  const [scatterId, setScatterId] = useState('vram')
  const metric = SCATTER_METRICS.find((s) => s.id === scatterId) || SCATTER_METRICS[0]
  const scatterData = allModels
    .map((m) => ({ name: m.model, x: metric.x(m), y: metric.y(m), open: isOpenWeight(m.license) }))
    .filter((p) => p.x != null && p.y != null)

  return (
    <div className="space-y-4">
      <div className="card p-4">
        <div className="flex items-center gap-2 flex-wrap">
          <h2 className="font-bold flex items-center gap-2 text-base"><ScatterIcon size={16} className="text-brass-600" aria-hidden="true" /> Value frontier (analytics)</h2>
          <div className="ml-auto flex gap-1">
            {SCATTER_METRICS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setScatterId(s.id)}
                aria-pressed={scatterId === s.id}
                className={`text-xs px-2.5 py-1 rounded-[3px] border ${scatterId === s.id ? 'bg-brass-500/20 border-brass-500/40 text-brass-700' : 'bg-ink/5 border-ink/10 text-ink/70 hover:bg-ink/10'}`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs text-ink/70 mt-1">{scatterData.length} models with both metrics · ink blue = open-weight · teal = closed/API · Pareto-friendly: up-left is better.</p>
        <div className="mt-3 h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" />
              <XAxis type="number" dataKey="x" name={metric.xLabel} tick={{ fontSize: 10, fill: '#6F6455' }} domain={[0, 'auto']} />
              <YAxis type="number" dataKey="y" name="SWE-V %" tick={{ fontSize: 10, fill: '#6F6455' }} domain={[0, 100]} />
              <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-primary)' }} cursor={{ strokeDasharray: '3 3' }} />
              <ScatterPoints data={scatterData} fill="#0F5499">
                {scatterData.map((p) => <Cell key={p.name} fill={p.open ? '#0F5499' : '#379A8B'} />)}
              </ScatterPoints>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {BENCHMARKS.map((bench) => {
          const Icon = ICONS[bench.icon] || BarChart3
          const data = leaderboards[bench.key] || []
          return (
            <div key={bench.key} className="card p-4">
              <h3 className="font-bold flex items-center gap-2"><Icon size={16} className="text-signal-600" aria-hidden="true" />{bench.title}</h3>
              <p className="text-xs text-ink/70 mb-3">{data.length} scored models · scroll for all · release dates shown where known (as-of {fmtDateFull(DATA_AS_OF)}).</p>
              <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1" aria-label={`${bench.title} rankings`} tabIndex={0}>
                {data.map((m, i) => (
                  <div key={m.id} className="flex items-center gap-3 p-2 rounded-[3px] hover:bg-ink/5 border border-transparent hover:border-ink/10">
                    <span className={`w-7 h-7 rounded-[3px] grid place-items-center text-xs font-black shrink-0 ${i < 3 ? 'bg-brass-500 text-black' : 'bg-ink/10 text-ink/70'}`} aria-hidden="true">{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold truncate">
                        {m.model}
                        {m.released && <span className="ml-1.5 text-[10px] font-mono text-brass-700/80 align-middle" title={m.released_est ? 'Approximate release (inferred from family/provider window)' : 'Released'}>{m.released_est ? '≈' : ''}{fmtDate(m.released)}</span>}
                      </div>
                      <div className="text-xs text-ink/70">{m.provider} · {licenseBadge(m.license).label}</div>
                    </div>
                    <div className="text-sm font-mono font-bold text-signal-600 shrink-0">
                      {m[bench.key as keyof Model]}
                      {scoreSource(m[bench.key as keyof Model]) === 'vendor' ? (
                        <span className="ml-1 align-middle text-[9px] font-sans font-semibold uppercase tracking-wide text-brass-600/80" title="Vendor-reported score (own harness) — not independently standardized">V</span>
                      ) : scoreSource(m[bench.key as keyof Model]) ? (
                        <span className="ml-1 align-middle text-[9px] font-sans font-semibold uppercase tracking-wide text-sage-700/90" title={`Independently standardized (${(scoreSource(m[bench.key as keyof Model]) ?? '').toUpperCase()}) — apples-to-apples`}>i</span>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 h-[220px]">
                <p className="text-[11px] text-ink/70 mb-1">Top 12 shown in chart · full list above.</p>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.slice(0, 12).map((m) => ({ name: m.model.split(' ').slice(0, 2).join(' '), v: parsePct(m[bench.key as keyof Model]) || 0 }))} layout="vertical">
                    <XAxis type="number" domain={[0, 100]} hide />
                    <YAxis dataKey="name" type="category" width={90} tick={{ fontSize: 10, fill: '#6F6455' }} />
                    <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-primary)' }} />
                    <Bar dataKey="v" fill="#0F5499" radius={[0, 2, 2, 0]} barSize={10} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )
        })}
      </div>
      <div className="card p-4">
        <h3 className="font-bold">Note: harness matters</h3>
        <p className="text-sm text-ink/70 mt-1">{frontierNote(leaderboards)}</p>
      </div>
    </div>
  )
}
