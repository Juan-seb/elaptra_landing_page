// Titles mark their highlighted part with asterisks in src/content: 'Two partners, *one focus*'.
// The highlighted part is lighter and takes the accent color.
export function plain(text) {
  return text.replaceAll('*', '')
}

export default function Highlight({ text }) {
  return text.split('*').map((part, i) =>
    i % 2 ? (
      <em key={i} className="font-light not-italic text-accent-ink">
        {part}
      </em>
    ) : (
      part
    ),
  )
}
