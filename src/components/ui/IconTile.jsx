import Icon from './Icon.jsx'

// A 48 px tile with an icon; two opposite corners are rounder, like the logo mark. Colors follow the theme, also inside dark sections.
export default function IconTile({ name }) {
  return (
    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-sm rounded-br-lg rounded-tl-lg bg-accent-soft text-accent-ink">
      <Icon name={name} />
    </span>
  )
}
