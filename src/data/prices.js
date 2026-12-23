// All prices in COP, VAT (IVA) not included. Change a number here and every place that shows it updates.
// Packages cover ONE process. weeks = [min, max]. from: true prints "Desde" / "From" above the price.
const packages = {
  basic: { price: 8600000, weeks: [4, 5] },
  intermediate: { price: 12100000, weeks: [5, 6] },
  complete: { price: 16500000, weeks: [7, 8] },
  extended: { price: 23500000, weeks: [11, 13], from: true },
}

export const PRICES = {
  packages,
  calculator: { min: packages.basic.price, max: packages.complete.price }, // range for the payback estimate
  assessment: 5200000,
  support: 2250000, // per month
  extraHour: 200000,
  mediaModule: 3600000, // photo module; the video module costs more
  result: { min: 10, max: 25, months: 12 }, // optional pay-by-result, in % of the net benefit
  smallBiz: { setup: 2500000, monthly: 390000, minMonths: 4 },
}
