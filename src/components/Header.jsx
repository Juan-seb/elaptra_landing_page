import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LangContext.jsx'
import { useHashRoute } from '../hooks/useHashRoute.js'
import { cx } from '../lib/cx.js'
import Logo from './Logo.jsx'
import ModeToggle from './ModeToggle.jsx'
import Button from './ui/Button.jsx'
import Icon from './ui/Icon.jsx'

const LINKS = [
  { href: '#demo', key: 'nav.demo' },
  { href: '#how', key: 'nav.how' },
  { href: '#pricing', key: 'nav.pricing' },
  { href: '#faq', key: 'nav.faq' },
]

// Marks in the menu the section that is on screen.
function useCurrentSection(route) {
  const [current, setCurrent] = useState('')
  useEffect(() => {
    const sections = [...document.querySelectorAll('main section[id]')]
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setCurrent('#' + e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    sections.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [route])
  return current
}

function Controls({ className }) {
  const { lang, setLang, t } = useLang()
  return (
    <div className={cx('items-center gap-2', className)}>
      <ModeToggle />
      <div role="group" aria-label={t('nav.lang')} className="flex rounded-sm border border-line-strong p-0.5">
        {['es', 'en'].map((l) => (
          <button
            key={l}
            type="button"
            aria-pressed={lang === l}
            onClick={() => setLang(l)}
            className={cx('min-h-10 min-w-9 rounded-sm px-2 text-xs font-medium uppercase', lang === l ? 'bg-surface-tint text-ink' : 'text-muted')}
          >
            {l}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Header() {
  const { t } = useLang()
  const current = useCurrentSection(useHashRoute())
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const close = () => setOpen(false)

  return (
    <header id="top" className={cx('sticky top-0 z-50 border-b glass', scrolled ? 'border-line' : 'border-transparent')}>
      <div className="mx-auto flex h-[72px] w-full max-w-container items-center justify-between gap-4 px-gutter">
        <a href="#top" aria-label="ELAPTRA" onClick={close}>
          <Logo />
        </a>

        <nav
          id="menu"
          aria-label={t('nav.main')}
          className={cx(
            'absolute inset-x-0 top-full flex-col gap-1 border-b border-line bg-canvas p-5 shadow-md lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none',
            open ? 'flex' : 'hidden',
          )}
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={close}
              aria-current={current === l.href ? 'true' : undefined}
              className="flex min-h-11 items-center text-ink hover:text-ink lg:min-h-0 lg:text-xs lg:uppercase lg:tracking-[0.12em] lg:text-muted lg:hover:text-ink lg:aria-[current]:text-accent-ink"
            >
              {t(l.key)}
            </a>
          ))}
          <Button href="#contact" size="sm" onClick={close} className="hidden lg:inline-flex">
            {t('nav.cta')}
          </Button>
          <Controls className="mt-3 flex border-t border-line pt-4 lg:hidden" />
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <Controls className="hidden lg:flex" />
          <Button href="#contact" size="sm" onClick={close} className="lg:hidden">
            {t('nav.cta_short')}
          </Button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={t('nav.menu')}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  )
}
