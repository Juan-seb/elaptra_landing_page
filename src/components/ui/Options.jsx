import { cx } from '../../lib/cx.js'

// A labelled group of toggle buttons.
export default function Options({ label, children }) {
  return (
    <div role="group" aria-label={label}>
      <p className="mb-3 text-sm text-muted">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  )
}

export function Option({ on, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cx('min-h-11 rounded-sm border px-4 text-sm font-medium', on ? 'border-accent-ink bg-accent-soft text-accent-ink' : 'border-line-strong text-muted hover:text-ink')}
    >
      {children}
    </button>
  )
}
