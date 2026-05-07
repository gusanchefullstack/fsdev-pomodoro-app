import { useState } from 'react'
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

  function updateTime(key: keyof typeof times, value: number) {
    setTimes(prev => ({ ...prev, [key]: value }))
  }

  function handleApply() {
    onApply({ times, font, color })
  }

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-labelledby="settings-title">
      <div className={styles.modal}>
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
          <div className={styles.fontPicker} role="radiogroup" aria-labelledby="font-title">
            {FONT_OPTIONS.map(opt => (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={font === opt.value}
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
          <div className={styles.colorPicker} role="radiogroup" aria-labelledby="color-title">
            {COLOR_OPTIONS.map(opt => (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={color === opt.value}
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
