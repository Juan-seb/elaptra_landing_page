import { LOGO_VIEWBOX, LEAF_TOP, LEAF_BOTTOM, WORDMARK } from '../data/logoPaths.js'
import { cx } from '../lib/cx.js'

// Full logo (mark + wordmark). One color: brand blue in light mode, white in dark mode or with onDark.
export default function Logo({ onDark = false }) {
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      className={cx('block h-7 w-auto sm:h-8', onDark ? 'fill-dark-ink' : 'fill-logo')}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path d={LEAF_TOP} />
      <path d={LEAF_BOTTOM} />
      <path d={WORDMARK} />
    </svg>
  )
}
