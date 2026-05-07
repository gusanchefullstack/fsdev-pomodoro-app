import type { AppSettings } from '../types'

const STORAGE_KEY = 'pomodoro-settings'

export const DEFAULT_SETTINGS: AppSettings = {
  times: {
    pomodoro: 25,
    shortBreak: 5,
    longBreak: 15,
  },
  font: 'kumbh',
  color: 'red',
}

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_SETTINGS
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function saveSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  } catch {
    // ignore storage errors
  }
}
