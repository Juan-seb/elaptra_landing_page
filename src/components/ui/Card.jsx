import { cx } from '../../lib/cx.js'

// highlight: stronger border and shadow (used for the recommended plan). hover: lifts on hover.
export default function Card({ highlight = false, hover = false, className = '', children, ...rest }) {
  return (
    <div
      className={cx(
        'rounded-lg bg-surface p-7',
        highlight ? 'border-2 border-primary shadow-md' : 'border border-line',
        hover ? 'transition duration-150 hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0' : '',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  )
}
