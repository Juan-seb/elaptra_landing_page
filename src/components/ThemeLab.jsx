import { useState } from 'react'
import { THEMES, applyTheme, readThemeFromUrl } from '../theme/theme.js'

// Testing tool, shown only with ?lab=1 in the URL: preset buttons and two color pickers.
export default function ThemeLab() {
  const [brand, setBrand] = useState(() => readThemeFromUrl().brand)
  const [accent, setAccent] = useState(() => readThemeFromUrl().accent)

  function go(b, a, ink) {
    setBrand(b)
    setAccent(a)
    applyTheme(b, a, ink)
  }

  return (
    <div
      role="group"
      aria-label="Theme lab"
      className="fixed bottom-4 right-4 z-50 flex max-w-[90vw] flex-wrap items-center gap-2 rounded-lg border border-line-strong bg-surface p-3 text-sm shadow-md"
    >
      {Object.keys(THEMES).map((name) => (
        <button
          key={name}
          type="button"
          className="min-h-10 rounded-pill border border-line-strong px-3 text-ink"
          onClick={() => go(THEMES[name].brand, THEMES[name].accent, THEMES[name].ink)}
        >
          {name}
        </button>
      ))}
      <input type="color" aria-label="Brand color" value={brand.toLowerCase()} onChange={(e) => go(e.target.value.toUpperCase(), accent)} />
      <input type="color" aria-label="Accent color" value={accent.toLowerCase()} onChange={(e) => go(brand, e.target.value.toUpperCase())} />
    </div>
  )
}
