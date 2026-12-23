import { useLang } from '../i18n/LangContext.jsx'
import Logo from './Logo.jsx'

const LINKS = ['footer.privacy', 'footer.data', 'footer.terms']

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="on-dark on-night py-12">
      <div className="mx-auto w-full max-w-container px-gutter">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <Logo onDark />
            <p className="mt-4 text-sm text-muted">{t('footer.note')}</p>
          </div>
          <ul className="flex flex-col gap-2 sm:flex-row sm:gap-6">
            {LINKS.map((key) => (
              <li key={key}>
                <a href="#/privacidad" className="flex min-h-11 items-center font-semibold text-ink underline decoration-2 underline-offset-4">
                  {t(key)}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 border-t border-line pt-6 text-sm text-muted">
          © {new Date().getFullYear()} ELAPTRA · {t('footer.nit')} · {t('footer.rights')}
        </p>
      </div>
    </footer>
  )
}
