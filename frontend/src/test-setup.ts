declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean | undefined
}
export {}
globalThis.IS_REACT_ACT_ENVIRONMENT = true
if (typeof Element !== 'undefined' && !Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = () => {}
}
// recharts ResponsiveContainer requires ResizeObserver (missing in jsdom)
if (typeof (globalThis as Record<string, unknown>).ResizeObserver === 'undefined') {
  ;(globalThis as Record<string, unknown>).ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
}

// Anchor parse helpers to the committed catalog (test-only; production gets
// the anchor from the fetched public/data.json via useModels).
import catalog from './data.json'
import { setDataAnchor } from './lib/parse'
{
  const c = catalog as { data_as_of: string; verified_within_30d_pct?: number; all_coding_models: { last_verified: string | null }[] }
  setDataAnchor(c.data_as_of, c.all_coding_models.filter((m) => m.last_verified === c.data_as_of).length, c.all_coding_models.length, c.verified_within_30d_pct ?? null)
}
