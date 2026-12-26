import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'

beforeEach(() => {
  localStorage.clear()
  sessionStorage.clear()
  window.location.hash = ''
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo // jsdom has no real page to scroll
})
afterEach(cleanup)
