import { useLang } from '../i18n/LangContext.jsx'
import Section from './ui/Section.jsx'
import SectionHead from './ui/SectionHead.jsx'
import CellGrid, { FeatureCell } from './ui/CellGrid.jsx'

// THE PATTERN every card section follows: data array on top, Section + SectionHead, a grid of Reveal > Card.
const ITEMS = [
  { n: 1, icon: 'clock' },
  { n: 2, icon: 'eye' },
  { n: 3, icon: 'file' },
]

export default function Problem() {
  const { t } = useLang()
  return (
    <Section id="problem" tone="canvas" labelledBy="problem-title">
      <SectionHead id="problem-title" eyebrow={t('problem.eyebrow')} title={t('problem.h2')} lead={t('problem.lead')} />
      <CellGrid className="md:grid-cols-3">
        {ITEMS.map((it) => (
          <FeatureCell key={it.n} icon={it.icon} title={t(`problem.c${it.n}.h`)} text={t(`problem.c${it.n}.p`)} />
        ))}
      </CellGrid>
    </Section>
  )
}
