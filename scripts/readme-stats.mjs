#!/usr/bin/env node
/**
 * Rewrites the marked stats block in README.md from the CSV + data.json.
 *
 *   node scripts/readme-stats.mjs
 *
 * Replaces everything between <!-- STATS:START --> and <!-- STATS:END -->
 * with: header (Verified <data-as-of>), model count, open-weight count,
 * dated count, and Last Update date — all derived, never hardcoded.
 * Run in CI before build (see .github/workflows/deploy.yml).
 */

import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const CSV_PATH = join(root, 'coding_benchmarks.csv')
const DATA_PATH = join(root, 'frontend/src/data.json')
const README_PATH = join(root, 'README.md')
const FX_PATH = join(root, 'frontend/scripts/fx.json')

function parseCsv(text) {
  const rows = []
  let row = []
  let cell = ''
  let inQuotes = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { cell += '"'; i++ } else inQuotes = false
      } else cell += c
    } else if (c === '"') {
      inQuotes = true
    } else if (c === ',') {
      row.push(cell); cell = ''
    } else if (c === '\n') {
      row.push(cell); cell = ''
      if (row.some((v) => v.trim() !== '')) rows.push(row)
      row = []
    } else if (c !== '\r') {
      cell += c
    }
  }
  row.push(cell)
  if (row.some((v) => v.trim() !== '')) rows.push(row)
  return rows
}

const rows = parseCsv(readFileSync(CSV_PATH, 'utf8'))
const header = rows[0]
const idx = (name) => header.findIndex((h) => h.trim() === name)
const data = rows.slice(1).filter((r) => !String(r[0] ?? '').trim().startsWith('#'))
const li = idx('License/Type')
const lv = idx('Last Verified')

const total = data.length
// Open-weight heuristic — MUST mirror frontend/src/lib/license.ts
// isOpenWeight (single definition of "open"; cross-checked by
// frontend/src/lib/__tests__/license-sync.test.ts). Keep in sync.
const OPEN_HINTS = ['open', 'apache', 'qwen community', 'qwen license', 'openmdw', 'custom (open weights', 'kimi k3 license', 'researchrail', 'openrail', 'llama community']
const CLOSED_HINTS = ['closed', 'proprietary', 'api-only', 'api-tier', 'api (closed)', 'non-public', 'unknown']
function isOpenWeight(lic) {
  const l = String(lic || '').toLowerCase().trim()
  if (!l) return false
  if (l === 'tbd' || l.startsWith('tbd ')) return false
  if (/^(apache|mit)\b/.test(l)) return true
  if (l.includes('ungated')) return true
  if (CLOSED_HINTS.some((h) => l.includes(h))) return false
  if (/(?<!un)gated/.test(l)) return false
  if (/\btbd\b/.test(l)) return false
  if (l.includes('llama') && l.includes('community')) return true
  if (OPEN_HINTS.some((h) => l.includes(h))) return true
  return /\bmit\b/.test(l)
}
const open = data.filter((r) => isOpenWeight(r[li])).length
const verified = data.map((r) => (r[lv] ?? '').trim()).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort()
const asOf = verified[verified.length - 1]
const d = new Date(asOf + 'T00:00:00Z')
const full = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

