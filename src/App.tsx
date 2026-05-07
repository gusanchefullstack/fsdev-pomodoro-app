import { useState } from 'react'
import type { TimerMode, AppSettings } from './types'
import { loadSettings, saveSettings } from './hooks/useSettings'
import Header from './components/Header/Header'
import TimerDisplay from './components/TimerDisplay/TimerDisplay'
import SettingsButton from './components/SettingsButton/SettingsButton'
import SettingsModal from './components/SettingsModal/SettingsModal'
import styles from './App.module.css'

const fontClassMap = {
  kumbh: 'font-kumbh',
  roboto: 'font-roboto',
  space: 'font-space',
}

const accentClassMap = {
  red: 'accent-red',
  cyan: 'accent-cyan',
  purple: 'accent-purple',
}

function App() {
  const [settings, setSettings] = useState<AppSettings>(loadSettings)
  const [mode, setMode] = useState<TimerMode>('pomodoro')
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  function handleApplySettings(next: AppSettings) {
    setSettings(next)
    saveSettings(next)
    setIsSettingsOpen(false)
    setMode('pomodoro')
  }

  const themeClasses = [
    fontClassMap[settings.font],
    accentClassMap[settings.color],
  ].join(' ')

  return (
    <div className={`${styles.app} ${themeClasses}`}>
      <Header mode={mode} onModeChange={setMode} />
      <main className={styles.main}>
        <TimerDisplay
          mode={mode}
          durationMinutes={settings.times[mode]}
        />
      </main>
      <SettingsButton onClick={() => setIsSettingsOpen(true)} />
      {isSettingsOpen && (
        <SettingsModal
          settings={settings}
          onApply={handleApplySettings}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}
    </div>
  )
}

export default App
