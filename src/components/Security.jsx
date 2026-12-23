import { useLang } from '../i18n/LangContext.jsx'
import Section from './ui/Section.jsx'
import SectionHead from './ui/SectionHead.jsx'
import CellGrid, { FeatureCell } from './ui/CellGrid.jsx'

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
      <CellGrid className="sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map((it) => (
          <FeatureCell key={it.n} icon={it.icon} title={t(`security.i${it.n}.h`)} text={t(`security.i${it.n}.p`)} />
        ))}
      </CellGrid>
      <p className="mt-8 max-w-[70ch] text-sm text-muted">{t('security.note')}</p>
    </Section>
  )
}
