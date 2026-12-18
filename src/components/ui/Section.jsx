import { cx } from '../../lib/cx.js'

// tone: 'canvas' (white), 'alt' (very light gray) or 'dark' (brand color, white text).
// Alternate tones from one section to the next so the page reads as separate blocks.
const TONES = {
  canvas: 'bg-canvas text-ink',
  alt: 'bg-surface-alt text-ink',
  dark: 'on-dark',
}

export default function Section({ id, tone = 'canvas', labelledBy, className = '', children }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cx('scroll-mt-20 py-section', TONES[tone], className)}>
      <div className="mx-auto w-full max-w-container px-gutter">{children}</div>
    </section>
  )
}
