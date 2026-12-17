import React from 'react'
import { Scale, Zap, BarChart3, Radar } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ScatterChart, Scatter, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar as RadarSeries, Legend } from 'recharts'
import { parsePct, parseQ4, fmtDate } from '../lib/parse'
import type { Model } from '../lib/types'

const COLORS = ['#0F5499', '#379A8B', '#5B7A99', '#C89608', '#B3325D', '#8A8073']

type RadarPoint = { bench: string; [model: string]: string | number }

/** Radar data: per-benchmark values for each selected model (unscored → 0). */
const RADAR_BENCHES: { key: keyof Model; label: string }[] = [
  { key: 'swe_bench_verified', label: 'SWE-V' },
  { key: 'terminal_bench', label: 'TB 2.1' },
  { key: 'livecodebench_v6', label: 'LCB V6' },
  { key: 'swe_bench_pro', label: 'SWE-Pro' },
  { key: 'gpqa_diamond', label: 'GPQA-D' },
  { key: 'aime_2026', label: 'AIME' },
]

function radarData(compareModels: Model[]): RadarPoint[] {
  return RADAR_BENCHES.map((b) => {
    const point: RadarPoint = { bench: b.label }
    for (const m of compareModels) {
      point[m.model.split(' ')[0]] = parsePct(m[b.key]) || 0
    }
    return point
  })
}

interface CompareProps {
  compareModels: Model[]
  onBack: () => void
  onClear: () => void
}

type FieldRow = [label: string, fn: (m: Model) => React.ReactNode]

export default function Compare({ compareModels, onBack, onClear }: CompareProps) {
  if (compareModels.length < 2) {
    return (
      <div className="card p-10 text-center">
        <Scale className="mx-auto text-ink/30" aria-hidden="true" />
        <p className="mt-3 font-semibold">Select 2-6 models in Explorer to compare</p>
        <button onClick={onBack} className="mt-3 btn btn-primary" type="button">Go to Explorer</button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <h2 className="text-lg font-bold">Comparison</h2>
        <button onClick={onBack} className="ml-auto btn btn-ghost text-xs" type="button">Back</button>
        <button onClick={onClear} className="btn btn-ghost text-xs" type="button">Clear</button>
      </div>

      <div className="card p-4">
        <h3 className="font-bold mb-3 flex items-center gap-2"><Radar size={16} aria-hidden="true" /> Benchmark profile (radar)</h3>
        <div className="h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData(compareModels)} outerRadius="75%">
              <PolarGrid stroke="rgba(26,23,20,0.15)" />
              <PolarAngleAxis dataKey="bench" tick={{ fontSize: 10, fill: '#6F6455' }} />
              <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 9, fill: '#6F6455' }} />
              {compareModels.map((m, i) => (
                <RadarSeries
                  key={m.id}
                  name={m.model}
                  dataKey={m.model.split(' ')[0]}
                  stroke={COLORS[i % COLORS.length]}
                  fill={COLORS[i % COLORS.length]}
                  fillOpacity={0.15}
                  strokeWidth={2}
                />
              ))}
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-primary)' }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-[11px] text-ink/70 mt-1">Unscored benchmarks plot at 0 — a missing axis is "no data", not a zero score.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="card p-4">
          <h3 className="font-bold mb-3 flex items-center gap-2"><BarChart3 size={16} aria-hidden="true" /> SWE-Bench Verified</h3>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={compareModels.map((m) => ({ name: m.model.split(' ')[0], v: parsePct(m.swe_bench_verified) || 0 }))}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#6F6455' }} interval={0} angle={-20} textAnchor="end" height={60} />
                <YAxis domain={[0, 100]} tick={{ fill: '#6F6455' }} />
                <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-primary)' }} />
                <Bar dataKey="v" fill="#0F5499" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-4">
          <h3 className="font-bold mb-3 flex items-center gap-2"><Zap size={16} aria-hidden="true" /> Q4 VRAM vs Price (bubble)</h3>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" />
                <XAxis type="number" dataKey="q4" name="Q4 GB" tick={{ fill: '#6F6455' }} domain={[0, 'auto']} />
                <YAxis type="number" dataKey="price" name="$ in/M" tick={{ fill: '#6F6455' }} />
                <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-primary)' }} cursor={{ strokeDasharray: '3 3' }} />
                <Scatter data={compareModels
                  .map((m) => ({ q4: parseQ4(m.full_q4_vram_gb), price: m.price_in_usd_per_mtok, name: m.model }))
                  .filter((p) => p.q4 != null && p.price != null)
                }>
                  {compareModels.filter((m) => parseQ4(m.full_q4_vram_gb) != null && m.price_in_usd_per_mtok != null).map((m, i) => <Cell key={m.id} fill={COLORS[i % 4]} />)}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-xs tracking-widest uppercase text-ink/70 border-b border-ink/5">
            <tr><th className="text-left p-3">Field</th>{compareModels.map((m) => <th key={m.id} className="text-left p-3">{m.model}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-ink/5">
            {([
              ['Provider', (m: Model) => m.provider],
              ['Released', (m: Model) => (m.released ? fmtDate(m.released) : '—')],
              ['Params', (m: Model) => `${m.total_parameters} / ${m.active_parameters}`],
              ['Q4 VRAM', (m: Model) => m.full_q4_vram_gb ?? '—'],
              ['License', (m: Model) => m.license],
              ['Context', (m: Model) => m.context_window],
              ['SWE-V', (m: Model) => m.swe_bench_verified ?? '—'],
              ['SWE-Pro', (m: Model) => m.swe_bench_pro ?? '—'],
              ['LCB V6', (m: Model) => m.livecodebench_v6 ?? '—'],
              ['TB 4.1', (m: Model) => m.terminal_bench_4_1 ?? '—'],
              ['TB 4.0', (m: Model) => m.terminal_bench_4 ?? '—'],
              ['TB 2.1', (m: Model) => m.terminal_bench ?? '—'],
              ['Price in/out $/M', (m: Model) => m.price_in_usd_per_mtok != null ? `$${m.price_in_usd_per_mtok}/$${m.price_out_usd_per_mtok}` : '—'],
              ['Price INR', (m: Model) => m.price_in_inr_per_mtok != null ? `₹${m.price_in_inr_per_mtok}/₹${m.price_out_inr_per_mtok}` : '—'],
            ] as FieldRow[]).map(([label, fn]) => (
              <tr key={label} className="hover:bg-ink/[0.03]"><td className="p-3 font-semibold text-ink/70">{label}</td>{compareModels.map((m) => <td key={m.id} className="p-3">{fn(m)}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}