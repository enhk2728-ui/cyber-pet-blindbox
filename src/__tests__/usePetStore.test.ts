import { describe, expect, it } from 'vitest'
import { mergeDuplicatePet } from '../hooks/usePetStore'
import type { CyberPet, UserPetState } from '../types/pet'

const pet: CyberPet = {
  id: 'mirror_beetle',
  baseName: '镜面甲虫',
  rarity: 'top',
  emoji: '🪲',
  mood: 'calm',
  affinity: 25,
  maxAffinity: 1000,
  obtainedAt: '2026-06-17T00:00:00.000Z',
}

describe('mergeDuplicatePet', () => {
  it('adds 10 affinity and updates cooldown state without duplicating the pet', () => {
    const state: UserPetState = {
      ownedPets: [pet],
      activePetId: 'mirror_beetle',
      lastDrawAt: null,
      nextDrawAt: null,
    }

    const next = mergeDuplicatePet(
      state,
      pet,
      '2026-06-17T10:00:00.000Z',
      '2026-06-18T10:00:00.000Z',
    )

    expect(next.ownedPets).toHaveLength(1)
    expect(next.ownedPets[0]).toMatchObject({ id: 'mirror_beetle', affinity: 35 })
    expect(next.lastDrawAt).toBe('2026-06-17T10:00:00.000Z')
    expect(next.nextDrawAt).toBe('2026-06-18T10:00:00.000Z')
  })

  it('caps duplicate affinity at maxAffinity', () => {
    const maxedPet = { ...pet, affinity: 995 }
    const next = mergeDuplicatePet(
      { ownedPets: [maxedPet], activePetId: null, lastDrawAt: null, nextDrawAt: null },
      maxedPet,
      '2026-06-17T10:00:00.000Z',
      '2026-06-18T10:00:00.000Z',
    )

    expect(next.ownedPets[0].affinity).toBe(1000)
  })
})
