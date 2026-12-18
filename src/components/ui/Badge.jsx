import { cx } from '../../lib/cx.js'

export default function Badge({ className = '', children }) {
  return (
    <span className={cx('inline-flex rounded-pill bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-ink', className)}>
      {children}
    </span>
  )
}
