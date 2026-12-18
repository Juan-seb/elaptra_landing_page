import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import dicts from '../content/index.js'
import { fill } from '../lib/format.js'

const LangContext = createContext(null)

function initialLang() {
  const q = new URLSearchParams(window.location.search).get('lang')
  if (q === 'es' || q === 'en') return q
  try {
    const s = window.localStorage.getItem('elaptra-lang')
    if (s === 'es' || s === 'en') return s
  } catch (e) {
    /* storage unavailable: ignore */
  }
  return 'es'
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)

  const setLang = useCallback((l) => {
    setLangState(l)
    try {
      window.localStorage.setItem('elaptra-lang', l)
    } catch (e) {
      /* storage unavailable: ignore */
    }
  }, [])

  // t('key') or t('key', { name: value }) for {name} placeholders. Falls back to Spanish, then to the key.
  const t = useCallback(
    (key, vars) => {
      const d = dicts[lang] || dicts.es
      const s = d[key] !== undefined ? d[key] : dicts.es[key] !== undefined ? dicts.es[key] : key
      return vars ? fill(s, vars) : s
    },
    [lang],
  )

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t('meta.title')
    const md = document.querySelector('meta[name="description"]')
    if (md) md.setAttribute('content', t('meta.desc'))
  }, [lang, t])

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}
