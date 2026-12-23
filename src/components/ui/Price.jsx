import { useLang } from '../../i18n/LangContext.jsx'
import { money } from '../../lib/format.js'

// data: a plain number in COP -> $390.000
export default function Price({ data, className = '' }) {
  const { lang } = useLang()
  return <span className={className}>{money(data, lang)}</span>
}
