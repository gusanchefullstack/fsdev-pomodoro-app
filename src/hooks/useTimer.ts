import { useState, useEffect, useRef, useCallback } from 'react'
import type { TimerMode } from '../types'

export type TimerStatus = 'idle' | 'running' | 'paused' | 'finished'

interface UseTimerReturn {
  secondsLeft: number
  status: TimerStatus
  progress: number
  start: () => void
  pause: () => void
  restart: () => void
}

export function useTimer(mode: TimerMode, durationMinutes: number): UseTimerReturn {
  const totalSeconds = durationMinutes * 60
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds)
  const [status, setStatus] = useState<TimerStatus>('idle')
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const clearTick = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  // Reset when mode or duration changes
  useEffect(() => {
    clearTick()
    setSecondsLeft(durationMinutes * 60)
    setStatus('idle')
  }, [mode, durationMinutes, clearTick])

  useEffect(() => {
    if (status !== 'running') {
      clearTick()
      return
    }

    intervalRef.current = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          clearTick()
          setStatus('finished')
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return clearTick
  }, [status, clearTick])

  const start = useCallback(() => setStatus('running'), [])
  const pause = useCallback(() => setStatus('paused'), [])
  const restart = useCallback(() => {
    clearTick()
    setSecondsLeft(durationMinutes * 60)
    setStatus('idle')
  }, [durationMinutes, clearTick])

  const progress = totalSeconds > 0 ? secondsLeft / totalSeconds : 0

  return { secondsLeft, status, progress, start, pause, restart }
}
