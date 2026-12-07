import { test } from 'node:test'
import assert from 'node:assert/strict'
import { TERMS } from '../lib/content/glossary.js'
import { MORE } from '../lib/content/glossaryMore.js'

const slugs = new Set(TERMS.map((t) => t.slug))

test('chaque complément correspond à une fiche existante', () => {
  for (const slug of Object.keys(MORE)) assert.ok(slugs.has(slug), `fiche inconnue : ${slug}`)
})

test('sections et FAQ bien formées', () => {
  for (const [slug, m] of Object.entries(MORE)) {
    assert.ok(m.sections.length >= 2, `${slug} : au moins deux sections`)
    for (const s of m.sections) assert.ok(s.h && (s.p?.length || s.ul?.length), `${slug} : section vide`)
    assert.ok(m.faq.length >= 2, `${slug} : au moins deux questions`)
    const qs = new Set(m.faq.map((f) => f.q))
    assert.equal(qs.size, m.faq.length, `${slug} : question en double`)
    for (const f of m.faq) assert.ok(f.q.endsWith('?') && f.a.length > 40, `${slug} : FAQ incomplète`)
  }
})

test('taux 2026 cohérents avec lib/tax.js', () => {
  const all = JSON.stringify(MORE)
  assert.ok(!/30 ?% de flat tax|flat tax de 30/.test(all), 'ancien taux de flat tax')
  assert.ok(!/17,2 % de prélèvements sociaux sur (les )?dividendes/.test(all))
})
