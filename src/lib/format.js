// Prices are plain integers in COP. They are printed ONLY through these functions.
export function formatCOP(value, lang) {
  const locale = lang === 'en' ? 'en-US' : 'es-CO'
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value)
}
// es: 6.500.000   en: 6,500,000
export function money(value, lang) {
  return '$' + formatCOP(value, lang)
}
// fill('Minimum of {m} months', { m: 4 }) -> 'Minimum of 4 months'
export function fill(str, vars) {
  return str.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m))
}
