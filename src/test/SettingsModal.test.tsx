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
    expect(screen.getByRole('spinbutton', { name: /pomodoro duration/i })).toHaveValue(25)
    expect(screen.getByRole('spinbutton', { name: /short break duration/i })).toHaveValue(5)
    expect(screen.getByRole('spinbutton', { name: /long break duration/i })).toHaveValue(15)
  })

  it('calls onClose when the × button is clicked', async () => {
    const onClose = vi.fn()
    render(<SettingsModal {...defaultProps} onClose={onClose} />)
    await userEvent.click(screen.getByRole('button', { name: /close settings/i }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('calls onClose when the Escape key is pressed', async () => {
    const onClose = vi.fn()
    render(<SettingsModal {...defaultProps} onClose={onClose} />)
    await userEvent.keyboard('{Escape}')
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('calls onClose when the overlay is clicked', async () => {
    const onClose = vi.fn()
    render(<SettingsModal {...defaultProps} onClose={onClose} />)
    // Click the overlay (the outermost element, not the modal card)
    const overlay = screen.getByRole('dialog').parentElement!
    await userEvent.click(overlay, { skipHover: true })
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('calls onApply with updated settings when Apply is clicked', async () => {
    const onApply = vi.fn()
    render(<SettingsModal {...defaultProps} onApply={onApply} />)

    // Change pomodoro time to 30 via fireEvent (number inputs behave better this way)
    fireEvent.change(screen.getByRole('spinbutton', { name: /pomodoro duration/i }), {
      target: { value: '30' },
    })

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
    expect(screen.getByRole('spinbutton', { name: /pomodoro duration/i })).toHaveValue(26)
  })

  it('decrements pomodoro time via down arrow', async () => {
    render(<SettingsModal {...defaultProps} />)
    await userEvent.click(screen.getByRole('button', { name: 'Decrease pomodoro duration' }))
    expect(screen.getByRole('spinbutton', { name: /pomodoro duration/i })).toHaveValue(24)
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

  it('font radiogroup responds to arrow key navigation', async () => {
    render(<SettingsModal {...defaultProps} />)
    const kumbhBtn = screen.getByRole('radio', { name: /font kumbh/i })
    kumbhBtn.focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByRole('radio', { name: /font roboto/i })).toHaveAttribute('aria-checked', 'true')
    expect(kumbhBtn).toHaveAttribute('aria-checked', 'false')
  })
})
