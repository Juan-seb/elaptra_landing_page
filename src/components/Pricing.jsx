import { useRef, useState } from 'react'
import { useLang } from '../i18n/LangContext.jsx'
import { PRICES } from '../data/prices.js'
import { money } from '../lib/format.js'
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

const EXTRAS = [
  { k: 'x1', price: PRICES.assessment, unit: 'pricing.unit.once' },
  { k: 'x3', price: PRICES.mediaModule, unit: 'pricing.unit.once', from: true },
  { k: 'x4', price: PRICES.extraHour, unit: 'pricing.unit.hour' },
]

// Steps of the worked example (preparing quotes). who: copy key of the one who does it.
const EXAMPLE = [
  { k: 's1', who: 'ai' },
  { k: 's2', who: 'ai' },
  { k: 's3', who: 'team' },
  { k: 's4', who: 'ai' },
]

// What every client pays: a base price (2 months of servers and AI included), a monthly payment after that, and a share of the proven result.
function HowYouPay() {
  const { t } = useLang()
  const { min, max } = PRICES.result
  return (
    <CellGrid className="lg:grid-cols-3">
      <Cell marked>
        <h3 className="text-h3 font-medium text-ink">{t('pricing.m.base.h')}</h3>
        <Price data={PRICES.lowest} className="mt-3 block font-head text-h2 font-light text-accent-ink" />
        <p className="mt-1 text-sm text-muted">{t('pricing.unit.once')}</p>
        <p className="mt-5 text-muted">{t('pricing.m.base.p')}</p>
      </Cell>
      <Cell>
        <h3 className="text-h3 font-medium text-ink">{t('pricing.m.mon.h')}</h3>
        <Price data={PRICES.support} className="mt-3 block font-head text-h2 font-light text-accent-ink" />
        <p className="mt-1 text-sm text-muted">{t('pricing.m.mon.u')}</p>
        <p className="mt-5 text-muted">{t('pricing.m.mon.p')}</p>
      </Cell>
      <Cell>
        <h3 className="text-h3 font-medium text-ink">{t('pricing.m.res.h')}</h3>
        <p className="mt-3 font-head text-h2 font-light text-accent-ink">{t('pricing.m.res.v', { min, max })}</p>
        <p className="mt-1 text-sm text-muted">{t('pricing.m.res.u')}</p>
        <p className="mt-5 text-muted">{t('pricing.m.res.p')}</p>
      </Cell>
    </CellGrid>
  )
}

// Native <details>: closed at first; keyboard and screen readers work without any state.
function CaseList() {
  const { lang, t } = useLang()
  return (
    <details className="group mt-6 overflow-hidden rounded-md border border-line bg-surface">
      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-x-8 gap-y-4 p-6 hover:bg-surface-tint lg:px-8 [&::-webkit-details-marker]:hidden">
        <span>
          <span className="block font-head text-h3 font-medium text-ink">{t('pricing.list.h')}</span>
          <span className="mt-1 block text-muted">{t('pricing.list.sub', { n: PRICES.cases.length, v: money(PRICES.lowest, lang) })}</span>
        </span>
        <span className="flex items-center gap-2 font-medium text-accent-ink">
          <span className="group-open:hidden">{t('pricing.list.open')}</span>
          <span className="hidden group-open:inline">{t('pricing.list.close')}</span>
          <Icon name="chevron" className="h-5 w-5 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
        </span>
      </summary>
      <p className="border-t border-line px-6 pt-6 text-muted lg:px-8">{t('pricing.list.p', { v: money(PRICES.support, lang) })}</p>
      <ul className="divide-y divide-line">
        {PRICES.cases.map(({ id, k, price, weeks }) => (
          <li key={id} className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-4 p-6 md:grid-cols-[1fr_auto_auto] md:gap-x-8 lg:px-8">
            <div className="col-span-2 md:col-span-1">
              <h4 className="font-medium text-ink">{t(`pricing.${k}.h`)}</h4>
              <p className="mt-1 text-muted">{t(`pricing.${k}.p`)}</p>
            </div>
            <div className="md:w-44 md:text-right">
              <Price data={price} className="font-head text-price font-light text-ink" />
              <p className="text-sm text-muted">{t('pricing.weeks', { a: weeks[0], b: weeks[1] })}</p>
            </div>
            <Button href="#contact" size="sm" variant="ghost" aria-label={`${t('pricing.list.cta')}: ${t(`pricing.${k}.h`)}`} onClick={() => setPlan(id)}>
              {t('pricing.list.cta')}
            </Button>
          </li>
        ))}
      </ul>
    </details>
  )
}

