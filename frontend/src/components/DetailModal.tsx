import React, { useRef, useEffect } from 'react'
import { X, ArrowUpRight } from 'lucide-react'
import { licenseBadge } from '../lib/license'
import { fmtDateFull, scoreSource, verificationAge } from '../lib/parse'
import { BENCH_COLUMNS } from '../lib/benchmarks'
import { DataQualityBadge } from './DataQualityBadge'
import { useModelNote } from '../hooks/useModels'
import type { Model } from '../lib/types'

const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'

interface DetailModalProps {
  detail: Model
  onClose: () => void
  onToggleCompare: (id: string) => void
  inCompare: boolean
}

export default function DetailModal({ detail, onClose, onToggleCompare, inCompare }: DetailModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  // Full provenance text, deferred to notes.json and fetched on first open.
  const note = useModelNote(detail.slug)
  // A wall of dashes looks broken: when no benchmark exists at all, show one
  // honest empty-state instead of eleven empty cells. Column list is shared
  // with the Explorer card (lib/benchmarks.ts) so the two can never diverge.
  const benches: [string, string | null][] = BENCH_COLUMNS.map((c) => [c.label, detail[c.key] as string | null])
  const hasAnyBench = benches.some(([, v]) => v != null && v !== '')

  useEffect(() => {
    const panel = panelRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab' || !panel) return
      // Focus trap: keep Tab / Shift+Tab inside the dialog.
      const focusables = [...panel.querySelectorAll(FOCUSABLE)].filter((el) => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true') as HTMLElement[]
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement
      if (e.shiftKey && (active === first || !panel.contains(active))) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (active === last || !panel.contains(active))) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    // Move keyboard focus into the dialog (first focusable, usually the close button).
    const firstFocusable = panel?.querySelector(FOCUSABLE) as HTMLElement | null
    firstFocusable?.focus()

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [detail])

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4 bg-[#0A0A09]/85" onClick={onClose}>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="model-detail-title"
        onClick={(e) => e.stopPropagation()}
        className="card w-full max-w-2xl max-h-[85vh] overflow-auto p-5"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono bg-ink/10 border border-ink/10 rounded-md px-1.5 py-0.5">#{detail.rank}</span>
              <span className={`badge ${licenseBadge(detail.license).cls}`}>{licenseBadge(detail.license).label}</span>
              {detail.is_orchestrator && <span className="badge bg-brass-500/15 text-brass-700 border-brass-500/30" role="status" aria-label="Orchestrator model">Orchestrator</span>}
              <DataQualityBadge confidence={detail.confidence} source={detail.source} />
              <span className="text-xs text-ink/70">{detail.provider}</span>
              {detail.model_type && <span className="badge bg-ink/5 text-ink/70 border-ink/10">{detail.model_type}</span>}
            </div>
            <h3 id="model-detail-title" className="text-lg font-extrabold mt-2">{detail.model}</h3>
            <p className="text-sm text-ink/70">{detail.total_parameters} {detail.active_parameters !== 'Unknown' && detail.active_parameters ? `/ ${detail.active_parameters} active` : ''} · {detail.context_window} · Q4 {detail.full_q4_vram_gb ?? '—'} GB</p>
            <p className="text-xs text-ink/70 mt-1">Source: {detail.source ?? '—'} · Last verified: {detail.last_verified ?? '—'}{detail.last_verified ? ` (${verificationAge(detail.last_verified)} old)` : ''} · Confidence: {detail.confidence ?? '—'}</p>
            {note && (
              <div className="mt-2 bg-ink/5 rounded-[3px] border border-ink/5 p-3" data-testid="provenance-note">
                <div className="text-[11px] uppercase tracking-wide text-ink/70 font-bold">Provenance note</div>
                <p className="text-xs text-ink/70 mt-1 leading-relaxed">{note}</p>
              </div>
            )}
          </div>
          <button onClick={onClose} aria-label="Close model details" title="Close (Esc)" className="w-8 h-8 rounded-[3px] bg-ink/5 border border-ink/10 grid place-items-center hover:bg-ink/10">
            <X size={14} aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-4">
          {hasAnyBench ? (
            benches.map(([k, v]) => (
              <div key={k} className="bg-ink/5 rounded-[3px] p-3 border border-ink/5 text-center">
                <div className="text-[11px] tracking-widest font-bold text-ink/70">{k}</div>
                <div className="font-bold">{v || '—'}</div>
                {v && scoreSource(v) === 'vendor' && <div className="text-[9px] uppercase tracking-wide text-brass-600/80 mt-0.5">vendor-reported</div>}
                {v && ['aa', 'scale', 'benchlm'].includes(scoreSource(v) ?? '') && <div className="text-[9px] uppercase tracking-wide text-sage-700/90 mt-0.5">independent</div>}
              </div>
            ))
          ) : (
            <div className="col-span-full bg-ink/5 rounded-[3px] p-3 border border-ink/5 text-center text-sm text-ink/70" data-testid="no-benches">
              No benchmark scores published yet for this model.
            </div>
          )}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
          <div className="bg-ink/5 rounded-[3px] p-3 border border-ink/5">
            <div className="text-xs text-ink/70">Price (USD / Mtok)</div>
            <div className="font-mono font-bold">{detail.price_in_usd_per_mtok != null ? `$${detail.price_in_usd_per_mtok} → $${detail.price_out_usd_per_mtok}` : '— (local/free)'}{detail.price_band && detail.price_band !== 'unknown' ? ` · ${detail.price_band}` : ''}</div>
            <div className="text-xs text-ink/70">INR: {detail.price_in_inr_per_mtok != null ? `₹${detail.price_in_inr_per_mtok} → ₹${detail.price_out_inr_per_mtok}` : '—'}</div>
            <div className="text-xs text-ink/70">Q4 {detail.full_q4_vram_gb ?? '—'} GB · ctx {detail.context_window}</div>
          </div>
          <div className="bg-ink/5 rounded-[3px] p-3 border border-ink/5">
            <div className="text-xs text-ink/70">License notes / Context</div>
            <div className="font-bold break-words">{detail.license}</div>
            <div className="text-xs text-ink/70">
              {detail.is_free ? 'Free tier' : 'Paid API'}
              {detail.released && <> · {detail.released_est ? 'Released ≈' : 'Released'} {fmtDateFull(detail.released)}</>}
            </div>
          </div>
        </div>

        <div className="mt-4 flex gap-2 flex-wrap">
          <button type="button" onClick={() => { onToggleCompare(detail.id); onClose() }} className="btn btn-primary text-sm">{inCompare ? 'Remove from compare' : 'Add to compare'}</button>
          <button type="button" onClick={onClose} className="btn btn-ghost text-sm">Close</button>
          <a href={detail.hf_url ?? `https://huggingface.co/models?search=${encodeURIComponent(detail.model)}`} target="_blank" rel="noopener noreferrer" title={detail.hf_url ?? 'Search Hugging Face'} className="ml-auto btn btn-ghost text-sm">{detail.hf_url ? 'Weights' : 'Open HF'} <ArrowUpRight size={12} aria-hidden="true" /></a>
          {detail.source_url && <a href={detail.source_url} target="_blank" rel="noopener noreferrer" title={detail.source_url} className="btn btn-ghost text-sm">Source <ArrowUpRight size={12} aria-hidden="true" /></a>}
          <a href={`https://www.google.com/search?q=${encodeURIComponent(detail.model + ' pricing per million tokens')}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost text-sm">Pricing <ArrowUpRight size={12} aria-hidden="true" /></a>
          <a href={`https://www.google.com/search?q=${encodeURIComponent(detail.model + ' paper technical report')}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost text-sm">Paper <ArrowUpRight size={12} aria-hidden="true" /></a>
        </div>
        <p className="text-xs text-ink/70 mt-3">Scores vendor-reported unless AA/Scale/BenchLM. SWE-bench Verified contaminated per OpenAI Feb 2026 — prefer SWE-Pro Scale standardized for apples-to-apples.</p>
      </div>
    </div>
  )
}