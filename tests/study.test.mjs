import { test } from 'node:test'
import assert from 'node:assert/strict'
import { crisisDrop, assetSummary, holdingStats, monthGap } from '../lib/study.js'

// Série mensuelle à partir de janvier de l'année donnée
const series = (start, closes) => closes.map((close, i) => {
  const y = start + Math.floor(i / 12)
  return { m: `${y}-${String((i % 12) + 1).padStart(2, '0')}`, close }
})

test('écart en mois', () => {
  assert.equal(monthGap('2007-10', '2009-02'), 16)
  assert.equal(monthGap('2020-01', '2020-01'), 0)
})

test('chute pendant une crise : sommet de la fenêtre, creux, retour', () => {
  const crisis = { peak: ['2020-02', '2020-04'], end: '2020-08' }
  const p = series(2020, [90, 100, 120, 110, 80, 60, 70, 100, 115, 121, 130])
  const r = crisisDrop(p, crisis)
  assert.equal(r.peak, '2020-03'); assert.equal(r.trough, '2020-06'); assert.equal(r.drop, -50)
  assert.equal(r.monthsToTrough, 3)
  assert.equal(r.recovered, '2020-10'); assert.equal(r.monthsToRecover, 7)
})

test('crise : pas encore remonté, ou historique trop court', () => {
  const crisis = { peak: ['2020-01', '2020-02'], end: '2020-06' }
  const r = crisisDrop(series(2020, [100, 90, 80, 85]), crisis)
  assert.equal(r.recovered, null); assert.equal(r.monthsToRecover, null)
  assert.equal(crisisDrop(series(2021, [100, 90]), crisis), null)
})

test('crise : aucune baisse après le sommet', () => {
  const r = crisisDrop(series(2020, [100, 110, 120]), { peak: ['2020-01', '2020-02'], end: '2020-03' })
  assert.equal(r.drop, 0)
})

test('synthèse : pire chute, chutes de plus de 20 %, temps passé loin du record', () => {
  const s = assetSummary(series(2020, [100, 70, 100, 110, 85, 120, 100]))
  assert.ok(Math.abs(s.worst.drop - -30) < 1e-9)
  assert.equal(s.drops20, 2) // -30 % puis -22,7 %
  // mois à plus de 10 % sous le record : 70, 85 et 100 (record 120) = 3 sur 7
  assert.ok(Math.abs(s.deepShare - (3 / 7) * 100) < 1e-9)
  assert.ok(Math.abs(s.fromPeak - (100 / 120 - 1) * 100) < 1e-9)
})

test('durées de détention : fenêtres glissantes', () => {
  // 14 mois : 2 fenêtres de 1 an
  const p = series(2020, [100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 110, 90])
  const h = holdingStats(p, 1)
  assert.equal(h.windows, 2); assert.equal(h.positiveShare, 50)
  assert.ok(Math.abs(h.worst - -10) < 1e-9); assert.ok(Math.abs(h.median - 0) < 1e-9)
  assert.equal(holdingStats(p, 5), null)
})
