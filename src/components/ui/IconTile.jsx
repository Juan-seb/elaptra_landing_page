import Icon from './Icon.jsx'

// A 48 px rounded square with an icon. Colors follow the theme, also inside dark sections.
export default function IconTile({ name }) {
  return (
    <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-accent-soft text-accent-ink">
      <Icon name={name} />
    </span>
  )
}
