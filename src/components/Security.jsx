import { useLang } from '../i18n/LangContext.jsx'
import Section from './ui/Section.jsx'
import SectionHead from './ui/SectionHead.jsx'
import Card from './ui/Card.jsx'
import IconTile from './ui/IconTile.jsx'
import Reveal from './ui/Reveal.jsx'

const ITEMS = [
  { n: 1, icon: 'eye' },
  { n: 2, icon: 'file' },
  { n: 3, icon: 'shield' },
  { n: 4, icon: 'lock' },
  { n: 5, icon: 'check' },
  { n: 6, icon: 'flow' },
]

export default function Security() {
  const { t } = useLang()
  return (
    <Section id="security" tone="dark" labelledBy="security-title">
      <SectionHead id="security-title" eyebrow={t('security.eyebrow')} title={t('security.h2')} lead={t('security.lead')} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
        {ITEMS.map((it) => (
          <Reveal key={it.n}>
            <Card className="h-full">
              <IconTile name={it.icon} />
              <h3 className="mt-5 text-h3 font-semibold text-ink">{t(`security.i${it.n}.h`)}</h3>
              <p className="mt-2 text-muted">{t(`security.i${it.n}.p`)}</p>
            </Card>
          </Reveal>
        ))}
      </div>
      <p className="mt-8 max-w-[70ch] text-sm text-muted">{t('security.note')}</p>
    </Section>
  )
}
