/// <reference types="node" />
import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { renderHook } from './test-utils.jsx'
import { useModels, compare, allModels, providers, licenseGroups, BENCHMARKS, hasIndependentScore } from '../useModels.js'
import type { ModelFilters } from '../useModels.js'
import type { Model } from '../../lib/types'
import { parsePct, parseQ4, isValidRelease } from '../../lib/parse.js'
import { isOpenWeight } from '../../lib/license.js'
import dataMeta from '../../data.json'

const here = dirname(fileURLToPath(import.meta.url))
const NOTES_PATH = join(here, '../../../public/notes.json')

function renderUseModels(filters: ModelFilters = { q: '', provider: 'all', license: 'all', openOnly: false, maxQ4: 'all', sort: 'rank', releaseWindow: 'all', modelType: 'all', confidence: 'all', hideSparse: false, freeOnly: false }) {
  const { result } = renderHook(() => useModels(filters))
  return result.current as ReturnType<typeof useModels>
}

// minimal renderHook without @testing-library
import * as React from 'react'

describe('useModels wiring — regressions for #1, #2, #5, #8', () => {
  it('exports expected catalog singletons', () => {
    expect(allModels.length).toBe(dataMeta.model_count)
    expect(providers.length).toBeGreaterThan(5)
    expect(licenseGroups.length).toBeGreaterThan(3)
    expect(BENCHMARKS.length).toBe(13)
  })

  it('stats shape uses withQ4 (not avgQ4) and fact-checked counts', () => {
    const { stats } = renderUseModels()
    expect(stats).toHaveProperty('primarySrc')
    expect(stats).toHaveProperty('indep')
    // Both KPIs are counted from the data, never hardcoded.
    // 'aa' is the same org as 'artificial-analysis' — the CSV spells it both
    // ways, and the KPI subtitle names Artificial Analysis.
    const expectedPrimary = allModels.filter((m) => ['vendor', 'huggingface', 'artificial-analysis', 'aa'].includes((m.source || '').toLowerCase())).length
    expect(stats.primarySrc).toBe(expectedPrimary)
    expect(expectedPrimary).toBeGreaterThan(200)
    const expectedIndep = allModels.filter((m) => hasIndependentScore(m)).length
    expect(stats.indep).toBe(expectedIndep)
    expect(stats).toHaveProperty('withQ4')
    expect(stats).not.toHaveProperty('avgQ4')
    expect(stats).toHaveProperty('dated')
    expect(stats.total).toBe(dataMeta.model_count)
    expect(stats.withQ4).toBe(allModels.filter(m => parseQ4(m.full_q4_vram_gb) != null).length)
    // dated counts valid releases only — future/invalid dates never inflate it
    expect(stats.dated).toBe(allModels.filter(m => isValidRelease(m.released)).length)
    expect(stats.withSWE).toBe(allModels.filter(m => parsePct(m.swe_bench_verified) != null).length)
  })

  // Regression: the "Indep. scores" KPI matched the catalog's standard
  // research TODO ("check independent AA/Scale/BenchLM verification"), so 60
  // of the 71 rows it counted were a promise to measure, not a measurement.
  // The rule is frozen at build time (row.indep, parity-gated in data.test.ts);
  // this asserts pending-only rows stay flagged false in the shipped payload.
  it('indep counts only rows that CITE an independent score, not pending checks', () => {
    const idx: Record<string, string> = JSON.parse(readFileSync(NOTES_PATH, 'utf8'))
    const { stats } = renderUseModels()
    // A row whose only mention is a pending check must NOT count.
    const PENDING_CLAUSE = /\b(check|tbd)\b/i
    const pendingOnly = allModels.filter((m) => {
      const notes = String(idx[m.slug] ?? '')
      if (!/check\s+(independent\s+)?AA/i.test(notes)) return false
      const substantive = notes.split(';').filter((c) => !PENDING_CLAUSE.test(c)).join('; ')
      return !/artificial-analysis|\baa\b|scale|benchlm|indep/i.test(substantive)
    })
    expect(pendingOnly.length, 'the catalog still has pending-check rows').toBeGreaterThan(0)
    for (const m of pendingOnly) {
      expect(hasIndependentScore(m), `pending row "${m.model}" must not count`).toBe(false)
    }
    // The count must stay far below the old inflated figure (60-71); it grows
    // only as rows cite new independent scores (e.g. Qwen4-35B-A3B via AA,
    // Gemini Helium via AA — ceiling widened 35 -> 40 on 2026-12-18, 40 -> 45 on 2026-12-25 (Ling-3.3-flash AA score, Agent-Venus vendor comparisons)).
    expect(stats.indep).toBeLessThan(45)
    expect(stats.indep).toBeGreaterThan(0)
  })

  it('primarySrc counts both spellings of Artificial Analysis', () => {
    const { stats } = renderUseModels()
    const aaRows = allModels.filter((m) => ['artificial-analysis', 'aa'].includes((m.source || '').toLowerCase()))
    expect(aaRows.length, 'catalog has AA-sourced rows').toBeGreaterThan(0)
    const aaCounted = allModels.filter((m) =>
      ['vendor', 'huggingface', 'artificial-analysis', 'aa'].includes((m.source || '').toLowerCase())).length
    expect(stats.primarySrc).toBe(aaCounted)
  })

  it('leaderboards: every benchmark has sorted list (down from broken shape mismatch)', () => {
    const { leaderboards } = renderUseModels()
    for (const b of BENCHMARKS) {
      expect(leaderboards, 'leaderboards key').toHaveProperty(b.key)
      const list = leaderboards[b.key]
      expect(Array.isArray(list)).toBe(true)
      // sorted descending
      for (let i = 1; i < list.length; i++) {
        expect(parsePct(list[i - 1][b.key as keyof Model])).toBeGreaterThanOrEqual(parsePct(list[i][b.key as keyof Model]) ?? -1)
      }
    }
  })

  it('hwModels: open-weight Q4 only, sorted by SWE-V', () => {
    const { hwModels } = renderUseModels()
    expect(hwModels.length).toBeGreaterThan(100)
    for (const m of hwModels) {
      expect(isOpenWeight(m.license)).toBe(true)
      expect(parseQ4(m.full_q4_vram_gb)).not.toBeNull()
    }
    // spot check sort
    expect(parsePct(hwModels[0].swe_bench_verified) ?? -1).toBeGreaterThanOrEqual(parsePct(hwModels[hwModels.length - 1].swe_bench_verified) ?? -1)
  })

  it('Explorer filters: license filter uses licenseGroups (not raw licenses)', () => {
    const { filtered } = renderUseModels({ q: '', provider: 'all', license: licenseGroups[0], openOnly: false, maxQ4: 'all', sort: 'rank', releaseWindow: 'all', modelType: 'all', confidence: 'all', hideSparse: false, freeOnly: false })
    expect(filtered.length).toBeGreaterThan(0)
    expect(filtered.length).toBeLessThanOrEqual(allModels.length)
  })

  it('latestModels respects released field (data-completeness edge)', () => {
    const { latestModels } = renderUseModels()
    expect(latestModels.length).toBe(4)
    for (const m of latestModels) expect(isValidRelease(m.released)).toBe(true)
  })

  it('latest sort: real recent dates first, invalid/future/missing sink (rank tiebreak)', () => {
    // Real September releases must beat the previously-broken future/invalid dates.
    const swe2 = { model: 'SWE-2', rank: '265', released: '2026-09-15' } as Model
    const flash = { model: 'DeepSeek V4.1 Flash', rank: '256', released: '2026-09-10' } as Model
    expect(compare(swe2, flash, 'latest')).toBeLessThan(0)
    const future = { model: 'Gemini 3.7 Flash', rank: '99', released: '2027-01-31' } as Model
    const invalid = { model: 'Gemini 3.1 Pro', rank: '98', released: '2026-10-66' } as Model
    const missing = { model: 'No Date', rank: '1', released: null } as Model
    for (const bad of [future, invalid, missing]) {
      expect(compare(flash, bad, 'latest')).toBeLessThan(0)
      expect(compare(bad, flash, 'latest')).toBeGreaterThan(0)
    }
    // Equal dates fall back to rank order.
    expect(compare({ rank: '265', released: '2026-09-15' } as Model, { rank: '266', released: '2026-09-15' } as Model, 'latest')).toBeLessThan(0)
  })

  it('release windows never treat future/invalid dates as recent', () => {
    for (const window of ['7', '30', '90', 'dated']) {
      const { filtered } = renderUseModels({ q: '', provider: 'all', license: 'all', openOnly: false, maxQ4: 'all', sort: 'latest', releaseWindow: window, modelType: 'all', confidence: 'all', hideSparse: false, freeOnly: false })
      for (const m of filtered) expect(isValidRelease(m.released)).toBe(true)
    }
  })

  it('bestFit: dynamic best open-weight ≤32GB by SWE-V (not hardcoded Qwen 27B)', async () => {
    const { bestFit } = renderUseModels()
    expect(bestFit).not.toBeNull()
    const { parseQ4, parsePct } = await import('../../lib/parse.js')
    const { isOpenWeight } = await import('../../lib/license.js')
    expect(isOpenWeight(bestFit.license)).toBe(true)
    expect(parseQ4(bestFit.full_q4_vram_gb)).toBeLessThanOrEqual(32)
    // must be the best SWE-V among ≤32GB open-weight candidates
    const bestSwe = allModels
      .filter((m) => isOpenWeight(m.license) && (parseQ4(m.full_q4_vram_gb) ?? Infinity) <= 32)
      .map((m) => parsePct(m.swe_bench_verified) ?? -1)
      .sort((a, b) => b - a)[0]
    expect(parsePct(bestFit.swe_bench_verified) ?? -1).toBe(bestSwe)
  })
})
