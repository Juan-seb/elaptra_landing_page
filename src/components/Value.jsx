import { useLang } from '../i18n/LangContext.jsx'
import Section from './ui/Section.jsx'
import SectionHead from './ui/SectionHead.jsx'
import Card from './ui/Card.jsx'
import IconTile from './ui/IconTile.jsx'
import Reveal from './ui/Reveal.jsx'

const ITEMS = [
  { n: 1, icon: 'eye' },
  { n: 2, icon: 'lock' },
  { n: 3, icon: 'clock' },
  { n: 4, icon: 'tag' },
]

export default function Value() {
  const { t } = useLang()
  return (
    <Section id="value" tone="alt" labelledBy="value-title">
      <SectionHead id="value-title" eyebrow={t('value.eyebrow')} title={t('value.h2')} lead={t('value.lead')} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6">
        {ITEMS.map((it) => (
          <Reveal key={it.n}>
            <Card className="h-full">
              <IconTile name={it.icon} />
              <h3 className="mt-5 text-h3 font-semibold text-ink">{t(`value.p${it.n}.h`)}</h3>
              <p className="mt-2 text-muted">{t(`value.p${it.n}.p`)}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
