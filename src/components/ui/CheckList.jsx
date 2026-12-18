import { cx } from '../../lib/cx.js'
import Icon from './Icon.jsx'

// items: an array of already-translated strings.
export default function CheckList({ items, className = '' }) {
  return (
    <ul className={cx('space-y-2', className)}>
      {items.map((text, i) => (
        <li key={i} className="flex items-start gap-2 text-ink">
          <Icon name="check" className="mt-1 h-4 w-4 text-accent-ink" />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  )
}
