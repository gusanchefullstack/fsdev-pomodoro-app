import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import SettingsModal from '../components/SettingsModal/SettingsModal'
import { DEFAULT_SETTINGS } from '../hooks/useSettings'

const defaultProps = {
  settings: DEFAULT_SETTINGS,
  onApply: vi.fn(),
  onClose: vi.fn(),
}

describe('SettingsModal', () => {
  it('renders the dialog with correct default time values', () => {
    render(<SettingsModal {...defaultProps} />)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    // spinbutton is the ARIA role for number inputs
    const spinners = screen.getAllByRole('spinbutton')
    expect(spinners[0]).toHaveValue(25)  // pomodoro
    expect(spinners[1]).toHaveValue(5)   // short break
    expect(spinners[2]).toHaveValue(15)  // long break
  })

  it('calls onClose when the × button is clicked', async () => {
    const onClose = vi.fn()
    render(<SettingsModal {...defaultProps} onClose={onClose} />)
    await userEvent.click(screen.getByRole('button', { name: /close settings/i }))
    expect(onClose).toHaveBeenCalledOnce()
  })

  it('calls onApply with updated settings when Apply is clicked', async () => {
    const onApply = vi.fn()
    render(<SettingsModal {...defaultProps} onApply={onApply} />)

    // Change pomodoro time to 30 via fireEvent (number inputs behave better this way)
    const spinners = screen.getAllByRole('spinbutton')
    fireEvent.change(spinners[0], { target: { value: '30' } })

    // Select cyan color
    await userEvent.click(screen.getByRole('radio', { name: /cyan/i }))

    // Select roboto font
    await userEvent.click(screen.getByRole('radio', { name: /font roboto/i }))

    await userEvent.click(screen.getByRole('button', { name: /apply/i }))

    expect(onApply).toHaveBeenCalledWith(
      expect.objectContaining({
        times: expect.objectContaining({ pomodoro: 30 }),
        color: 'cyan',
        font: 'roboto',
      }),
    )
  })

  it('increments pomodoro time via up arrow', async () => {
    render(<SettingsModal {...defaultProps} />)
    await userEvent.click(screen.getByRole('button', { name: 'Increase pomodoro duration' }))
    expect(screen.getAllByRole('spinbutton')[0]).toHaveValue(26)
  })

  it('decrements pomodoro time via down arrow', async () => {
    render(<SettingsModal {...defaultProps} />)
    await userEvent.click(screen.getByRole('button', { name: 'Decrease pomodoro duration' }))
    expect(screen.getAllByRole('spinbutton')[0]).toHaveValue(24)
  })

  it('active font button has aria-checked=true', () => {
    render(<SettingsModal {...defaultProps} />)
    // Default font is kumbh
    expect(screen.getByRole('radio', { name: /font kumbh/i })).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('radio', { name: /font roboto/i })).toHaveAttribute('aria-checked', 'false')
  })

  it('active color button has aria-checked=true', () => {
    render(<SettingsModal {...defaultProps} />)
    // Default color is red
    expect(screen.getByRole('radio', { name: /red accent/i })).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('radio', { name: /cyan accent/i })).toHaveAttribute('aria-checked', 'false')
  })
})
