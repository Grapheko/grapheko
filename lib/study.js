// ══════════════════════════════════════════════════════════════
// Étude « chutes des marchés et temps de rattrapage » (/marches/chutes-historiques).
// Calculs purs sur les clôtures mensuelles en euros ({ m: 'AAAA-MM', close }).
// Testés dans tests/study.test.mjs.
// ══════════════════════════════════════════════════════════════
import { drawdownEpisodes } from './drawdown.js'

// Écart en mois entre deux clés 'AAAA-MM'
export const monthGap = (a, b) => (parseInt(b.slice(0, 4), 10) - parseInt(a.slice(0, 4), 10)) * 12 + (parseInt(b.slice(5), 10) - parseInt(a.slice(5), 10))

// Trois crises communes à tous les actifs, pour comparer sur la même période
// (les historiques n'ont pas la même longueur : la pire baisse « depuis le début »
// d'un actif né en 2020 n'est pas comparable à celle d'un indice suivi depuis 2003).
//   peak : fenêtre où l'on cherche le sommet d'avant-crise
//   end  : dernier mois où l'on cherche le creux
export const CRISES = [
  { key: 'crise-2008', label: 'Crise financière de 2008', short: '2008', peak: ['2007-01', '2008-08'], end: '2009-12' },
  { key: 'covid', label: 'Krach du Covid, 2020', short: 'Covid', peak: ['2019-10', '2020-02'], end: '2020-12' },
  { key: 'taux-2022', label: 'Hausse des taux, 2022', short: '2022', peak: ['2021-06', '2022-03'], end: '2023-06' },
]

// Chute d'un actif pendant une crise : du plus haut de la fenêtre d'avant-crise
// au plus bas qui suit, puis premier mois où la clôture retrouve ce plus haut.
// null si l'historique commence après le début de la fenêtre.
export function crisisDrop(points, crisis) {
  if (!points?.length || points[0].m > crisis.peak[0]) return null
  const window = points.filter((p) => p.m >= crisis.peak[0] && p.m <= crisis.peak[1])
  if (!window.length) return null
  const peak = window.reduce((a, b) => (b.close > a.close ? b : a))
  const after = points.filter((p) => p.m > peak.m && p.m <= crisis.end)
  if (!after.length) return null
  const trough = after.reduce((a, b) => (b.close < a.close ? b : a))
  if (trough.close >= peak.close) return { peak: peak.m, trough: null, drop: 0, recovered: peak.m, monthsToTrough: 0, monthsToRecover: 0 }
  const rec = points.find((p) => p.m > trough.m && p.close >= peak.close)
  return {
    peak: peak.m,
    trough: trough.m,
    drop: (trough.close / peak.close - 1) * 100,
    monthsToTrough: monthGap(peak.m, trough.m),
    recovered: rec ? rec.m : null,
    monthsToRecover: rec ? monthGap(peak.m, rec.m) : null,
  }
}

// Synthèse sur tout l'historique d'un actif
export function assetSummary(points) {
  if (!points?.length) return null
  const all = drawdownEpisodes(points, { min: -10, limit: 999 })
  let record = 0
  let deepMonths = 0
  for (const p of points) {
    if (p.close >= record) record = p.close
    else if (p.close < record * 0.9) deepMonths++
  }
  return {
    first: points[0].m,
    lastMonth: points[points.length - 1].m,
    months: points.length,
    worst: all.episodes[0] || null,
    drops20: all.episodes.filter((e) => e.drop <= -20).length,
    // Part des mois passés à plus de 10 % sous le record précédent
    deepShare: (deepMonths / points.length) * 100,
    fromPeak: all.fromPeak,
    peak: all.peak,
  }
}

// Toutes les durées de détention possibles de `years` ans (fenêtres glissantes mensuelles) :
// part des fenêtres terminées en hausse, pire et médiane des variations
export function holdingStats(points, years) {
  const n = years * 12
  if (!points || points.length <= n) return null
  const r = []
  for (let i = 0; i + n < points.length; i++) r.push((points[i + n].close / points[i].close - 1) * 100)
  const sorted = [...r].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return {
    windows: r.length,
    positiveShare: (r.filter((v) => v > 0).length / r.length) * 100,
    worst: sorted[0],
    median: sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2,
  }
}

export const HOLDING_YEARS = [1, 5, 10]
