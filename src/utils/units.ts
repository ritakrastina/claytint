export const UNITS = ['parts', 'grams', 'ounces'] as const

export type Unit = (typeof UNITS)[number]
export type WeightUnit = Exclude<Unit, 'parts'>

export const WEIGHT_UNITS: Record<
  WeightUnit,
  {
    symbol: string
    gramsPerUnit: number
    step: number
    decimals: number
  }
> = {
  grams: {
    symbol: 'g',
    gramsPerUnit: 1,
    step: 1,
    decimals: 2,
  },
  ounces: {
    symbol: 'oz',
    gramsPerUnit: 28.349523125,
    step: 0.1,
    decimals: 3,
  },
}

export const gramsToUnit = (grams: number, unit: WeightUnit) => {
  const { gramsPerUnit, decimals } = WEIGHT_UNITS[unit]
  return Number((grams / gramsPerUnit).toFixed(decimals))
}

export const formatWeight = (grams: number, unit: WeightUnit) => {
  const { symbol, decimals } = WEIGHT_UNITS[unit]
  const value = gramsToUnit(grams, unit)
  const smallest = 10 ** -decimals // smallest value, e.g., 3 decimals -> 0.001

  return value === 0
    ? `< ${smallest.toFixed(decimals)} ${symbol}`
    : `${value.toFixed(decimals)} ${symbol}`
}

// Fractions of a part, in eighths
const EIGHTHS = ['', '1/8', '1/4', '3/8', '1/2', '5/8', '3/4', '7/8']

export const formatParts = (parts: number) => {
  const eighths = Math.round(parts * 8)
  const whole = Math.floor(eighths / 8)
  const fraction = EIGHTHS[eighths % 8]
  const amount = !fraction ? whole : whole ? `${whole} ${fraction}` : fraction
  return `${amount} ${parts <= 1 ? 'part' : 'parts'}`
}
