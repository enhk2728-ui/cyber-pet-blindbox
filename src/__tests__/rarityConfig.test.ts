import { describe, expect, it } from 'vitest'
import { RARITY_CONFIG } from '../data/rarity'

describe('RARITY_CONFIG', () => {
  it('has a visible icon for every rarity row', () => {
    expect(RARITY_CONFIG.map((rarity) => [rarity.key, rarity.icon])).toEqual([
      ['epic', '🔥'],
      ['legendary', '⭐'],
      ['top', '💎'],
      ['advanced', '🔷'],
      ['common', '⚪'],
    ])
  })

  it('keeps the Chinese rarity labels and probabilities in screenshot order', () => {
    expect(RARITY_CONFIG.map((rarity) => `${rarity.icon}${rarity.label}:${rarity.probability}%`)).toEqual([
      '🔥史诗级:3%',
      '⭐传说级:7%',
      '💎顶尖级:15%',
      '🔷中高级:30%',
      '⚪普通级:45%',
    ])
  })
})
