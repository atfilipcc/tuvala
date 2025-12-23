/**
 * Format price in NOK (Norwegian Krone)
 * @param priceInOre - Price in øre (1/100 of NOK)
 * @returns Formatted price string
 */
export function formatPrice(priceInOre: number): string {
  const priceInNok = priceInOre / 100
  return new Intl.NumberFormat('nb-NO', {
    style: 'currency',
    currency: 'NOK',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(priceInNok)
}

/**
 * Format price modifier (e.g., +500)
 * @param priceInOre - Price modifier in øre
 * @returns Formatted modifier string
 */
export function formatPriceModifier(priceInOre: number): string {
  const priceInNok = priceInOre / 100
  return `+${priceInNok.toFixed(0)} kr`
}

