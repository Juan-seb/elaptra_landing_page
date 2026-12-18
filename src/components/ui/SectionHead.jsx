// The eyebrow + h2 + lead block that opens every section. Pass translated strings.
// `id` is the id of the h2; give the same value to Section's labelledBy.
export default function SectionHead({ id, eyebrow, title, lead }) {
  return (
    <header className="mb-10 max-w-3xl">
      {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent-ink">{eyebrow}</p>}
      <h2 id={id} className="max-w-[24ch] text-h2 font-bold text-ink">
        {title}
      </h2>
      {lead && <p className="mt-4 max-w-[60ch] text-lead text-muted">{lead}</p>}
    </header>
  )
}
