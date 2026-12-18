import { useLang } from '../i18n/LangContext.jsx'
import Section from './ui/Section.jsx'
import SectionHead from './ui/SectionHead.jsx'
import Card from './ui/Card.jsx'
import Badge from './ui/Badge.jsx'
import Reveal from './ui/Reveal.jsx'

const STEPS = [1, 2, 3, 4]

export default function HowItWorks() {
  const { t } = useLang()
  return (
    <Section id="how" tone="alt" labelledBy="how-title">
      <SectionHead id="how-title" eyebrow={t('how.eyebrow')} title={t('how.h2')} />
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((n) => (
          <Reveal as="li" key={n} className="h-full">
            <Card className="flex h-full flex-col">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-head text-lg font-bold text-on-primary">
                {n}
              </span>
              <h3 className="mt-5 text-h3 font-semibold text-ink">{t(`how.st${n}.h`)}</h3>
              <p className="mt-2 text-muted">{t(`how.st${n}.p`)}</p>
              <div className="mt-auto pt-5">
                <Badge>{t(`how.st${n}.d`)}</Badge>
              </div>
            </Card>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
