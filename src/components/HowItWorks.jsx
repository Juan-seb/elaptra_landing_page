import { useLang } from '../i18n/LangContext.jsx'
import Section from './ui/Section.jsx'
import SectionHead from './ui/SectionHead.jsx'
import CellGrid, { Cell } from './ui/CellGrid.jsx'
import Badge from './ui/Badge.jsx'

const STEPS = [1, 2, 3, 4]

export default function HowItWorks() {
  const { t } = useLang()
  return (
    <Section id="how" tone="alt" labelledBy="how-title">
      <SectionHead id="how-title" eyebrow={t('how.eyebrow')} title={t('how.h2')} />
      <CellGrid as="ol" className="sm:grid-cols-2 xl:grid-cols-4">
        {STEPS.map((n) => (
          <Cell as="li" key={n} className="flex flex-col">
              <span className="font-head text-h2 font-light text-accent-ink">
                {n}
              </span>
              <h3 className="mt-5 text-h3 font-medium text-ink">{t(`how.st${n}.h`)}</h3>
              <p className="mt-2 text-muted">{t(`how.st${n}.p`)}</p>
              <p className="mt-5 border-t border-line pt-5 text-sm text-ink">
              <span className="block text-muted">{t('how.out')}</span>
              {t(`how.st${n}.out`)}
            </p>
            <div className="mt-auto pt-5">
                <Badge>{t(`how.st${n}.d`)}</Badge>
              </div>
          </Cell>
        ))}
      </CellGrid>
    </Section>
  )
}
