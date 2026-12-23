import { LangProvider, useLang } from './i18n/LangContext.jsx'
import { useHashRoute } from './hooks/useHashRoute.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Problem from './components/Problem.jsx'
import Demo from './components/Demo.jsx'
import Value from './components/Value.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Calculator from './components/Calculator.jsx'
import Pricing from './components/Pricing.jsx'
import Security from './components/Security.jsx'
import Team from './components/Team.jsx'
import Faq from './components/Faq.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import PrivacyPage from './components/PrivacyPage.jsx'
import ThemeLab from './components/ThemeLab.jsx'

function Page() {
  const { t } = useLang()
  const route = useHashRoute()
  const lab = new URLSearchParams(window.location.search).get('lab') === '1'
  return (
    <>
      <a className="skip" href="#main">
        {t('nav.skip')}
      </a>
      <Header />
      <main id="main">
        {route === 'privacy' ? (
          <PrivacyPage />
        ) : (
          <>
            <Hero />
            <Problem />
            <Demo />
            <Value />
            <HowItWorks />
            <Calculator />
            <Pricing />
            <Security />
            <Team />
            <Faq />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      {lab && <ThemeLab />}
    </>
  )
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  )
}
