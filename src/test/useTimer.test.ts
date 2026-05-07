import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { useTimer } from '../hooks/useTimer'

describe('useTimer', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('initialises with full duration and idle status', () => {
    const { result } = renderHook(() => useTimer('pomodoro', 25))
    expect(result.current.secondsLeft).toBe(1500)
    expect(result.current.status).toBe('idle')
    expect(result.current.progress).toBe(1)
  })

  it('starts counting down after start()', () => {
    const { result } = renderHook(() => useTimer('pomodoro', 1))

    act(() => result.current.start())
    expect(result.current.status).toBe('running')

    act(() => vi.advanceTimersByTime(3000))
    expect(result.current.secondsLeft).toBe(57)
  })

  it('pauses the countdown', () => {
    const { result } = renderHook(() => useTimer('pomodoro', 1))

    act(() => result.current.start())
    act(() => vi.advanceTimersByTime(5000))

    const atPause = result.current.secondsLeft
    act(() => result.current.pause())
    expect(result.current.status).toBe('paused')

    act(() => vi.advanceTimersByTime(5000))
    expect(result.current.secondsLeft).toBe(atPause)
  })

  it('restarts to full duration', () => {
    const { result } = renderHook(() => useTimer('pomodoro', 1))

    act(() => result.current.start())
    act(() => vi.advanceTimersByTime(10000))
    act(() => result.current.restart())

    expect(result.current.secondsLeft).toBe(60)
    expect(result.current.status).toBe('idle')
  })

  it('reaches finished status when countdown hits zero', () => {
    const { result } = renderHook(() => useTimer('shortBreak', 1))

    act(() => result.current.start())
    act(() => vi.advanceTimersByTime(60000))

    expect(result.current.secondsLeft).toBe(0)
    expect(result.current.status).toBe('finished')
    expect(result.current.progress).toBe(0)
  })

  it('resets when mode changes', () => {
    let mode: 'pomodoro' | 'shortBreak' = 'pomodoro'
    const { result, rerender } = renderHook(() => useTimer(mode, 25))

    act(() => result.current.start())
    act(() => vi.advanceTimersByTime(5000))
    expect(result.current.secondsLeft).toBeLessThan(1500)

    mode = 'shortBreak'
    rerender()
    expect(result.current.secondsLeft).toBe(1500)
    expect(result.current.status).toBe('idle')
  })

  it('resets when durationMinutes changes', () => {
    let duration = 25
    const { result, rerender } = renderHook(() => useTimer('pomodoro', duration))

    act(() => result.current.start())
    act(() => vi.advanceTimersByTime(5000))

    duration = 5
    rerender()
    expect(result.current.secondsLeft).toBe(300)
    expect(result.current.status).toBe('idle')
  })

  it('progress decreases as time elapses', () => {
    const { result } = renderHook(() => useTimer('pomodoro', 1))
    expect(result.current.progress).toBe(1)

    act(() => result.current.start())
    act(() => vi.advanceTimersByTime(30000))

    expect(result.current.progress).toBeCloseTo(0.5, 1)
  })
})
