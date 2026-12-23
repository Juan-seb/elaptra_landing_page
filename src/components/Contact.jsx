import { useRef, useState } from 'react'
import { useLang } from '../i18n/LangContext.jsx'
import { CONFIG } from '../config.js'
import { getPlan } from '../lib/plan.js'
import { cx } from '../lib/cx.js'
import Section from './ui/Section.jsx'
import SectionHead from './ui/SectionHead.jsx'
import Card from './ui/Card.jsx'
import Button from './ui/Button.jsx'
import Icon from './ui/Icon.jsx'
import CheckList from './ui/CheckList.jsx'

const TIMEOUT_MS = 15000
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const field = (bad) => cx('h-12 w-full rounded-sm border bg-canvas px-4 text-ink focus:border-accent-ink placeholder:text-muted', bad ? 'border-danger' : 'border-muted')

function Field({ name, label, error, optional, children }) {
  const { t } = useLang()
  return (
    <div>
      <label htmlFor={`f-${name}`} className="mb-1.5 block text-sm font-medium text-ink">
        {label} {optional && <span className="font-normal text-muted">({t('form.optional')})</span>}
      </label>
      {children}
      <p id={`f-${name}-err`} className="mt-1 text-sm text-danger" hidden={!error}>
        {error ? t(error) : ''}
      </p>
    </div>
  )
}

