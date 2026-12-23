// All prices in COP, VAT (IVA) not included. Change a number here and every place that shows it updates.
// These are BASE prices: every case also has a monthly payment (`support`) and pay by result (`result`).
// Every case is one task done with AI. systems = client programs we connect: each one adds SYSTEM to BASE.
// The lowest price and the average on the page are computed from this list.
const BASE = 13100000
const SYSTEM = 3400000
const WEEKS = [[5, 6], [7, 8], [9, 10]] // delivery time, by number of systems

// id: sent with the contact form (it must exist in PLANS of api/contact.js). k: copy keys pricing.<k>.*
const cases = [
  { id: 'emails', k: 'c1', systems: 0 },
  { id: 'documents', k: 'c2', systems: 0 },
  { id: 'quotes', k: 'c3', systems: 1 },
  { id: 'invoices', k: 'c4', systems: 1 },
  { id: 'orders', k: 'c5', systems: 2 },
  { id: 'reports', k: 'c6', systems: 2 },
].map((c) => ({ ...c, price: BASE + c.systems * SYSTEM, weeks: WEEKS[c.systems] }))

const prices = cases.map((c) => c.price)
const lowest = Math.min(...prices)
const average = Math.round(prices.reduce((sum, p) => sum + p, 0) / prices.length / 100000) * 100000

export const PRICES = {
  cases,
  lowest,
  average,
  calculator: { min: lowest, max: Math.max(...prices) }, // range for the payback estimate
  assessment: 5200000,
  support: 2250000, // monthly payment (servers, AI and support), after the 2 months included in every base price
  extraHour: 200000,
  mediaModule: 3600000, // photo module; the video module costs more
  result: { min: 10, max: 25, months: 12 }, // pay by result, in every case: % of the proven net improvement, never more than the base price
  smallBiz: { setup: 2500000, monthly: 390000, minMonths: 4 },
}
