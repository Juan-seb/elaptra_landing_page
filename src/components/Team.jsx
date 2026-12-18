import { useLang } from '../i18n/LangContext.jsx'
import Section from './ui/Section.jsx'
import SectionHead from './ui/SectionHead.jsx'
import Card from './ui/Card.jsx'
import Badge from './ui/Badge.jsx'
import Icon from './ui/Icon.jsx'
import Reveal from './ui/Reveal.jsx'

// No photos until real ones exist: a round placeholder with an icon.
const PEOPLE = [
  { n: 1, icon: 'shield' },
  { n: 2, icon: 'chat' },
]

export default function Team() {
  const { t } = useLang()
  return (
    <Section id="team" tone="canvas" labelledBy="team-title">
      <SectionHead id="team-title" eyebrow={t('team.eyebrow')} title={t('team.h2')} lead={t('team.lead')} />
      <div className="grid gap-6 md:grid-cols-2">
        {PEOPLE.map((p) => (
          <Reveal key={p.n}>
            <Card className="h-full">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-soft text-accent-ink">
                <Icon name={p.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-5 text-h3 font-semibold text-ink">{t(`team.f${p.n}.name`)}</h3>
              <p className="mt-1 text-sm font-semibold text-accent-ink">{t(`team.f${p.n}.role`)}</p>
              <p className="mt-3 text-muted">{t(`team.f${p.n}.bio`)}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {[1, 2, 3].map((k) => (
                  <li key={k}>
                    <Badge>{t(`team.f${p.n}.t${k}`)}</Badge>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