function OtherCase() {
  const { t } = useLang()
  return (
    <Card highlight className="mt-6 flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-12">
      <div>
        <h3 className="text-h3 font-medium text-ink">{t('pricing.other.h')}</h3>
        <p className="mt-2 max-w-[60ch] text-muted">{t('pricing.other.p')}</p>
      </div>
      <Button href="#contact" className="shrink-0" onClick={() => setPlan('call')}>
        {t('pricing.other.cta')}
      </Button>
    </Card>
  )
}

function AverageAndExample() {
  const { lang, t } = useLang()
  const { min, max } = PRICES.result
  const quotes = PRICES.cases.find((c) => c.id === 'quotes')
  return (
    <CellGrid className="mt-12 lg:grid-cols-2">
      <Cell marked className="flex flex-col justify-center">
        <h3 className="text-h3 font-medium text-ink">{t('pricing.avg.h')}</h3>
        <Price data={PRICES.average} className="mt-3 block font-head text-h2 font-light text-accent-ink" />
        <p className="mt-1 text-sm text-muted">{t('pricing.unit.once')}</p>
        <p className="mt-5 text-muted">{t('pricing.avg.p', { n: PRICES.cases.length, s: money(PRICES.support, lang) })}</p>
      </Cell>
      <Cell>
        <h3 className="text-h3 font-medium text-ink">{t('pricing.eg.h')}</h3>
        <p className="mt-2 text-muted">{t('pricing.eg.p')}</p>
        <ol className="mt-5 divide-y divide-line border-y border-line">
          {EXAMPLE.map(({ k, who }) => (
            <li key={k} className="flex items-center justify-between gap-4 py-3 text-ink">
              <span>{t(`pricing.eg.${k}`)}</span>
              <span className="shrink-0">
                <Badge strong={who === 'ai'}>{t(`pricing.eg.${who}`)}</Badge>
              </span>
            </li>
          ))}
        </ol>
        <dl className="mt-5 space-y-2">
          <div className="flex flex-wrap justify-between gap-x-6">
            <dt className="text-muted">{t('pricing.eg.base')}</dt>
            <dd className="font-medium text-ink">{money(quotes.price, lang)}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-x-6">
            <dt className="text-muted">{t('pricing.eg.mon')}</dt>
            <dd className="font-medium text-ink">{t('pricing.eg.monv', { v: money(PRICES.support, lang) })}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-x-6">
            <dt className="text-muted">{t('pricing.eg.res')}</dt>
            <dd className="font-medium text-ink">{t('pricing.eg.resv', { min, max, v: money(quotes.price, lang) })}</dd>
          </div>
        </dl>
      </Cell>
    </CellGrid>
  )
}

// Illustration only: a made-up net improvement and the middle percentage.
const RESULT_EXAMPLE = { net: 50000000, share: 0.2 }

function PayByResult() {
  const { lang, t } = useLang()
  const { net, share } = RESULT_EXAMPLE
  return (
    <Card className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-12">
      <div>
        <h3 className="text-h3 font-medium text-ink">{t('pricing.r.h')}</h3>
        <p className="mt-2 text-muted">{t('pricing.r.p')}</p>
        <p className="mt-4 text-muted">{t('pricing.r.eg', { n: money(net, lang), v: money(net * share, lang) })}</p>
      </div>
      <ol className="list-decimal space-y-2 pl-5 text-ink marker:text-accent-ink">
        <li>{t('pricing.r.b1')}</li>
        <li>{t('pricing.r.b2')}</li>
        <li>{t('pricing.r.b3')}</li>
        <li>{t('pricing.r.b4', { m: PRICES.result.months })}</li>
      </ol>
    </Card>
  )
}

function Extras() {
  const { t } = useLang()
  return (
    <>
      <h3 className="mb-6 mt-12 text-h3 font-medium text-ink">{t('pricing.x.h')}</h3>
      <CellGrid className="md:grid-cols-3">
        {EXTRAS.map((x) => (
          <Cell key={x.k} className="flex flex-col">
            <h4 className="font-medium text-ink">{t(`pricing.${x.k}.h`)}</h4>
            <p className="mt-2 text-sm text-muted">{t(`pricing.${x.k}.p`)}</p>
            <p className="mt-auto pt-5 text-sm text-muted">
              {x.from && <span className="block">{t('pricing.from')}</span>}
              <Price data={x.price} className="font-head text-lg font-light text-ink" />
              <span className="block">{t(x.unit)}</span>
            </p>
          </Cell>
        ))}
      </CellGrid>
    </>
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
        <HowYouPay />
        <CaseList />
        <OtherCase />
        <AverageAndExample />
        <PayByResult />
        <Extras />
      </div>

      <div role="tabpanel" id="panel-sb" aria-labelledby="tab-sb" hidden={tab !== 'sb'}>
        <FreeCall />
        <SmallBusiness />
      </div>

      <p className="mt-8 max-w-[70ch] text-sm text-muted">{t('pricing.note')}</p>
    </Section>
  )
}
