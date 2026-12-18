import { useLang } from '../i18n/LangContext.jsx'
import Section from './ui/Section.jsx'
import SectionHead from './ui/SectionHead.jsx'
import Icon from './ui/Icon.jsx'

const ITEMS = [1, 2, 3, 4, 5, 6, 7]

// Native <details>: keyboard and screen readers work without any state.
export default function Faq() {
  const { t } = useLang()
  return (
    <Section id="faq" tone="alt" labelledBy="faq-title">
      <SectionHead id="faq-title" eyebrow={t('faq.eyebrow')} title={t('faq.h2')} lead={t('faq.lead')} />
      <div className="max-w-3xl space-y-3">
        {ITEMS.map((n) => (
          <details key={n} className="group rounded-md border border-line bg-surface">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-ink [&::-webkit-details-marker]:hidden">
              <span>{t(`faq.q${n}`)}</span>
              <Icon name="chevron" className="h-5 w-5 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
            </summary>
            <p className="px-5 pb-5 text-muted">{t(`faq.a${n}`)}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
