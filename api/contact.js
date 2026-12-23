// Vercel Function: POST /api/contact. Validates the contact form and emails it through Resend.
// It stores nothing and never logs personal data. Settings (Vercel > Settings > Environment Variables):
//   RESEND_API_KEY  secret key from resend.com
//   CONTACT_TO      inbox that receives the requests
//   CONTACT_FROM    optional sender, e.g. "Elaptra <web@yourdomain.com>" once the domain is verified in Resend
const MAX_BYTES = 10_000
const SEND_TIMEOUT_MS = 10_000
const EMAIL_RE = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/
const LIMITS = { name: 100, company: 150, email: 254, phone: 40, message: 3000 }
const REQUIRED = ['name', 'company', 'email']
const SIZES = {
  size1: '1 a 10 personas',
  size2: '11 a 50 personas',
  size3: '51 a 200 personas',
  size4: 'Más de 200 personas',
}
const PLANS = {
  '': 'Sin plan elegido',
  call: 'Llamada gratuita',
  emails: 'Caso: responder correos',
  documents: 'Caso: buscar en documentos',
  quotes: 'Caso: hacer cotizaciones',
  invoices: 'Caso: registrar facturas',
  orders: 'Caso: pedidos por WhatsApp',
  reports: 'Caso: preparar informes',
  assessment: 'Diagnóstico',
  pilot: 'Piloto',
  build: 'Desarrollo a la medida',
  support: 'Soporte mensual',
  'small-business': 'Pequeño negocio',
}

const has = (map, key) => typeof key === 'string' && Object.hasOwn(map, key)
const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

// Browsers always send Origin on a POST; it must be this same site.
function sameSite(request) {
  try {
    return new URL(request.headers.get('origin')).host === request.headers.get('host')
  } catch {
    return false
  }
}

// Returns clean data, or null if anything is not what our own form would send.
function validate(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null
  const out = {}
  for (const [key, max] of Object.entries(LIMITS)) {
    const raw = input[key] ?? ''
    if (typeof raw !== 'string') return null
    // Single-line fields lose control characters, so nobody can add lines to the subject.
    const value = (key === 'message' ? raw : raw.replace(/[\u0000-\u001f\u007f]+/g, ' ')).trim()
    if (value.length > max || (REQUIRED.includes(key) && !value)) return null
    out[key] = value
  }
  if (!EMAIL_RE.test(out.email) || !has(SIZES, input.size) || !has(PLANS, input.plan ?? '') || input.consent !== true) return null
  return { ...out, size: SIZES[input.size], plan: PLANS[input.plan ?? ''], lang: input.lang === 'en' ? 'Inglés' : 'Español' }
}

export async function POST(request) {
  if (!sameSite(request)) return reply(403, { error: 'forbidden' })
  if (!(request.headers.get('content-type') || '').startsWith('application/json')) return reply(415, { error: 'type' })

  let input
  try {
    const text = await request.text()
    if (text.length > MAX_BYTES) return reply(413, { error: 'too_large' })
    input = JSON.parse(text)
  } catch {
    return reply(400, { error: 'invalid' })
  }
  if (input?.website) return reply(200, { ok: true }) // trap field: a bot. Pretend success, send nothing
  const data = validate(input)
  if (!data) return reply(400, { error: 'invalid' })

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env
  if (!RESEND_API_KEY || !CONTACT_TO) {
    console.error('contact: RESEND_API_KEY or CONTACT_TO is missing')
    return reply(500, { error: 'config' })
  }

  const text = [
    `Nombre: ${data.name}`,
    `Empresa: ${data.company}`,
    `Correo: ${data.email}`,
    `Teléfono: ${data.phone || 'No lo dio'}`,
    `Tamaño: ${data.size}`,
    `Plan: ${data.plan}`,
    `Idioma: ${data.lang}`,
    '',
    'Mensaje:',
    data.message || '(vacío)',
    '',
    `Autorizó el tratamiento de datos: sí, ${new Date().toISOString()} (UTC)`,
  ].join('\n')

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM || 'Elaptra <onboarding@resend.dev>',
        to: [CONTACT_TO],
        reply_to: data.email,
        subject: `Nueva solicitud: ${data.company}`,
        text,
      }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    })
    if (res.ok) return reply(200, { ok: true })
    console.error('contact: Resend answered', res.status)
  } catch (err) {
    console.error('contact: Resend unreachable', err.name)
  }
  return reply(502, { error: 'send' })
}
