import Eyebrow from './Eyebrow.jsx'
import Highlight from './Highlight.jsx'

// The eyebrow + h2 + lead block that opens every section. Pass translated strings.
// `id` is the id of the h2; give the same value to Section's labelledBy.
export default function SectionHead({ id, eyebrow, title, lead }) {
  return (
    <header className="mb-9 max-w-3xl lg:mb-14">
      {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
      <h2 id={id} className="max-w-[26ch] text-balance text-h2 font-normal text-ink">
        <Highlight text={title} />
      </h2>
      {lead && <p className="mt-5 max-w-[56ch] text-pretty text-lead text-muted">{lead}</p>}
    </header>
  )
}
