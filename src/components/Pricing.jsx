import { useRef, useState } from 'react'
import { useLang } from '../i18n/LangContext.jsx'
import { PRICES } from '../data/prices.js'
import { formatCOP, money } from '../lib/format.js'
import { setPlan } from '../lib/plan.js'
import { cx } from '../lib/cx.js'
import Section from './ui/Section.jsx'
import SectionHead from './ui/SectionHead.jsx'
import CellGrid, { Cell } from './ui/CellGrid.jsx'
import { plain } from './ui/Highlight.jsx'
import Card from './ui/Card.jsx'
import Badge from './ui/Badge.jsx'
import Button from './ui/Button.jsx'
import CheckList from './ui/CheckList.jsx'
import Icon from './ui/Icon.jsx'
import Price from './ui/Price.jsx'

const TABS = ['co', 'sb']

const PLANS = [
  { id: 'assessment', n: 1, data: PRICES.assessment, credited: true },
  { id: 'pilot', n: 2, data: PRICES.pilot, typical: true, rec: true },
  { id: 'build', n: 3, data: PRICES.build, typical: true },
  { id: 'support', n: 4, data: PRICES.support, typical: true, monthly: true },
]

function PlanCard({ plan }) {
  const { t } = useLang()
  const n = plan.n
  return (
    <Cell marked={plan.rec} className={cx('flex flex-col', plan.rec ? 'order-first xl:order-none' : '')}>
      <h3 className="text-h3 font-medium text-ink xl:min-h-[2.6em]">{t(`pricing.c${n}.h`)}</h3>
      <p className="mt-2 text-muted xl:min-h-[4.8em]">{t(`pricing.c${n}.p`)}</p>
      <p className="mt-5">
        <Price data={plan.data} mode="range" className="font-head text-price font-light text-ink" />
        <span className="mt-1 block text-sm text-muted">{plan.monthly ? t('pricing.unit.month') : t('pricing.unit.range')}</span>
      </p>
      {plan.typical && (
        <p className="mt-1 text-sm text-muted">
          <Price data={plan.data} mode="typical" />
        </p>
      )}
      {plan.rec && (
        <Badge strong className="mt-3 self-start">
          {t('pricing.rec')}
        </Badge>
      )}
      {plan.credited && <Badge className="mt-3 self-start">{t('pricing.credited')}</Badge>}
      <CheckList className="mt-5" items={[t(`pricing.c${n}.b1`), t(`pricing.c${n}.b2`), t(`pricing.c${n}.b3`)]} />
      <p className="mt-5 flex items-center gap-2 text-sm text-muted">
        <Icon name="clock" className="h-4 w-4" />
        {t(`pricing.c${n}.dur`)}
      </p>
      <div className="mt-auto pt-6">
        <Button href="#contact" size="sm" variant={plan.rec ? 'primary' : 'ghost'} className="w-full" onClick={() => setPlan(plan.id)}>
          {t('pricing.cta')}
        </Button>
      </div>
    </Cell>
  )
}

function FreeCall() {
  const { t } = useLang()
  return (
    <Card className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h3 className="text-h3 font-medium text-ink">{t('pricing.free.h')}</h3>
        <p className="mt-1 max-w-[60ch] text-muted">{t('pricing.free.p')}</p>
      </div>
      <div className="flex items-center gap-4">
        <span className="font-head text-price font-light text-ink">{t('pricing.free.price')}</span>
        <Button href="#contact" onClick={() => setPlan('call')}>
          {t('pricing.free.cta')}
        </Button>
      </div>
    </Card>
  )
}

function SmallBusiness() {
  const { lang, t } = useLang()
  const sb = PRICES.smallBiz
  const total = money(sb.setup + sb.monthly * sb.minMonths, lang)
  return (
    <Card highlight className="mx-auto flex max-w-xl flex-col">
      <h3 className="text-h3 font-medium text-ink">{t('pricing.sb.h')}</h3>
      <p className="mt-2 text-muted">{t('pricing.sb.p')}</p>
      <dl className="mt-5 grid grid-cols-2 gap-4">
        <div>
          <dt className="text-sm text-muted">{t('pricing.sb.setup')}</dt>
          <dd className="font-head text-price font-light text-ink">
            <Price data={sb.setup} />
          </dd>
        </div>
        <div>
          <dt className="text-sm text-muted">{t('pricing.sb.monthly')}</dt>
          <dd className="font-head text-price font-light text-ink">
            <Price data={sb.monthly} />
          </dd>
        </div>
      </dl>
      <p className="mt-3 text-sm text-muted">{t('pricing.sb.min', { m: sb.minMonths, total })}</p>
      <CheckList className="mt-5" items={[t('pricing.sb.b1'), t('pricing.sb.b2'), t('pricing.sb.b3'), t('pricing.sb.b4')]} />
      <div className="pt-6">
        <Button href="#contact" onClick={() => setPlan('small-business')}>
          {t('pricing.cta')}
        </Button>
      </div>
    </Card>
  )
}

export default function Pricing() {
  const { lang, t } = useLang()
  const [tab, setTab] = useState('co')
  const refs = useRef({})

  function onKeyDown(e, i) {
    let next = -1
    if (e.key === 'ArrowRight') next = (i + 1) % TABS.length
    if (e.key === 'ArrowLeft') next = (i - 1 + TABS.length) % TABS.length
    if (next >= 0) {
      e.preventDefault()
      setTab(TABS[next])
      if (refs.current[TABS[next]]) refs.current[TABS[next]].focus()
    }
  }

  return (
    <Section id="pricing" tone="alt" labelledBy="pricing-title">
      <SectionHead id="pricing-title" eyebrow={t('pricing.eyebrow')} title={t('pricing.h2')} lead={t('pricing.lead')} />

      <div role="tablist" aria-label={plain(t('pricing.h2'))} className="mb-8 flex w-full rounded-md border border-line-strong p-1 sm:inline-flex sm:w-auto">
        {TABS.map((id, i) => (
          <button
            key={id}
            ref={(el) => {
              refs.current[id] = el
            }}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={tab === id}
            aria-controls={`panel-${id}`}
            tabIndex={tab === id ? 0 : -1}
            onClick={() => setTab(id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cx('min-h-11 flex-1 rounded-sm px-5 text-sm font-medium sm:flex-none', tab === id ? 'bg-btn text-btn-ink' : 'text-muted hover:text-ink')}
          >
            {t(`pricing.tab.${id}`)}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="panel-co" aria-labelledby="tab-co" hidden={tab !== 'co'}>
        <FreeCall />
        <CellGrid className="sm:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </CellGrid>
        <p className="mt-6 text-sm text-muted">{t('pricing.extra', { min: formatCOP(PRICES.extraHour.min, lang), max: formatCOP(PRICES.extraHour.max, lang) })}</p>
      </div>

      <div role="tabpanel" id="panel-sb" aria-labelledby="tab-sb" hidden={tab !== 'sb'}>
        <FreeCall />
        <SmallBusiness />
      </div>

      <p className="mt-8 max-w-[70ch] text-sm text-muted">{t('pricing.note')}</p>
    </Section>
  )
}
