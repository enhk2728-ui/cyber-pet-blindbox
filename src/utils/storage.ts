import type { UserPetState } from '../types/pet'

const STORAGE_KEY = 'cyber-pet-blindbox:user-state:v1'

function defaultState(): UserPetState {
  return {
    ownedPets: [],
    activePetId: null,
    lastDrawAt: null,
    nextDrawAt: null,
  }
}

export function loadState(): UserPetState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState()
    return JSON.parse(raw) as UserPetState
  } catch {
    return defaultState()
  }
}

export function saveState(state: UserPetState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function clearState(): void {
  localStorage.removeItem(STORAGE_KEY)
}
