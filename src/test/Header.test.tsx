import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Header from '../components/Header/Header'

describe('Header', () => {
  it('renders the logo heading', () => {
    render(<Header mode="pomodoro" onModeChange={vi.fn()} />)
    expect(screen.getByRole('heading', { name: 'pomodoro', level: 1 })).toBeInTheDocument()
  })

  it('renders all three mode tab buttons', () => {
    render(<Header mode="pomodoro" onModeChange={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'pomodoro' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'short break' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'long break' })).toBeInTheDocument()
  })

  it('marks the active mode tab with aria-pressed=true', () => {
    render(<Header mode="shortBreak" onModeChange={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'short break' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'pomodoro' })).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('button', { name: 'long break' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('calls onModeChange with correct value when tab is clicked', async () => {
    const onChange = vi.fn()
    render(<Header mode="pomodoro" onModeChange={onChange} />)
    await userEvent.click(screen.getByRole('button', { name: 'long break' }))
    expect(onChange).toHaveBeenCalledWith('longBreak')
  })
})
