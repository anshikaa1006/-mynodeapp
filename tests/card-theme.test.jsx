// @vitest-environment jsdom
// Runtime validation coverage for card theme synchronization.
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from '../src/App.jsx'

describe('profile card theme controls', () => {
  let container
  let root

  beforeEach(() => {
    window.history.replaceState({}, '', '/dashboard')
    window.localStorage.clear()
    container = document.createElement('div')
    document.body.append(container)
    root = createRoot(container)
  })

  afterEach(() => {
    act(() => root.unmount())
    container.remove()
  })

  it('starts in dark mode and keeps the card and navbar toggles synchronized', async () => {
    await act(async () => root.render(<App />))

    const card = container.querySelector('.profile-card')
    const cardToggle = container.querySelector('.profile-card__toggle')
    const navbarToggle = container.querySelector('.topbar .theme-toggle')

    expect(container.querySelector('.theme-root').getAttribute('data-theme')).toBe('dark')
    expect(card.textContent).toContain('Anshika Attri')
    expect(cardToggle.textContent).toBe('ON')
    expect(card.classList.contains('profile-card--dark')).toBe(true)

    await act(async () => cardToggle.click())
    expect(cardToggle.textContent).toBe('OFF')
    expect(navbarToggle.getAttribute('aria-label')).toBe('Switch to dark mode')
    expect(container.querySelector('.theme-root').getAttribute('data-theme')).toBe('light')

    await act(async () => navbarToggle.click())
    expect(cardToggle.textContent).toBe('ON')
    expect(navbarToggle.getAttribute('aria-label')).toBe('Switch to light mode')
    expect(container.querySelector('.theme-root').getAttribute('data-theme')).toBe('dark')
  })
})
