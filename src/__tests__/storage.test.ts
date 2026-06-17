import { describe, it, expect, beforeEach } from 'vitest'
import { loadState, saveState, clearState } from '../utils/storage'
import type { UserPetState } from '../types/pet'

describe('storage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('loadState returns default when nothing is saved', () => {
    const state = loadState()
    expect(state.ownedPets).toEqual([])
    expect(state.activePetId).toBeNull()
    expect(state.lastDrawAt).toBeNull()
    expect(state.nextDrawAt).toBeNull()
  })

  it('saveState and loadState round-trip', () => {
    const state: UserPetState = {
      ownedPets: [
        {
          id: 'test_pet',
          baseName: 'Test',
          rarity: 'common',
          emoji: '🐦',
          mood: 'calm',
          affinity: 5,
          maxAffinity: 1000,
          obtainedAt: '2026-06-17T00:00:00.000Z',
        },
      ],
      activePetId: 'test_pet',
      lastDrawAt: '2026-06-17T00:00:00.000Z',
      nextDrawAt: '2026-06-18T00:00:00.000Z',
    }
    saveState(state)
    const loaded = loadState()
    expect(loaded.ownedPets).toHaveLength(1)
    expect(loaded.ownedPets[0].id).toBe('test_pet')
    expect(loaded.activePetId).toBe('test_pet')
    expect(loaded.lastDrawAt).toBe('2026-06-17T00:00:00.000Z')
  })

  it('clearState removes data', () => {
    saveState({
      ownedPets: [],
      activePetId: 'something',
      lastDrawAt: null,
      nextDrawAt: null,
    })
    clearState()
    const state = loadState()
    expect(state.activePetId).toBeNull()
  })

  it('loadState handles corrupted data gracefully', () => {
    localStorage.setItem('cyber-pet-blindbox:user-state:v1', 'not-json')
    const state = loadState()
    expect(state.ownedPets).toEqual([])
  })
})
