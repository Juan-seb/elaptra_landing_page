import { cx } from '../../lib/cx.js'

// strong: filled with the button color, for the one badge that must be noticed.
export default function Badge({ strong = false, className = '', children }) {
  return (
    <span className={cx('inline-flex rounded-sm border px-2.5 py-1 text-xs font-medium', strong ? 'border-transparent bg-btn text-btn-ink' : 'border-line bg-accent-soft text-accent-ink', className)}>
      {children}
    </span>
  )
}
