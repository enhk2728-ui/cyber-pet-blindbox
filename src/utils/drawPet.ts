import type { RarityKey } from '../types/pet'
import { RARITY_CONFIG } from '../data/rarity'

export function drawRarity(seed?: number): RarityKey {
  const roll = seed ?? Math.random() * 100

  if (roll < 3) return 'epic'
  if (roll < 10) return 'legendary'
  if (roll < 25) return 'top'
  if (roll < 55) return 'advanced'
  return 'common'
}

export function rarityLabel(key: RarityKey): string {
  return RARITY_CONFIG.find((r) => r.key === key)?.label ?? key
}

export function rarityColor(key: RarityKey): string {
  return RARITY_CONFIG.find((r) => r.key === key)?.color ?? '#999'
}