let dated = null
let rechecked = null
let within30Pct = null
let medianVerified = null
try {
  const dj = JSON.parse(readFileSync(DATA_PATH, 'utf8'))
  dated = dj.all_coding_models.filter((m) => m.released).length
  rechecked = dj.rechecked_count ?? null
  within30Pct = dj.verified_within_30d_pct ?? null
  medianVerified = dj.median_last_verified ?? null
} catch { /* data.json may not exist yet */ }
const medianFull = medianVerified
  ? new Date(medianVerified + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
  : null
// data_as_of is only the newest row; always pair it with the distribution.
const freshness = within30Pct == null ? '' : ` Freshness: **${within30Pct}% of rows verified within 30 days** of that date${medianFull ? ` (median Last Verified **${medianFull}**)` : ''} — the as-of date alone is just the newest row.`

// FX rate from the single config (scripts/fx.json); the STATS block never
// hardcodes it. Displayed as-given (2dp); as_of rendered like other dates.
const fx = JSON.parse(readFileSync(FX_PATH, 'utf8'))
const fxRate = fx.fx_usd_inr
if (typeof fxRate !== 'number' || !(fxRate > 0)) {
  console.error('readme-stats: fx.json fx_usd_inr must be a positive number')
  process.exit(1)
}
const fxAsOf = new Date((fx.as_of ?? '') + 'T00:00:00Z')
  .toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

const block = `# AI Knowledge Base — India Local & Private AI (Verified ${full})

**Scope:** Coding models for local/private deployment in India — open-weight models plus closed/API-only models tracked for comparison — models, benchmarks, pricing, hardware, and cost to serve. **${total} models** (CSV ranks 1-${total}, single source of truth), **${open} open-weight** and **${total - open} closed/API-only**, ${dated == null ? 'release dates in data.json' : `**${dated} with release dates`} — data as of **${full}**.${freshness} All file prices use **₹${fxRate}/USD** (standardized ${fxAsOf}). All benchmark scores are **vendor-reported** unless marked \`AA\` / \`Scale\` / \`BenchLM\` independent. **Last Update: ${full}.**`

const readme = readFileSync(README_PATH, 'utf8')
const start = '<!-- STATS:START -->'
const end = '<!-- STATS:END -->'
const si = readme.indexOf(start)
const ei = readme.indexOf(end)
if (si === -1 || ei === -1 || ei < si) {
  console.error('readme-stats: STATS markers not found in README.md')
  process.exit(1)
}
writeFileSync(README_PATH, readme.slice(0, si + start.length) + '\n' + block + '\n' + readme.slice(ei))
console.log(`readme-stats: ${total} models, ${open} open, dated ${dated}, as of ${asOf}`)

// INTRO block: the one-paragraph summary under the STATS block. It used to be
// hand-written and drifted (it still said "302 models ... fact-checked Oct 8"
// long after the catalog passed 300 rows). Now derived from the same source as
// the STATS block, with the recheck line worded EXACTLY like the site's
// parse.recheckLine() so the two can be asserted equal in a test.
{
  const recheckLine = rechecked == null
    ? `Data as of ${full}`
    : `Data as of ${full} · ${rechecked} of ${total} rows re-checked against primary sources that day` + (within30Pct == null ? '' : ` · ${within30Pct}% of rows verified within 30 days of that date`)
  const intro = `**ai-tracker** — coding-model catalog for local/private deployment in India (${open} open-weight, ${total - open} closed/API-only for comparison): benchmarks, Q4 VRAM, ₹ pricing, and hardware fit. **${total} models** (CSV ranks 1-${total}). ${recheckLine}.`
  const readme2 = readFileSync(README_PATH, 'utf8')
  const iStart = '<!-- INTRO:START -->'
  const iEnd = '<!-- INTRO:END -->'
  const isi = readme2.indexOf(iStart)
  const iei = readme2.indexOf(iEnd)
  if (isi === -1 || iei === -1 || iei < isi) {
    console.error('readme-stats: INTRO markers not found in README.md')
    process.exit(1)
  }
  writeFileSync(README_PATH, readme2.slice(0, isi + iStart.length) + '\n' + intro + '\n' + readme2.slice(iei))
}

// Frontend README count markers (same run, never stale): replaces the inner
// text of <!-- MODELS:START -->…<!-- MODELS:END --> and
// <!-- RANKS:START -->…<!-- RANKS:END -->. Fails loudly if the markers vanish.
{
  const FREADME_PATH = join(root, 'frontend/README.md')
  let freadme = readFileSync(FREADME_PATH, 'utf8')
  const fill = (text, marker, value) => {
    const re = new RegExp(`<!-- ${marker}:START -->.*?<!-- ${marker}:END -->`)
    if (!re.test(text)) {
      console.error(`readme-stats: marker ${marker} not found in frontend/README.md`)
      process.exit(1)
    }
    return text.replace(re, `<!-- ${marker}:START -->${value}<!-- ${marker}:END -->`)
  }
  freadme = fill(freadme, 'MODELS', `~${total} models`)
  freadme = fill(freadme, 'RANKS', `1-${total}`)
  writeFileSync(FREADME_PATH, freadme)
}
