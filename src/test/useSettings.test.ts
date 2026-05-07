import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { loadSettings, saveSettings, DEFAULT_SETTINGS } from '../hooks/useSettings'

// Provide a minimal localStorage mock so this pure-TS file works in any environment
const store: Record<string, string> = {}
const mockStorage = {
  getItem: (key: string) => store[key] ?? null,
  setItem: (key: string, val: string) => { store[key] = val },
  removeItem: (key: string) => { delete store[key] },
  clear: () => Object.keys(store).forEach(k => delete store[k]),
}
vi.stubGlobal('localStorage', mockStorage)

describe('useSettings persistence', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => localStorage.clear())

  it('returns default settings when localStorage is empty', () => {
    expect(loadSettings()).toEqual(DEFAULT_SETTINGS)
  })

  it('saves and reloads settings from localStorage', () => {
    const custom = {
      times: { pomodoro: 30, shortBreak: 10, longBreak: 20 },
      font: 'roboto' as const,
      color: 'cyan' as const,
    }
    saveSettings(custom)
    expect(loadSettings()).toEqual(custom)
  })

  it('falls back to defaults on corrupt localStorage', () => {
    localStorage.setItem('pomodoro-settings', 'not-json{{')
    expect(loadSettings()).toEqual(DEFAULT_SETTINGS)
  })

  it('merges saved data with defaults for partial data', () => {
    localStorage.setItem(
      'pomodoro-settings',
      JSON.stringify({ font: 'space', color: 'purple' }),
    )
    const result = loadSettings()
    expect(result.font).toBe('space')
    expect(result.color).toBe('purple')
    expect(result.times).toEqual(DEFAULT_SETTINGS.times)
  })

  it('does not throw when localStorage.setItem throws', () => {
    const origSetItem = mockStorage.setItem
    mockStorage.setItem = vi.fn(() => { throw new Error('quota') }) as typeof mockStorage.setItem
    expect(() => saveSettings(DEFAULT_SETTINGS)).not.toThrow()
    mockStorage.setItem = origSetItem
  })
})
