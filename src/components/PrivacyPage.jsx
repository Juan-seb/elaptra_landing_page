import { useLang } from '../i18n/LangContext.jsx'
import Section from './ui/Section.jsx'

// Legal text, Spanish only on purpose (the law and the authority are Colombian). It is the one place in the
// project where sentences are written in the component instead of src/content. Every [bracket] stays visible
// until the founders fill it, and a lawyer must review the final text before the form goes live.
const INTRO =
  'Esta política explica cómo [razón social o nombres de los socios] trata los datos personales que recibe a través de esta página, de acuerdo con la Ley 1581 de 2012 y sus decretos reglamentarios.'

const BLOCKS = [
  {
    h: 'Responsable del tratamiento',
    p: '[Razón social o nombres de los socios], NIT [por definir], con domicilio en Bogotá, Colombia. Correo para solicitudes: [CORREO].',
  },
  {
    h: 'Qué datos recogemos',
    p: 'Los que escribes en el formulario de contacto: nombre, empresa, correo electrónico, teléfono (opcional), tamaño de la empresa, mensaje y el plan por el que preguntas.',
  },
  {
    h: 'Para qué los usamos',
    p: 'Para responder tu solicitud y agendar la llamada. No los usamos para nada más sin pedirte una nueva autorización.',
  },
  {
    h: 'Con quién los compartimos',
    p: 'Solo con los proveedores que entregan tu mensaje: Vercel, que aloja la página y procesa el formulario; Resend, que envía el correo; y nuestro proveedor de correo [nombre del proveedor]. No vendemos tus datos. Las tipografías de la página se cargan desde Google Fonts, que recibe tu dirección IP.',
  },
  {
    h: 'Cookies y analítica',
    p: 'Esta página no usa cookies ni herramientas de analítica. Solo guarda en tu navegador el idioma y el tema (claro u oscuro) que elijas.',
  },
  {
    h: 'Cuánto tiempo los guardamos',
    p: '[Definir el plazo, por ejemplo 24 meses desde el último contacto.]',
  },
  {
    h: 'Tus derechos',
    p: 'Como titular puedes conocer, actualizar y rectificar tus datos, pedir que los eliminemos, revocar la autorización y presentar una queja ante la Superintendencia de Industria y Comercio.',
  },
  {
    h: 'Cómo ejercer tus derechos',
    p: 'Escríbenos a [CORREO]. Respondemos en el plazo que fija la ley: [confirmar con el abogado los días hábiles para consultas y para reclamos].',
  },
]

export default function PrivacyPage() {
  const { t } = useLang()
  return (
    <Section id="privacy" tone="canvas" labelledBy="privacy-title">
      <a href="#hero" className="mb-8 inline-flex min-h-11 items-center font-semibold text-accent-ink underline decoration-2 underline-offset-4">
        {t('common.home')}
      </a>
      <h1 id="privacy-title" className="max-w-[28ch] text-h2 font-normal text-ink">
        Política de tratamiento de datos personales
      </h1>
      <p className="mt-4 max-w-[70ch] text-lead text-muted">{INTRO}</p>
      <ol className="mt-10 max-w-[70ch] space-y-8">
        {BLOCKS.map((b, i) => (
          <li key={b.h}>
            <h2 className="text-h3 font-medium text-ink">
              {i + 1}. {b.h}
            </h2>
            <p className="mt-2 text-muted">{b.p}</p>
          </li>
        ))}
      </ol>
      <p className="mt-10 text-sm text-muted">Última actualización: [fecha].</p>
    </Section>
  )
}
