import type { TimerMode } from '../../types'
import styles from './Header.module.css'

const MODES: { value: TimerMode; label: string }[] = [
  { value: 'pomodoro', label: 'pomodoro' },
  { value: 'shortBreak', label: 'short break' },
  { value: 'longBreak', label: 'long break' },
]

interface HeaderProps {
  mode: TimerMode
  onModeChange: (mode: TimerMode) => void
}

export default function Header({ mode, onModeChange }: HeaderProps) {
  return (
    <header className={styles.header}>
      <h1 className={styles.logo}>pomodoro</h1>
      <nav className={styles.nav} aria-label="Timer mode">
        <ul className={styles.tabList} role="list">
          {MODES.map(({ value, label }) => (
            <li key={value}>
              <button
                type="button"
                className={`${styles.tab} ${mode === value ? styles.tabActive : ''}`}
                onClick={() => onModeChange(value)}
                aria-pressed={mode === value}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
