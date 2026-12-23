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
      <div className="grid gap-x-16 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHead id="faq-title" eyebrow={t('faq.eyebrow')} title={t('faq.h2')} lead={t('faq.lead')} />
      <div className="grid gap-px self-start overflow-hidden rounded-md border border-line bg-line">
        {ITEMS.map((n) => (
          <details key={n} className="group bg-surface transition-colors open:bg-surface-tint">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 p-6 font-medium text-ink [&::-webkit-details-marker]:hidden">
              <span>{t(`faq.q${n}`)}</span>
              <Icon name="close" className="h-4 w-4 rotate-45 transition-transform group-open:rotate-0 motion-reduce:transition-none" />
            </summary>
            <p className="max-w-[60ch] px-6 pb-6 text-muted">{t(`faq.a${n}`)}</p>
          </details>
        ))}
        </div>
      </div>
    </Section>
  )
}
