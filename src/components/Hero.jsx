import { Fragment } from 'react'
import { useLang } from '../i18n/LangContext.jsx'
import Section from './ui/Section.jsx'
import Button from './ui/Button.jsx'
import Card from './ui/Card.jsx'
import Badge from './ui/Badge.jsx'
import Eyebrow from './ui/Eyebrow.jsx'
import { LEAF_TOP, LEAF_BOTTOM, LEAF_TOP_VIEWBOX, LEAF_BOTTOM_VIEWBOX } from '../data/logoPaths.js'

// Decorative illustration of the method, framed by the two shapes of the logo mark. Not a product screenshot and not real data.
function HeroCard() {
  const { t } = useLang()
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-md px-4 py-14 sm:px-8 sm:py-16">
      <svg viewBox={LEAF_TOP_VIEWBOX} className="absolute left-0 top-0 w-3/5 fill-accent">
        <path d={LEAF_TOP} />
      </svg>
      <svg viewBox={LEAF_BOTTOM_VIEWBOX} className="absolute bottom-0 right-0 w-3/5 fill-primary">
        <path d={LEAF_BOTTOM} />
      </svg>
      <Card className="relative shadow-md">
        <p className="mb-5 text-xs font-medium uppercase tracking-label text-muted">{t('hero.card.title')}</p>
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

const WORD_DELAY_S = 0.07

function Words({ text, start = 0 }) {
  return text.split(' ').map((word, i) => (
    <Fragment key={word + i}>
      <span className="word" style={{ animationDelay: `${(start + i) * WORD_DELAY_S}s` }}>
        {word}
      </span>{' '}
    </Fragment>
  ))
}

export default function Hero() {
  const { t } = useLang()
  const title = t('hero.title1')
  return (
    <Section id="hero" tone="canvas" labelledBy="hero-title" className="dots overflow-hidden">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Eyebrow className="mb-6">{t('hero.eyebrow')}</Eyebrow>
          <h1 id="hero-title" className="max-w-[18ch] text-h1 font-light text-ink">
            <Words text={title} />
            <span className="text-accent-ink">
              <Words text={t('hero.title_hl')} start={title.split(' ').length} />
            </span>
          </h1>
          <p className="mt-6 max-w-[60ch] text-lead text-muted">{t('hero.lead')}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#contact" size="lg">
              {t('hero.cta1')}
            </Button>
            <Button href="#demo" size="lg" variant="ghost">
              {t('hero.cta2')}
            </Button>
          </div>
          <ul className="mt-8 flex flex-col gap-2 font-mono text-xs text-muted sm:flex-row sm:flex-wrap sm:gap-x-6">
            {[1, 2, 3].map((n) => (
              <li key={n}>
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
