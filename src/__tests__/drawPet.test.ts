import { describe, it, expect } from 'vitest'
import { drawRarity } from '../utils/drawPet'

describe('drawRarity', () => {
  it('returns epic for roll < 3', () => {
    expect(drawRarity(0)).toBe('epic')
    expect(drawRarity(2.99)).toBe('epic')
  })

  it('returns legendary for 3 <= roll < 10', () => {
    expect(drawRarity(3)).toBe('legendary')
    expect(drawRarity(5)).toBe('legendary')
    expect(drawRarity(9.99)).toBe('legendary')
  })

  it('returns top for 10 <= roll < 25', () => {
    expect(drawRarity(10)).toBe('top')
    expect(drawRarity(17)).toBe('top')
    expect(drawRarity(24.99)).toBe('top')
  })

  it('returns advanced for 25 <= roll < 55', () => {
    expect(drawRarity(25)).toBe('advanced')
    expect(drawRarity(40)).toBe('advanced')
    expect(drawRarity(54.99)).toBe('advanced')
  })

  it('returns common for roll >= 55', () => {
    expect(drawRarity(55)).toBe('common')
    expect(drawRarity(77)).toBe('common')
    expect(drawRarity(99.99)).toBe('common')
  })

  it('returns common for roll = 100 (edge case)', () => {
    expect(drawRarity(100)).toBe('common')
  })

  it('produces a valid rarity without seed (random)', () => {
    const valid = ['epic', 'legendary', 'top', 'advanced', 'common']
    // Run many times to ensure it never crashes
    for (let i = 0; i < 100; i++) {
      const result = drawRarity()
      expect(valid).toContain(result)
    }
  })
})
