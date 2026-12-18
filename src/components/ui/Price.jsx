import { useLang } from '../../i18n/LangContext.jsx'
import { money } from '../../lib/format.js'

// mode 'range'   -> $12.000.000 – $20.000.000   (data = { min, max })
// mode 'from'    -> $12.000.000                 (data = { min })
// mode 'typical' -> "Valor típico: $15.000.000" (data = { typical })
// mode 'single'  -> $390.000                    (data = a plain number)
export default function Price({ data, mode = 'single', className = '' }) {
  const { lang, t } = useLang()
  let text
  if (mode === 'range') text = money(data.min, lang) + ' \u2013 ' + money(data.max, lang)
  else if (mode === 'from') text = money(data.min, lang)
  else if (mode === 'typical') text = t('pricing.typical', { v: money(data.typical, lang) })
  else text = money(data, lang)
  return <span className={className}>{text}</span>
}
