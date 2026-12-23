import { cx } from '../../lib/cx.js'
import { LEAF_TOP, LEAF_TOP_VIEWBOX } from '../../data/logoPaths.js'

// Small label above a title, led by the leaf of the logo.
export default function Eyebrow({ className = '', children }) {
  return (
    <p className={cx('flex items-center gap-3 text-xs font-medium uppercase tracking-label text-muted', className)}>
      <svg viewBox={LEAF_TOP_VIEWBOX} className="h-2.5 w-auto shrink-0 fill-accent-ink" aria-hidden="true" focusable="false">
        <path d={LEAF_TOP} />
      </svg>
      {children}
    </p>
  )
}
