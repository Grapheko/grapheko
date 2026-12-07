import { test } from 'node:test'
import assert from 'node:assert/strict'
import { getAsset, ofAsset, onAsset, capName } from '../lib/assets.js'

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
