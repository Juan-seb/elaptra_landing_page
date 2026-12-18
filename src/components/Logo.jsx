// The mark (three slanted bars forming an "E") plus the wordmark as live text.
// Colors come from the theme. Use onDark on dark sections (the dark bars turn white).
// TODO: replace the live-text wordmark with the designer's SVG when it exists.
export default function Logo({ onDark = false }) {
  const bar = onDark ? 'fill-dark-ink' : 'fill-primary'
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="48 66 201 232" className="h-7 w-auto" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        <polygon className="fill-accent" points="244,69 79,115 51,149 51,172 223,114" />
        <polygon className={bar} points="208,143 52,187 51,236 183,193" />
        <polygon className={bar} points="245,209 52,250 51,295 215,258" />
      </svg>
      <span className="font-head text-lg font-bold uppercase tracking-logo text-ink">ELAPTRA</span>
    </span>
  )
}
