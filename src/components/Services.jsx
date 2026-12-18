import { useLang } from '../i18n/LangContext.jsx'
import { PRICES } from '../data/prices.js'
import Section from './ui/Section.jsx'
import SectionHead from './ui/SectionHead.jsx'
import Card from './ui/Card.jsx'
import IconTile from './ui/IconTile.jsx'
import CheckList from './ui/CheckList.jsx'
import Price from './ui/Price.jsx'
import Reveal from './ui/Reveal.jsx'

const ITEMS = [
  { n: 1, icon: 'file', data: PRICES.assessment, monthly: false },
  { n: 2, icon: 'flow', data: PRICES.pilot, monthly: false },
  { n: 3, icon: 'chat', data: PRICES.build, monthly: false },
  { n: 4, icon: 'shield', data: PRICES.support, monthly: true },
]

export default function Services() {
  const { t } = useLang()
  return (
    <Section id="services" tone="canvas" labelledBy="services-title">
      <SectionHead id="services-title" eyebrow={t('services.eyebrow')} title={t('services.h2')} lead={t('services.lead')} />
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {ITEMS.map((it) => (
          <Reveal key={it.n} className="h-full">
            <Card hover className="flex h-full flex-col">
              <IconTile name={it.icon} />
              <h3 className="mt-5 text-h3 font-semibold text-ink">{t(`services.s${it.n}.h`)}</h3>
              <p className="mt-2 text-muted">{t(`services.s${it.n}.p`)}</p>
              <CheckList
                className="mt-5"
                items={[t(`services.s${it.n}.b1`), t(`services.s${it.n}.b2`), t(`services.s${it.n}.b3`)]}
              />
              <p className="mt-auto pt-5 text-sm text-muted">
                {t('services.from')} <Price data={it.data} mode="from" className="font-head text-lg font-bold text-ink" />{' '}
                {it.monthly ? t('pricing.unit.month') : t('pricing.unit.range')}
              </p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