export default function Contact() {
  const { lang, t } = useLang()
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // { ok: boolean, key: string }; ok also covers 'finish in your email app'
  const [sending, setSending] = useState(false)
  const formRef = useRef(null)
  const statusRef = useRef(null)

  function finish(result) {
    const keys = { sent: 'form.ok', mail: 'form.mail', failed: CONFIG.email || CONFIG.whatsapp ? 'form.fail_contact' : 'form.fail' }
    setSending(false)
    setStatus({ ok: result !== 'failed', key: keys[result] })
    if (result === 'sent' && formRef.current) formRef.current.reset()
    setTimeout(() => {
      if (statusRef.current) statusRef.current.focus()
    }, 0)
  }

  function onSubmit(ev) {
    ev.preventDefault()
    const f = new FormData(ev.currentTarget)
    const g = (k) => String(f.get(k) || '').trim()
    const e = {}
    if (!g('name')) e.name = 'form.err.required'
    if (!g('company')) e.company = 'form.err.required'
    if (!EMAIL_RE.test(g('email'))) e.email = 'form.err.email'
    if (!g('size')) e.size = 'form.err.required'
    if (f.get('consent') !== 'on') e.consent = 'form.err.consent'
    setErrors(e)
    setStatus(null)
    const first = Object.keys(e)[0]
    if (first) {
      const el = formRef.current.elements[first]
      if (el) el.focus()
      return
    }
    if (g('website')) {
      finish('sent') // honeypot filled: pretend success, send nothing
      return
    }
    const payload = {
      name: g('name'),
      company: g('company'),
      email: g('email'),
      phone: g('phone'),
      size: g('size'),
      message: g('message'),
      plan: getPlan(),
      lang,
      consent: true,
    }
    setSending(true)
    if (CONFIG.formEndpoint) {
      const ctrl = new AbortController()
      const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS)
      fetch(CONFIG.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: ctrl.signal,
      })
        .then((r) => finish(r.ok ? 'sent' : 'failed'))
        .catch(() => finish('failed'))
        .finally(() => clearTimeout(timer))
    } else if (CONFIG.email) {
      const body = Object.entries({ ...payload, size: t(`form.${payload.size}`) })
        .map(([k, v]) => k + ': ' + v)
        .join('\n')
      window.location.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent('ELAPTRA: ' + payload.company) + '&body=' + encodeURIComponent(body)
      finish('mail') // we cannot know if the visitor really sends it, so the form keeps its data
    } else {
      console.warn('Contact form: fill formEndpoint in src/config.js')
      finish('failed')
    }
  }

  const describe = (name) => (errors[name] ? `f-${name}-err` : undefined)
  const invalid = (name) => (errors[name] ? 'true' : undefined)

  return (
    <Section id="contact" tone="canvas" className="dots" labelledBy="contact-title">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <SectionHead id="contact-title" eyebrow={t('contact.eyebrow')} title={t('contact.h2')} lead={t('contact.lead')} />
          <CheckList className="mb-8" items={[t('contact.b1'), t('contact.b2'), t('contact.b3')]} />
          <div className="flex flex-col gap-3 sm:flex-row">
            {CONFIG.whatsapp && (
              <Button href={`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t('contact.wa'))}`} target="_blank" rel="noopener noreferrer">
                <Icon name="phone" className="h-5 w-5" />
                {t('contact.wa')}
              </Button>
            )}
            {CONFIG.email && (
              <Button href={`mailto:${CONFIG.email}`} variant="ghost">
                <Icon name="mail" className="h-5 w-5" />
                {t('contact.mail')}
              </Button>
            )}
          </div>
        </div>

        <Card>
          <form ref={formRef} onSubmit={onSubmit} noValidate className="relative space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field name="name" label={t('form.name')} error={errors.name}>
                <input id="f-name" name="name" type="text" autoComplete="name" aria-invalid={invalid('name')} aria-describedby={describe('name')} className={field(errors.name)} />
              </Field>
              <Field name="company" label={t('form.company')} error={errors.company}>
                <input
                  id="f-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  aria-invalid={invalid('company')}
                  aria-describedby={describe('company')}
                  className={field(errors.company)}
                />
              </Field>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field name="email" label={t('form.email')} error={errors.email}>
                <input id="f-email" name="email" type="email" autoComplete="email" aria-invalid={invalid('email')} aria-describedby={describe('email')} className={field(errors.email)} />
              </Field>
              <Field name="phone" label={t('form.phone')} optional>
                <input id="f-phone" name="phone" type="tel" autoComplete="tel" className={field(false)} />
              </Field>
            </div>
            <Field name="size" label={t('form.size')} error={errors.size}>
              <select id="f-size" name="size" defaultValue="" aria-invalid={invalid('size')} aria-describedby={describe('size')} className={field(errors.size)}>
                <option value="">{t('form.size_ph')}</option>
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={`size${n}`}>
                    {t(`form.size${n}`)}
                  </option>
                ))}
              </select>
            </Field>
            <Field name="message" label={t('form.msg')} optional>
              <textarea
                id="f-message"
                name="message"
                rows={4}
                placeholder={t('form.msg_ph')}
                className="min-h-28 w-full rounded-sm border border-muted bg-canvas px-4 py-3 text-ink focus:border-accent-ink placeholder:text-muted"
              />
            </Field>

            <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />

            <div>
              <div className="flex items-start gap-3">
                <input id="f-consent" name="consent" type="checkbox" aria-invalid={invalid('consent')} aria-describedby={describe('consent')} className="mt-1 h-5 w-5 accent-primary" />
                <label htmlFor="f-consent" className="text-sm text-ink">
                  {t('form.consent')}{' '}
                  <a href="#/privacidad" className="font-semibold text-accent-ink underline decoration-2 underline-offset-4">
                    {t('footer.privacy')}
                  </a>
                </label>
              </div>
              <p id="f-consent-err" className="mt-1 text-sm text-danger" hidden={!errors.consent}>
                {errors.consent ? t(errors.consent) : ''}
              </p>
            </div>

            <Button type="submit" size="lg" disabled={sending} className="w-full">
              {sending ? t('form.sending') : t('form.submit')}
            </Button>
            <p ref={statusRef} role="status" tabIndex={-1} className={cx('text-sm font-semibold', status && !status.ok ? 'text-danger' : 'text-accent-ink')}>
              {status ? t(status.key) : ''}
            </p>
          </form>
        </Card>
      </div>
    </Section>
  )
}
