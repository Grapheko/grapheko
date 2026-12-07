// Accords autour du nom d’un actif. Sans dépendance : testable directement avec node:test.
// « du MSCI World », « d’Ethereum », « de l’or », « de l’action LVMH » : complément du nom correct
const STOCKS = ['lvmh', 'totalenergies', 'airbus']
export function ofAsset(a) {
  if (a.slug === 'or') return 'de l’or'
  if (STOCKS.includes(a.slug)) return `de l’action ${a.name}`
  if (a.kind === 'bourse' || a.slug === 'bitcoin') return `du ${a.name}`
  return /^[AEIOUYaeiouy]/.test(a.name) ? `d’${a.name}` : `de ${a.name}`
}

// Nom en début de phrase (« L’or ») et après « sur » (« sur l’or », « sur le MSCI World »)
export const capName = (a) => (a.slug === 'or' ? 'L’or' : a.name)
export function onAsset(a) {
  if (a.slug === 'or') return 'sur l’or'
  if (a.kind === 'bourse' && !STOCKS.includes(a.slug)) return `sur le ${a.name}`
  return `sur ${a.name}`
}

