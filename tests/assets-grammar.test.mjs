import { test } from 'node:test'
import assert from 'node:assert/strict'
import { ofAsset, onAsset, capName } from '../lib/assetGrammar.js'

const A = {
  'msci-world': { slug: 'msci-world', name: 'MSCI World', kind: 'bourse' },
  'cac-40': { slug: 'cac-40', name: 'CAC 40', kind: 'bourse' },
  ethereum: { slug: 'ethereum', name: 'Ethereum', kind: 'crypto' },
  bitcoin: { slug: 'bitcoin', name: 'Bitcoin', kind: 'crypto' },
  solana: { slug: 'solana', name: 'Solana', kind: 'crypto' },
  or: { slug: 'or', name: 'Or', kind: 'matiere' },
  lvmh: { slug: 'lvmh', name: 'LVMH', kind: 'bourse' },
}
const getAsset = (s) => A[s]

test('complément du nom des actifs', () => {
  assert.equal(ofAsset(getAsset('msci-world')), 'du MSCI World')
  assert.equal(ofAsset(getAsset('ethereum')), 'd’Ethereum')
  assert.equal(ofAsset(getAsset('bitcoin')), 'du Bitcoin')
  assert.equal(ofAsset(getAsset('or')), 'de l’or')
  assert.equal(ofAsset(getAsset('lvmh')), 'de l’action LVMH')
  assert.equal(ofAsset(getAsset('solana')), 'de Solana')
})

test('« sur » et début de phrase', () => {
  assert.equal(onAsset(getAsset('cac-40')), 'sur le CAC 40')
  assert.equal(onAsset(getAsset('or')), 'sur l’or')
  assert.equal(onAsset(getAsset('bitcoin')), 'sur Bitcoin')
  assert.equal(capName(getAsset('or')), 'L’or')
})
