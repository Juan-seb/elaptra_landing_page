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

// id: plan sent with the contact form (it must exist in PLANS of api/contact.js). k: copy keys pricing.<k>.*
const PACKAGES = [
  { id: 'basic', k: 'p1' },
  { id: 'intermediate', k: 'p2', rec: true },
  { id: 'complete', k: 'p3' },
  { id: 'extended', k: 'p4' },
]

const EXTRAS = [
  { k: 'x1', price: PRICES.assessment, unit: 'pricing.unit.once' },
  { k: 'x2', price: PRICES.support, unit: 'pricing.unit.month' },
  { k: 'x3', price: PRICES.mediaModule, unit: 'pricing.unit.once', from: true },
  { k: 'x4', price: PRICES.extraHour, unit: 'pricing.unit.hour' },
]

function PackageCard({ item }) {
  const { t } = useLang()
  const { id, k, rec } = item
  const data = PRICES.packages[id]
  return (
    <Cell marked={rec} className={cx('flex flex-col', rec ? 'order-first xl:order-none' : '')}>
      <div className={cx('min-h-7 items-start', rec ? 'flex' : 'hidden sm:flex')}>{rec && <Badge strong>{t('pricing.rec')}</Badge>}</div>
      <h3 className={cx('text-h3 font-medium text-ink', rec ? 'mt-3' : 'sm:mt-3')}>{t(`pricing.${k}.h`)}</h3>
      <p className="mt-2 text-muted xl:min-h-[6.4em]">{t(`pricing.${k}.p`)}</p>
      <p className="mt-5">
        <span className="block text-sm sm:min-h-5 text-muted">{data.from ? t('pricing.from') : ''}</span>
        <Price data={data.price} className="font-head text-price font-light text-ink" />
        <span className="mt-1 block text-sm text-muted">{t('pricing.unit.once')}</span>
      </p>
      <CheckList className="mt-5" items={[t(`pricing.${k}.b1`), t(`pricing.${k}.b2`), t(`pricing.${k}.b3`)]} />
      <div className="mt-auto pt-6">
        <p className="mb-5 flex items-center gap-2 text-sm text-muted">
          <Icon name="clock" className="h-4 w-4" />
          {t('pricing.weeks', { a: data.weeks[0], b: data.weeks[1] })}
        </p>
        <Button href="#contact" size="sm" variant={rec ? 'primary' : 'ghost'} className="w-full" onClick={() => setPlan(id)}>
          {t('pricing.cta')}
        </Button>
      </div>
    </Cell>
  )
}

function PayByResult() {
  const { t } = useLang()
  const { min, max, months } = PRICES.result
  return (
    <Card className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-12">
      <div>
        <Badge>{t('pricing.r.eyebrow')}</Badge>
        <h3 className="mt-3 text-h3 font-medium text-ink">{t('pricing.r.h')}</h3>
        <p className="mt-2 text-muted">{t('pricing.r.p', { min, max })}</p>
      </div>
      <CheckList className="lg:self-center" items={[t('pricing.r.b1'), t('pricing.r.b2'), t('pricing.r.b3', { m: months })]} />
    </Card>
  )
}

function Extras() {
  const { t } = useLang()
  return (
    <>
      <h3 className="mb-6 mt-12 text-h3 font-medium text-ink">{t('pricing.x.h')}</h3>
      <CellGrid className="sm:grid-cols-2 xl:grid-cols-4">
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
        <FreeCall />
        <CellGrid className="sm:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((item) => (
            <PackageCard key={item.id} item={item} />
          ))}
        </CellGrid>
        <p className="mt-6 max-w-[70ch] text-muted">{t('pricing.up', { v: money(PRICES.packages.complete.price - PRICES.packages.intermediate.price, lang) })}</p>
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
