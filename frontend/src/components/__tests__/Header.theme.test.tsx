import { describe, it, expect, beforeEach } from 'vitest'
import * as React from 'react'
import { createRoot } from 'react-dom/client'
import { act } from 'react'
import Header from '../Header'

function renderHeader() {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root = createRoot(container)
  act(() => { root.render(<Header tab="explorer" onTab={() => {}} stats={{ total: 411 }} explorerCount={411} />) })
  return { container, unmount: () => { act(() => root.unmount()); container.remove() } }
}

describe('Header dark theme toggle', () => {
  beforeEach(() => {
    document.documentElement.dataset.theme = 'light'
    try { localStorage.removeItem('ai-tracker-theme') } catch { /* ignore */ }
  })

  it('toggles data-theme dark/light and persists the choice', () => {
    const { container, unmount } = renderHeader()
    try {
      const btn = container.querySelector('[data-testid="theme-toggle"]') as HTMLButtonElement
      expect(btn).toBeTruthy()
      expect(btn.getAttribute('aria-pressed')).toBe('false')
      act(() => { btn.click() })
      expect(document.documentElement.dataset.theme).toBe('dark')
      expect(localStorage.getItem('ai-tracker-theme')).toBe('dark')
      expect(btn.getAttribute('aria-pressed')).toBe('true')
      act(() => { btn.click() })
      expect(document.documentElement.dataset.theme).toBe('light')
      expect(localStorage.getItem('ai-tracker-theme')).toBe('light')
    } finally { unmount() }
  })
})
