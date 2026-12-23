// Theme engine: two brand colors in (plus an optional ink), every token out, with contrast guaranteed.
// ink = the near-black used for text and the footer. Without it, text is derived from the brand color.
// Pure functions first (testable in Node), then the functions that touch the page.

export const DEFAULT_THEME = 'elaptra'
export const DEFAULT_MODE = 'auto' // first visit: 'auto' follows the visitor's device; or force 'dark' / 'light'
const MODE_KEY = 'elaptra-mode'

export const THEMES = {
  elaptra: { brand: '#1737E2', accent: '#BCCCFD', ink: '#101435' },
  navy: { brand: '#061C45', accent: '#07E9C8' }, // the first ELAPTRA palette
  forest: { brand: '#123B34', accent: '#B08D57' },
  coral: { brand: '#0E0E10', accent: '#FF5A36' },
  azure: { brand: '#0B1F3A', accent: '#2F6FED' },
  violet: { brand: '#2A1B5B', accent: '#B79CFF' },
  sun: { brand: '#F2C230', accent: '#1B1B1B' },
}

const W = '#FFFFFF'
const K = '#000000'

export function hexToRgb(h) {
  let s = h.replace('#', '')
  if (s.length === 3) s = s.split('').map((c) => c + c).join('')
  return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)]
}

export function rgbToHex(c) {
  return (
    '#' +
    c
      .map((v) => {
        const s = Math.max(0, Math.min(255, Math.round(v))).toString(16)
        return s.length < 2 ? '0' + s : s
      })
      .join('')
      .toUpperCase()
  )
}

// mix(a, b, pct): pct percent of a, the rest of b, in sRGB
export function mix(a, b, pct) {
  const A = hexToRgb(a)
  const B = hexToRgb(b)
  return rgbToHex(A.map((v, i) => (v * pct) / 100 + (B[i] * (100 - pct)) / 100))
}

export function lum(h) {
  const c = hexToRgb(h).map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}

