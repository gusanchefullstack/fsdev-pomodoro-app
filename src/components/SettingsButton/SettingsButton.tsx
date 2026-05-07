import styles from './SettingsButton.module.css'
import settingsIcon from '../../../assets/icon-settings.svg'

interface SettingsButtonProps {
  onClick: () => void
}

export default function SettingsButton({ onClick }: SettingsButtonProps) {
  return (
    <button
      type="button"
      className={styles.btn}
      onClick={onClick}
      aria-label="Open settings"
    >
      <img src={settingsIcon} alt="" aria-hidden="true" width="28" height="28" />
    </button>
  )
}
