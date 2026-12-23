import { useLang } from '../i18n/LangContext.jsx'
import Section from './ui/Section.jsx'
import SectionHead from './ui/SectionHead.jsx'
import CellGrid, { FeatureCell } from './ui/CellGrid.jsx'

const ITEMS = [
  { n: 1, icon: 'eye' },
  { n: 2, icon: 'lock' },
  { n: 3, icon: 'clock' },
  { n: 4, icon: 'tag' },
]

export default function Value() {
  const { t } = useLang()
  return (
    <Section id="value" tone="canvas" labelledBy="value-title">
      <SectionHead id="value-title" eyebrow={t('value.eyebrow')} title={t('value.h2')} lead={t('value.lead')} />
      <CellGrid className="sm:grid-cols-2 xl:grid-cols-4">
        {ITEMS.map((it) => (
          <FeatureCell key={it.n} icon={it.icon} title={t(`value.p${it.n}.h`)} text={t(`value.p${it.n}.p`)} />
        ))}
      </CellGrid>
    </Section>
  )
}