export function contrast(a, b) {
  const la = lum(a)
  const lb = lum(b)
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

// Move `color` toward black (on light backgrounds) or white (on dark ones) until it reaches `min`
// against every background in the list.
export function ensure(color, bgs, min) {
  const target = lum(bgs[0]) > 0.4 ? K : W
  let out = color
  let pct = 100
  while (pct > 0 && Math.min(...bgs.map((b) => contrast(out, b))) < min) {
    pct -= 2
    out = mix(color, target, pct)
  }
  return out
}

// First color of `list` that reaches `min` on `bg`; otherwise white or black, whichever is stronger.
export function prefer(bg, list, min) {
  for (const c of list) if (contrast(c, bg) >= min) return c
  return contrast(W, bg) >= contrast(K, bg) ? W : K
}

export function tokens(brand, accent, ink, mode = 'light') {
  const alt = mix(brand, W, 4)
  const text = ensure(ink || brand, [W, alt], 7)
  // Dark mode: the page is a deep version of the ink, and every neutral is tinted with the accent,
  // so grays, borders and chips stay in the same blue family.
  let page = mix(ink || text, K, 78)
  while (lum(page) > 0.02) page = mix(page, K, 80)
  // In dark mode the brand block is toned down, so it stands out without glaring.
  let darkBg = mode === 'dark' ? mix(brand, page, 58) : brand
  let n = 0
  while (lum(darkBg) > 0.1 && n < 20) {
    darkBg = mix(darkBg, K, 85)
    n++
  }
  const dSurf = mix(W, darkBg, 8)
  const dLine = mix(W, darkBg, 18)
  const glow = ink ? darkBg : mix(darkBg, accent, 88)
  const soft = mix(accent, W, ink ? 40 : 14)
  const nightBg = ink || darkBg
  const nightLine = mix(W, nightBg, 18)
  const light = {
    '--brand': brand,
    '--accent': accent,
    '--bg': W,
    '--surface': W,
    '--surface-alt': alt,
    '--surface-tint': mix(brand, W, 8),
    '--border': mix(brand, W, 14),
    '--border-strong': mix(brand, W, 26),
    '--text': text,
    '--text-muted': ensure(mix(text, W, 72), [W, alt], 4.5),
    '--primary': brand,
    '--on-primary': prefer(brand, [W], 4.5),
    '--accent-soft': soft,
    '--accent-text': ensure(ink ? brand : accent, [W, alt, soft, mix(brand, W, 8)], 4.5),
    '--on-accent': prefer(accent, [brand, K, W], 4.5),
    '--focus': ensure(ink ? brand : accent, [W, alt], 4.5),
    '--dark-bg': darkBg,
    '--dark-surface': dSurf,
    '--dark-border': dLine,
    '--dark-text': W,
    '--dark-muted': ensure(mix(W, darkBg, 72), [darkBg, dSurf, dLine], 4.5),
    '--accent-on-dark': ensure(accent, [darkBg, dSurf, dLine, glow], 4.5),
    '--hero-glow': glow,
    '--night-bg': nightBg,
    '--night-border': nightLine,
    '--night-muted': ensure(mix(W, nightBg, 72), [nightBg], 4.5),
    '--shadow-rgb': hexToRgb(ink || brand).join(', '),
    '--logo': brand,
    '--danger': '#B42318',
  }
  if (mode !== 'dark') return light

  const tone = mix(accent, W, 80)
  const surface = mix(tone, page, 6)
  const tint = mix(tone, page, 12)
  const chip = mix(accent, page, 17)
  const grounds = [tint, surface, page]
  return {
    ...light,
    '--bg': page,
    '--surface': surface,
    '--surface-alt': mix(tone, page, 3),
    '--surface-tint': tint,
    '--border': mix(tone, page, 16),
    '--border-strong': mix(tone, page, 34),
    '--text': mix(W, page, 95),
    '--text-muted': ensure(mix(mix(accent, W, 45), page, 72), grounds, 4.5),
    '--accent-soft': chip,
    '--accent-text': ensure(accent, [...grounds, chip], 4.5),
    '--focus': ensure(accent, grounds, 4.5),
    '--night-bg': mix(page, K, 70),
    '--shadow-rgb': '0, 0, 0',
    '--logo': W,
    '--danger': '#FF9C92',
  }
}

// ---- Functions that touch the page ----

export function readMode() {
  const asked = new URLSearchParams(window.location.search).get('mode')
  if (asked === 'dark' || asked === 'light') return asked
  try {
    const saved = localStorage.getItem(MODE_KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    // storage blocked: use the default
  }
  if (DEFAULT_MODE !== 'auto') return DEFAULT_MODE
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function saveMode(mode) {
  try {
    localStorage.setItem(MODE_KEY, mode)
  } catch {
    // storage blocked: the choice lasts until the page is closed
  }
}

export function applyTheme(brand, accent, ink, mode = document.documentElement.dataset.mode || readMode()) {
  const t = tokens(brand, accent, ink, mode)
  const root = document.documentElement
  root.dataset.mode = mode
  root.style.colorScheme = mode
  Object.keys(t).forEach((k) => root.style.setProperty(k, t[k]))
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', t['--bg'])
  const c = contrast(accent, t['--dark-bg'])
  if (c < 3) console.warn('Theme: accent and dark background are too close (contrast ' + c.toFixed(2) + '). Pick a lighter accent.')
  return t
}

const isHex = (v) => /^#?[0-9a-fA-F]{6}$/.test(v || '')
const norm = (v) => (v.charAt(0) === '#' ? v : '#' + v).toUpperCase()

export function readThemeFromUrl() {
  const q = new URLSearchParams(window.location.search)
  const base = THEMES[q.get('theme')] || THEMES[DEFAULT_THEME]
  const custom = isHex(q.get('brand')) || isHex(q.get('accent'))
  return {
    ink: custom ? undefined : base.ink,
    brand: isHex(q.get('brand')) ? norm(q.get('brand')) : base.brand,
    accent: isHex(q.get('accent')) ? norm(q.get('accent')) : base.accent,
  }
}

export function bootTheme() {
  const { brand, accent, ink } = readThemeFromUrl()
  applyTheme(brand, accent, ink)
  return { brand, accent }
}

// Console helper: audit contrast of the current theme. Use: auditTheme()
export function auditTheme() {
  const cs = getComputedStyle(document.documentElement)
  const v = (n) => cs.getPropertyValue(n).trim()
  const pairs = [
    ['--text', '--bg', 4.5], ['--text', '--surface-alt', 4.5],
    ['--text-muted', '--bg', 4.5], ['--text-muted', '--surface-alt', 4.5],
    ['--on-primary', '--primary', 4.5], ['--on-accent', '--accent', 4.5],
    ['--accent-text', '--bg', 4.5], ['--accent-text', '--surface-alt', 4.5], ['--accent-text', '--accent-soft', 4.5],
    ['--dark-text', '--dark-bg', 4.5], ['--dark-muted', '--dark-bg', 4.5], ['--dark-muted', '--dark-surface', 4.5],
    ['--accent-on-dark', '--dark-bg', 4.5], ['--accent-on-dark', '--dark-surface', 4.5], ['--accent-on-dark', '--dark-border', 4.5], ['--accent-on-dark', '--hero-glow', 4.5], ['--accent', '--dark-bg', 3], ['--text-muted', '--bg', 3],
  ]
  let bad = 0
  pairs.forEach((p) => {
    const c = contrast(v(p[0]), v(p[1]))
    if (c < p[2]) {
      bad++
      console.warn('LOW', p[0], 'on', p[1], c.toFixed(2), '(needs ' + p[2] + ')')
    }
  })
  console.log(bad ? bad + ' pair(s) below target' : 'All contrast pairs pass')
}
if (typeof window !== 'undefined') window.auditTheme = auditTheme
