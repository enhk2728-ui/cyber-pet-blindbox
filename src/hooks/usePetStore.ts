import { useState, useCallback, useEffect } from 'react'
import type { CyberPet, UserPetState, MoodKey, ColorTheme } from '../types/pet'
import { loadState, saveState } from '../utils/storage'
import { drawRarity } from '../utils/drawPet'
import { PET_POOL } from '../data/pets'

function createPetFromPool(rarity: ReturnType<typeof drawRarity>): CyberPet {
  const candidates = PET_POOL.filter((p) => p.rarity === rarity)
  const template = candidates[Math.floor(Math.random() * candidates.length)]
  const now = new Date().toISOString()
  return {
    ...template,
    id: template.id,
    mood: 'calm',
    affinity: 0,
    maxAffinity: 1000,
    obtainedAt: now,
  }
}

let globalState: UserPetState = loadState()
const listeners = new Set<() => void>()

export function mergeDuplicatePet(
  state: UserPetState,
  pet: CyberPet,
  nowISO: string,
  nextDrawAtISO: string,
): UserPetState {
  const updated = {
    ...pet,
    affinity: Math.min(pet.affinity + 10, pet.maxAffinity),
  }

  return {
    ...state,
    ownedPets: state.ownedPets.map((item) => (item.id === pet.id ? updated : item)),
    activePetId: pet.id,
    lastDrawAt: nowISO,
    nextDrawAt: nextDrawAtISO,
  }
}

function notify() {
  for (const fn of listeners) fn()
}

function commit() {
  saveState(globalState)
  notify()
}

export function usePetStore() {
  const [, setTick] = useState(0)
  const refresh = useCallback(() => setTick((n) => n + 1), [])

  useEffect(() => {
    listeners.add(refresh)
    return () => { listeners.delete(refresh) }
  }, [refresh])

  const drawPet = useCallback((): { pet: CyberPet; isDuplicate: boolean } => {
    const rarity = drawRarity()
    const newPet = createPetFromPool(rarity)
    const existing = globalState.ownedPets.find((p) => p.id === newPet.id)

    if (existing) {
      const nowISO = new Date().toISOString()
      const nextDrawAtISO = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
      globalState = mergeDuplicatePet(globalState, existing, nowISO, nextDrawAtISO)
      commit()
      return { pet: globalState.ownedPets.find((p) => p.id === existing.id) ?? existing, isDuplicate: true }
    }

    const saved: CyberPet = {
      ...newPet,
      mood: 'calm',
      affinity: 0,
      maxAffinity: 1000,
      obtainedAt: new Date().toISOString(),
    }

    globalState = {
      ...globalState,
      ownedPets: [...globalState.ownedPets, saved],
      activePetId: saved.id,
      lastDrawAt: new Date().toISOString(),
      nextDrawAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    }
    commit()
    return { pet: saved, isDuplicate: false }
  }, [])

  const getActivePet = useCallback((): CyberPet | null => {
    if (!globalState.activePetId) return null
    return globalState.ownedPets.find((p) => p.id === globalState.activePetId) ?? null
  }, [])

  const getPetById = useCallback((id: string): CyberPet | null => {
    return globalState.ownedPets.find((p) => p.id === id) ?? null
  }, [])

  const setActivePet = useCallback((id: string) => {
    globalState = { ...globalState, activePetId: id }
    commit()
  }, [])

  const updatePet = useCallback((id: string, patch: Partial<CyberPet>) => {
    globalState = {
      ...globalState,
      ownedPets: globalState.ownedPets.map((p) =>
        p.id === id ? { ...p, ...patch } : p,
      ),
    }
    commit()
  }, [])

  const petPet = useCallback((id: string): { newAffinity: number; mood: MoodKey } => {
    const pet = globalState.ownedPets.find((p) => p.id === id)
    if (!pet) return { newAffinity: 0, mood: 'calm' }
    const newAffinity = Math.min(pet.affinity + 1, pet.maxAffinity)
    const newMood: MoodKey = Math.random() < 0.5 ? 'happy' : pet.mood
    updatePet(id, { affinity: newAffinity, mood: newMood })
    return { newAffinity, mood: newMood }
  }, [updatePet])

  const setName = useCallback((id: string, name: string) => {
    updatePet(id, { customName: name })
  }, [updatePet])

  const setColorTheme = useCallback((id: string, theme: ColorTheme) => {
    updatePet(id, { colorTheme: theme })
  }, [updatePet])

  const setOutfit = useCallback((id: string, outfit: string) => {
    updatePet(id, { outfit })
  }, [updatePet])

  const state = globalState

  return {
    state,
    drawPet,
    getActivePet,
    getPetById,
    setActivePet,
    updatePet,
    petPet,
    setName,
    setColorTheme,
    setOutfit,
    refresh,
  }
}
