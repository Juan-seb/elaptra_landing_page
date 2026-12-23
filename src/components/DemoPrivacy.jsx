import { useState } from 'react'
import { useLang } from '../i18n/LangContext.jsx'
import CellGrid, { Cell } from './ui/CellGrid.jsx'
import Options, { Option } from './ui/Options.jsx'

const TEXTS = [1, 2, 3]
const KINDS = ['name', 'id', 'phone', 'email']

// 'Soy [name:Ana], ...' -> [{ text: 'Soy ' }, { kind: 'name', text: 'Ana' }, { text: ', ...' }]
function parse(source) {
  return source.split(/(\[\w+:[^\]]+\])/).map((part) => {
    const m = part.match(/^\[(\w+):([^\]]+)\]$/)
    return m ? { kind: m[1], text: m[2] } : { text: part }
  })
}

// Privacy panel of the demo: the visitor chooses which personal data the model never sees.
export default function DemoPrivacy() {
  const { t } = useLang()
  const [n, setN] = useState(1)
  const [hidden, setHidden] = useState(KINDS)

  const parts = parse(t(`demo.s${n}.text`))
  const found = KINDS.filter((k) => parts.some((p) => p.kind === k))
  const isHidden = (k) => hidden.includes(k)
  const label = (k) => t(`demo.k.${k}`)
  const mask = (k) => `[${label(k).toUpperCase()}]`
  const toggle = (k) => setHidden(isHidden(k) ? hidden.filter((x) => x !== k) : [...hidden, k])

  return (
    <CellGrid className="lg:grid-cols-2">
      <Cell className="lg:col-span-2">
        <p className="mb-6 max-w-[60ch] text-muted">{t('demo.c.privacy.desc')}</p>
        <div className="flex flex-col gap-6 lg:flex-row lg:gap-16">
          <Options label={t('demo.pick')}>
            {TEXTS.map((c) => (
              <Option key={c} on={n === c} onClick={() => setN(c)}>
                {t(`demo.s${c}.name`)}
              </Option>
            ))}
          </Options>
          <Options label={t('demo.hide')}>
            {found.map((k) => (
              <Option key={k} on={isHidden(k)} onClick={() => toggle(k)}>
                {label(k)}
              </Option>
            ))}
          </Options>
        </div>
      </Cell>
      <Cell>
        <h3 className="text-h3 font-medium text-ink">{t('demo.in')}</h3>
        <p className="mt-5 text-muted">
          {parts.map((p, i) =>
            p.kind ? (
              <span key={i} className="text-ink underline decoration-accent-ink decoration-2 underline-offset-4">
                {p.text}
              </span>
            ) : (
              p.text
            ),
          )}
        </p>
      </Cell>
      <Cell marked>
        <h3 className="text-h3 font-medium text-ink">{t('demo.out')}</h3>
        <p className="mt-5 text-muted">
          {parts.map((p, i) => {
            if (!p.kind) return p.text
            return isHidden(p.kind) ? (
              <span key={i} className="whitespace-nowrap rounded-sm bg-accent-soft px-1.5 py-0.5 font-mono text-sm text-accent-ink">
                {mask(p.kind)}
              </span>
            ) : (
              <span key={i} className="font-medium text-danger underline decoration-2 underline-offset-4">
                {p.text}
              </span>
            )
          })}
        </p>
      </Cell>
    </CellGrid>
  )
}
