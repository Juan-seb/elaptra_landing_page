import { useState } from 'react'
import { useLang } from '../i18n/LangContext.jsx'
import { applyTheme, readThemeFromUrl, saveMode } from '../theme/theme.js'
import Icon from './ui/Icon.jsx'

export default function ModeToggle() {
  const { t } = useLang()
  const [mode, setMode] = useState(document.documentElement.dataset.mode)

  function toggle() {
    const next = document.documentElement.dataset.mode === 'dark' ? 'light' : 'dark'
    const { brand, accent, ink } = readThemeFromUrl()
    applyTheme(brand, accent, ink, next)
    saveMode(next)
    setMode(next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t(mode === 'dark' ? 'nav.light' : 'nav.dark')}
      className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-muted hover:bg-surface-tint hover:text-ink"
    >
      <Icon name={mode === 'dark' ? 'sun' : 'moon'} className="h-5 w-5" />
    </button>
  )
}
