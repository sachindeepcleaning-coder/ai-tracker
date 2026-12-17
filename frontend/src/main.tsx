import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { initSentry } from './lib/sentry'

// Sentry initializes off the critical path: idle callback (or 3s fallback)
// so error reporting never blocks first paint. The SDK itself is already a
// dynamic import inside initSentry.
if (typeof requestIdleCallback !== 'undefined') {
  requestIdleCallback(() => initSentry(), { timeout: 3000 })
} else {
  setTimeout(initSentry, 0)
}

// Theme: saved choice wins, else follow the OS. Set before first render
// so the shell paints in the right palette (Header toggle flips it live).
try {
  const saved = localStorage.getItem('ai-tracker-theme')
  const dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  if (dark) document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#14110E')
} catch { /* storage/media unavailable: light default */ }

const rootEl = document.getElementById('root')
if (!rootEl) throw new Error('missing #root element')
createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// PWA: offline after first load (cache-first assets, network-first navigation).
// Registered only in production builds; base is /ai-tracker/ on GitHub Pages.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {})
  })
}
