import { cx } from '../../lib/cx.js'
import Reveal from './Reveal.jsx'
import IconTile from './IconTile.jsx'

// Cells joined in one frame and split by 1 px lines. Fill every row: an empty slot shows the line color.
export function Cell({ as: Tag = 'div', marked = false, compact = false, className = '', children }) {
  return <Tag className={cx('cell bg-surface', compact ? 'px-6 py-5' : 'p-6 lg:p-8', marked ? 'is-marked' : '', className)}>{children}</Tag>
}

// Icon, title and text. On a phone the icon sits beside the text, so the list stays short.
export function FeatureCell({ icon, title, text }) {
  return (
    <Cell className="flex gap-4 md:block">
      <IconTile name={icon} />
      <div>
        <h3 className="text-h3 font-medium text-ink md:mt-5">{title}</h3>
        <p className="mt-2 text-muted">{text}</p>
      </div>
    </Cell>
  )
}

export default function CellGrid({ as = 'div', className = '', children }) {
  return (
    <Reveal as={as} className={cx('grid gap-px overflow-hidden rounded-md border border-line bg-line', className)}>
      {children}
    </Reveal>
  )
}
