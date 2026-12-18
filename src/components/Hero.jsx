import { useLang } from '../i18n/LangContext.jsx'
import Section from './ui/Section.jsx'
import Button from './ui/Button.jsx'
import Card from './ui/Card.jsx'
import Badge from './ui/Badge.jsx'

// Decorative illustration of the method. Not a product screenshot and not real data.
function HeroCard() {
  const { t } = useLang()
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-md py-8">
      <div className="absolute -left-6 top-2 h-14 w-[70%] -skew-y-[15deg] bg-accent" />
      <div className="absolute -right-6 bottom-2 h-14 w-[70%] -skew-y-[15deg] bg-dark-surface" />
      <Card className="relative">
        <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-muted">{t('hero.card.title')}</p>
        <ul className="space-y-4">
          {[1, 2, 3].map((n) => (
            <li key={n} className="flex items-center justify-between gap-3">
              <span className="text-sm text-ink">{t(`hero.card.r${n}`)}</span>
              <Badge>{t(`hero.card.c${n}`)}</Badge>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

export default function Hero() {
  const { t } = useLang()
  return (
    <Section id="hero" tone="dark" labelledBy="hero-title" className="overflow-hidden bg-gradient-to-br from-dark-bg to-hero-glow">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent-ink">{t('hero.eyebrow')}</p>
          <h1 id="hero-title" className="max-w-[18ch] text-h1 font-bold text-ink">
            {t('hero.title1')} <span className="text-accent-ink">{t('hero.title_hl')}</span>
          </h1>
          <p className="mt-6 max-w-[60ch] text-lead text-muted">{t('hero.lead')}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#contact" size="lg">
              {t('hero.cta1')}
            </Button>
            <Button href="#pricing" size="lg" variant="ghost">
              {t('hero.cta2')}
            </Button>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2">
            {[1, 2, 3].map((n) => (
              <li key={n} className="rounded-pill border border-line px-3.5 py-1.5 text-sm text-muted">
                {t(`hero.chip${n}`)}
              </li>
            ))}
          </ul>
        </div>
        <HeroCard />
      </div>
    </Section>
  )
}
