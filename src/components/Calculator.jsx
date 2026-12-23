import { useState } from 'react'
import { useLang } from '../i18n/LangContext.jsx'
import { PRICES } from '../data/prices.js'
import { formatCOP, money } from '../lib/format.js'
import { setPlan, suggestMessage } from '../lib/plan.js'
import Section from './ui/Section.jsx'
import SectionHead from './ui/SectionHead.jsx'
import CellGrid, { Cell } from './ui/CellGrid.jsx'
import Button from './ui/Button.jsx'
import Range from './ui/Range.jsx'

const WEEKS_PER_MONTH = 4.33
const MAX_PAYBACK_MONTHS = 24

const FIELDS = [
  { id: 'people', min: 1, max: 50, step: 1, start: 6 },
  { id: 'hours', min: 1, max: 40, step: 1, start: 12 },
  { id: 'cost', min: 8000, max: 150000, step: 1000, start: 20000 },
  { id: 'share', min: 10, max: 90, step: 5, start: 40 },
]

export default function Calculator() {
  const { lang, t } = useLang()
  const [v, setV] = useState(() => Object.fromEntries(FIELDS.map((f) => [f.id, f.start])))

  const hours = v.people * v.hours * WEEKS_PER_MONTH
  const now = hours * v.cost
  const saved = (now * v.share) / 100
  const from = Math.max(1, Math.ceil(PRICES.calculator.min / saved))
  const to = Math.max(1, Math.ceil(PRICES.calculator.max / saved))
  const tooLong = from > MAX_PAYBACK_MONTHS
  const show = { people: v.people, hours: v.hours, cost: money(v.cost, lang), share: `${v.share} %` }

  function send() {
    setPlan('call')
    suggestMessage(t('calc.msg', { p: v.people, h: v.hours, c: formatCOP(v.cost, lang), now: formatCOP(now, lang), s: v.share }))
  }

  return (
    <Section id="calculator" tone="canvas" labelledBy="calculator-title">
      <SectionHead id="calculator-title" eyebrow={t('calc.eyebrow')} title={t('calc.h2')} lead={t('calc.lead')} />
      <CellGrid className="lg:grid-cols-2">
        <Cell className="space-y-8">
          {FIELDS.map((f) => (
            <div key={f.id}>
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor={`c-${f.id}`} className="text-ink">
                  {t(`calc.${f.id}`)}
                </label>
                <output htmlFor={`c-${f.id}`} className="shrink-0 font-mono text-ink">
                  {show[f.id]}
                </output>
              </div>
              <Range id={`c-${f.id}`} min={f.min} max={f.max} step={f.step} value={v[f.id]} spoken={String(show[f.id])} onChange={(n) => setV({ ...v, [f.id]: n })} />
            </div>
          ))}
        </Cell>
        <Cell marked className="flex flex-col">
          <dl className="space-y-6">
            <div>
              <dt className="text-sm text-muted">{t('calc.now')}</dt>
              <dd className="mt-1 text-ink">
                <span className="font-head text-2xl font-light">{money(now, lang)}</span>{' '}
                <span className="text-sm text-muted">
                  {t('calc.month')} · {t('calc.h', { h: formatCOP(hours, lang) })}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">{t('calc.save')}</dt>
              <dd className="mt-1">
                <span className="font-head text-h2 font-light text-accent-ink">{money(saved, lang)}</span> <span className="text-sm text-muted">{t('calc.month')}</span>
              </dd>
            </div>
            {!tooLong && (
              <div>
                <dt className="text-sm text-muted">{t('calc.payback')}</dt>
                <dd className="mt-1 font-head text-2xl font-light text-ink">{from === to ? t('calc.one', { a: from }) : t('calc.range', { a: from, b: to })}</dd>
              </div>
            )}
          </dl>
          <p className="mt-6 max-w-[52ch] text-muted">{t(tooLong ? 'calc.low' : 'calc.ok')}</p>
          <div className="mt-auto pt-8">
            <Button href="#contact" onClick={send}>
              {t('calc.cta')}
            </Button>
          </div>
        </Cell>
      </CellGrid>
      <p className="mt-6 max-w-[70ch] text-sm text-muted">{t('calc.note')}</p>
    </Section>
  )
}
