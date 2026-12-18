import { useEffect, useState } from 'react'

// Two "pages" without a router library: '#/privacidad' shows the privacy page, anything else the home page.
const read = () => (window.location.hash === '#/privacidad' ? 'privacy' : 'home')

export function useHashRoute() {
  const [route, setRoute] = useState(read)

  useEffect(() => {
    const onChange = () => setRoute(read())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (route === 'privacy') {
      window.scrollTo(0, 0)
    } else if (id && !id.startsWith('/')) {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView()
    }
  }, [route])

  return route
}
