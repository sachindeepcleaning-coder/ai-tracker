import React, { useEffect, useRef, useState } from 'react'
import { Search, Award, HardDrive, IndianRupee, Scale, Timer, ArrowLeftRight, Moon, Sun } from 'lucide-react'
import { VERIFIED_AT, INR_PER_USD, recheckLine } from '../lib/parse'

const TABS = [
  { id: 'explorer', label: 'Explorer', icon: Search },
  { id: 'leaderboards', label: 'Leaderboards', icon: Award },
  { id: 'hardware', label: 'Hardware Fit', icon: HardDrive },
  { id: 'cost', label: 'Cost Calculator', icon: IndianRupee },
  { id: 'compare', label: 'Compare', icon: Scale },
  { id: 'tracker', label: 'Tracker', icon: Timer },
  { id: 'gap', label: 'Open vs Closed', icon: ArrowLeftRight },
]

const CSV_URL = 'https://github.com/sachindeepcleaning-coder/ai-tracker/blob/master/coding_benchmarks.csv'
const JSON_URL = 'https://github.com/sachindeepcleaning-coder/ai-tracker/blob/master/frontend/src/data.json'

export default function Header({ tab, onTab, stats, explorerCount }: { tab: string; onTab: (t: string) => void; stats: { total: number }; explorerCount: number }) {
  const navRef = useRef<HTMLDivElement>(null)
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('ai-tracker-theme', next) } catch { /* private mode */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#14110E' : '#FFF1E5')
  }
  // Shell-first render: stats.total is 0 until the catalog lands — show an
  // ellipsis, never "0 models (CSV ranks 1-0…)".
  const totalLabel = stats.total > 0 ? String(stats.total) : '…'

  // Keep the active tab visible when the tab strip overflows on small screens.
  useEffect(() => {
    const btn = navRef.current?.querySelector(`[data-tab="${tab}"]`)
    btn?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }, [tab])

  return (
    <header className="sticky top-0 z-40" style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)' }}>
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-[3px] flex items-center justify-center font-black bg-signal-500 text-white" aria-hidden="true">AI</div>
          <div className="min-w-0">
            <h1 className="text-[15px] md:text-[16px] font-extrabold leading-none tracking-tight">Local AI Coding Models — India</h1>
            <p className="text-[11px] text-ink/70 hidden sm:block">{totalLabel} models (CSV ranks 1-{totalLabel} single source of truth) · {recheckLine()} · ₹{INR_PER_USD}/USD · Private / local-first</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden md:inline-flex items-center gap-1" role="group" aria-label="Download source data">
            <a href={CSV_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost text-xs py-2 px-3">CSV</a>
            <a href={JSON_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost text-xs py-2 px-3">JSON</a>
          </div>
          <span className="hidden md:inline-flex badge bg-signal-500/15 text-signal-600 border-signal-500/30" title={recheckLine()}>Data as of {VERIFIED_AT}</span>
          <span className="badge bg-brass-500/15 text-brass-700 border-brass-500/30 text-[10px]">{totalLabel} models</span>
          <button type="button" onClick={toggleTheme} data-testid="theme-toggle" aria-pressed={theme === 'dark'}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light theme' : 'Dark theme'} className="btn btn-ghost text-xs py-2 px-3">
            {theme === 'dark' ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
            <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>
      <nav ref={navRef} className="max-w-[1400px] mx-auto px-4 md:px-6 pb-3 flex items-center gap-2 overflow-x-auto" aria-label="Dashboard sections">
        {TABS.map((t) => {
          const Icon = t.icon
          const active = tab === t.id
          const count = t.id === 'explorer' ? explorerCount : null
          return (
            <button
              key={t.id}
              data-tab={t.id}
              data-testid={`tab-${t.id}`}
              onClick={() => onTab(t.id)}
              aria-current={active ? 'page' : undefined}
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-[3px] text-sm font-semibold whitespace-nowrap border transition ${active ? 'bg-ink text-bg border-ink' : 'bg-ink/5 text-ink/70 border-ink/10 hover:bg-ink/10 hover:text-ink'}`}
            >
              <Icon size={14} aria-hidden="true" />
              {t.label}
              {count != null && <span className={`ml-1 px-1.5 py-0.5 rounded-[3px] text-xs ${active ? 'bg-bg/20' : 'bg-ink/10'}`}>{count}</span>}
            </button>
          )
        })}
      </nav>
    </header>
  )
}