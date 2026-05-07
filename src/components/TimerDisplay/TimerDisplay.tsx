import type { TimerMode } from '../../types'
import { useTimer } from '../../hooks/useTimer'
import styles from './TimerDisplay.module.css'

interface TimerDisplayProps {
  mode: TimerMode
  durationMinutes: number
}

// SVG ring geometry
const VIEWBOX = 339
const CENTER = VIEWBOX / 2
const RADIUS = 154
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function TimerDisplay({ mode, durationMinutes }: TimerDisplayProps) {
  const { secondsLeft, status, progress, start, pause, restart } = useTimer(mode, durationMinutes)

  const strokeDashoffset = CIRCUMFERENCE * (1 - progress)

  function handleButtonClick() {
    if (status === 'running') {
      pause()
    } else if (status === 'finished') {
      restart()
    } else {
      start()
    }
  }

  function getButtonLabel(): string {
    if (status === 'running') return 'PAUSE'
    if (status === 'finished') return 'RESTART'
    return 'START'
  }

  return (
    <div className={styles.wrapper}>
      {/* Outer decorative ring with shadow */}
      <div className={styles.outerRing} aria-hidden="true" />

      {/* Inner circle with SVG ring and time */}
      <div className={styles.innerCircle}>
        <svg
          className={styles.svg}
          viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
          aria-hidden="true"
        >
          {/* Background track */}
          <circle
            className={styles.track}
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            strokeWidth="10"
          />
          {/* Progress arc */}
          <circle
            className={styles.progress}
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            transform={`rotate(-90 ${CENTER} ${CENTER})`}
          />
        </svg>

        <div className={styles.content}>
          <time
            className={styles.time}
            dateTime={`PT${Math.floor(secondsLeft / 60)}M${secondsLeft % 60}S`}
            aria-label={`${Math.floor(secondsLeft / 60)} minutes ${secondsLeft % 60} seconds remaining`}
          >
            {formatTime(secondsLeft)}
          </time>
          <button
            type="button"
            className={styles.actionBtn}
            onClick={handleButtonClick}
            aria-label={`${getButtonLabel()} timer`}
          >
            {getButtonLabel()}
          </button>
        </div>
      </div>
    </div>
  )
}
