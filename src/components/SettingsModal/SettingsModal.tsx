import { useState, useEffect, useRef, useCallback } from 'react'
import type { AppSettings, FontChoice, AccentColor } from '../../types'
import styles from './SettingsModal.module.css'
import closeIcon from '../../../assets/icon-close.svg'
import arrowUp from '../../../assets/icon-arrow-up.svg'
import arrowDown from '../../../assets/icon-arrow-down.svg'

interface SettingsModalProps {
  settings: AppSettings
  onApply: (settings: AppSettings) => void
  onClose: () => void
}

const FONT_OPTIONS: { value: FontChoice; label: string; style: string }[] = [
  { value: 'kumbh', label: 'Aa', style: "'Kumbh Sans', sans-serif" },
  { value: 'roboto', label: 'Aa', style: "'Roboto Slab', serif" },
  { value: 'space', label: 'Aa', style: "'Space Mono', monospace" },
]

const COLOR_OPTIONS: { value: AccentColor; hex: string; label: string }[] = [
  { value: 'red', hex: '#f87070', label: 'Red' },
  { value: 'cyan', hex: '#70f3f8', label: 'Cyan' },
  { value: 'purple', hex: '#d881f8', label: 'Purple' },
]

// Selects keyboard-reachable elements (excludes explicit tabIndex=-1)
const FOCUSABLE_SELECTOR =
  'button:not([disabled]):not([tabindex="-1"]), input:not([disabled])'

function TimeInput({
  label,
  value,
  onChange,
}: {
  label: string
  value: number
  onChange: (v: number) => void
}) {
  return (
    <div className={styles.timeInputGroup}>
      <label className={styles.timeLabel}>{label}</label>
      <div className={styles.stepperWrap}>
        <input
          type="number"
          className={styles.stepperInput}
          value={value}
          min={1}
          max={60}
          onChange={e => onChange(Math.min(60, Math.max(1, Number(e.target.value))))}
          aria-label={`${label} duration in minutes`}
        />
        <div className={styles.arrows}>
          <button
            type="button"
            className={styles.arrowBtn}
            onClick={() => onChange(Math.min(60, value + 1))}
            aria-label={`Increase ${label} duration`}
          >
            <img src={arrowUp} alt="" aria-hidden="true" />
          </button>
          <button
            type="button"
            className={styles.arrowBtn}
            onClick={() => onChange(Math.max(1, value - 1))}
            aria-label={`Decrease ${label} duration`}
          >
            <img src={arrowDown} alt="" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default function SettingsModal({ settings, onApply, onClose }: SettingsModalProps) {
  const [times, setTimes] = useState(settings.times)
  const [font, setFont] = useState<FontChoice>(settings.font)
  const [color, setColor] = useState<AccentColor>(settings.color)
  const modalRef = useRef<HTMLDivElement>(null)
  const fontGroupRef = useRef<HTMLDivElement>(null)
  const colorGroupRef = useRef<HTMLDivElement>(null)

  // Move initial focus into the modal when it opens
  useEffect(() => {
    const first = modalRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)
    first?.focus()
  }, [])

  // Escape to close + Tab focus trap (events bubble up from modal content)
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        )
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    },
    [onClose],
  )

  function handleRadioKeyDown<T extends string>(
    e: React.KeyboardEvent<HTMLDivElement>,
    options: T[],
    currentValue: T,
    onChange: (v: T) => void,
    groupRef: React.RefObject<HTMLDivElement | null>,
  ) {
    const currentIdx = options.indexOf(currentValue)
    let nextIdx: number | null = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIdx = (currentIdx + 1) % options.length
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp')
      nextIdx = (currentIdx - 1 + options.length) % options.length
    else if (e.key === 'Home') nextIdx = 0
    else if (e.key === 'End') nextIdx = options.length - 1
    if (nextIdx !== null) {
      e.preventDefault()
      onChange(options[nextIdx])
      const buttons = groupRef.current?.querySelectorAll<HTMLElement>('[role="radio"]')
      buttons?.[nextIdx]?.focus()
    }
  }

  function updateTime(key: keyof typeof times, value: number) {
    setTimes(prev => ({ ...prev, [key]: value }))
  }

  function handleApply() {
    onApply({ times, font, color })
  }

  return (
    <div
      className={styles.overlay}
      onClick={onClose}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={modalRef}
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className={styles.modalHeader}>
          <h2 id="settings-title" className={styles.title}>Settings</h2>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close settings"
          >
            <img src={closeIcon} alt="" aria-hidden="true" />
          </button>
        </div>

        <hr className={styles.divider} />

        {/* Time section */}
        <section className={styles.section} aria-labelledby="time-title">
          <h3 id="time-title" className={styles.sectionTitle}>TIME (MINUTES)</h3>
          <div className={styles.timeInputs}>
            <TimeInput label="pomodoro" value={times.pomodoro} onChange={v => updateTime('pomodoro', v)} />
            <TimeInput label="short break" value={times.shortBreak} onChange={v => updateTime('shortBreak', v)} />
            <TimeInput label="long break" value={times.longBreak} onChange={v => updateTime('longBreak', v)} />
          </div>
        </section>

        <hr className={styles.divider} />

        {/* Font section */}
        <section className={styles.sectionRow} aria-labelledby="font-title">
          <h3 id="font-title" className={styles.sectionTitle}>FONT</h3>
          <div
            ref={fontGroupRef}
            className={styles.fontPicker}
            role="radiogroup"
            aria-labelledby="font-title"
            onKeyDown={e =>
              handleRadioKeyDown(e, FONT_OPTIONS.map(o => o.value), font, setFont, fontGroupRef)
            }
          >
            {FONT_OPTIONS.map(opt => (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={font === opt.value}
                tabIndex={font === opt.value ? 0 : -1}
                className={`${styles.fontBtn} ${font === opt.value ? styles.fontBtnActive : ''}`}
                style={{ fontFamily: opt.style }}
                onClick={() => setFont(opt.value)}
                aria-label={`Font ${opt.value}`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </section>

        <hr className={styles.divider} />

        {/* Color section */}
        <section className={styles.sectionRow} aria-labelledby="color-title">
          <h3 id="color-title" className={styles.sectionTitle}>COLOR</h3>
          <div
            ref={colorGroupRef}
            className={styles.colorPicker}
            role="radiogroup"
            aria-labelledby="color-title"
            onKeyDown={e =>
              handleRadioKeyDown(e, COLOR_OPTIONS.map(o => o.value), color, setColor, colorGroupRef)
            }
          >
            {COLOR_OPTIONS.map(opt => (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={color === opt.value}
                tabIndex={color === opt.value ? 0 : -1}
                className={`${styles.colorBtn} ${color === opt.value ? styles.colorBtnActive : ''}`}
                style={{ backgroundColor: opt.hex }}
                onClick={() => setColor(opt.value)}
                aria-label={`${opt.label} accent color`}
              />
            ))}
          </div>
        </section>

        {/* Apply */}
        <button
          type="button"
          className={styles.applyBtn}
          onClick={handleApply}
        >
          Apply
        </button>
      </div>
    </div>
  )
}
