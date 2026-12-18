import { useLang } from '../i18n/LangContext.jsx'
import Section from './ui/Section.jsx'
import SectionHead from './ui/SectionHead.jsx'
import Card from './ui/Card.jsx'
import IconTile from './ui/IconTile.jsx'
import Reveal from './ui/Reveal.jsx'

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
      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6">
        {ITEMS.map((it) => (
          <Reveal key={it.n}>
            <Card hover className="h-full">
              <IconTile name={it.icon} />
              <h3 className="mt-5 text-h3 font-semibold text-ink">{t(`problem.c${it.n}.h`)}</h3>
              <p className="mt-2 text-muted">{t(`problem.c${it.n}.p`)}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
