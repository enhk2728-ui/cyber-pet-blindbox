import { describe, expect, it } from 'vitest'
import { PET_POOL } from '../data/pets'
import type { RarityKey } from '../types/pet'

const VALID_RARITIES: RarityKey[] = ['epic', 'legendary', 'top', 'advanced', 'common']

describe('PET_POOL', () => {
  it('contains exactly 50 collectible pets', () => {
    expect(PET_POOL).toHaveLength(50)
  })

  it('uses unique ids for all pets', () => {
    const ids = PET_POOL.map((pet) => pet.id)
    expect(new Set(ids).size).toBe(50)
  })

  it('keeps every pet drawable with a visible name, emoji, and valid rarity', () => {
    for (const pet of PET_POOL) {
      expect(pet.baseName.trim().length).toBeGreaterThan(0)
      expect(pet.emoji.trim().length).toBeGreaterThan(0)
      expect(VALID_RARITIES).toContain(pet.rarity)
      expect(pet.maxAffinity).toBe(1000)
      expect(pet.mood).toBe('calm')
    }
  })
})
