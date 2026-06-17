export type RarityKey = 'epic' | 'legendary' | 'top' | 'advanced' | 'common'
export type MoodKey = 'calm' | 'happy' | 'excited' | 'sleepy' | 'hungry'
export type ColorTheme = 'green_gold' | 'blue_cyber' | 'purple_neon' | 'orange_fire'
export type AffinityStage = '初识' | '熟悉' | '伙伴' | '亲密' | '挚友' | '终极羁绊'

export interface RarityConfig {
  key: RarityKey
  label: string
  icon: string
  probability: number
  color: string
}

export interface CyberPet {
  id: string
  baseName: string
  customName?: string
  rarity: RarityKey
  emoji: string
  mood: MoodKey
  affinity: number
  maxAffinity: number
  obtainedAt: string
  colorTheme?: ColorTheme
  outfit?: string
}

export interface UserPetState {
  ownedPets: CyberPet[]
  activePetId: string | null
  lastDrawAt: string | null
  nextDrawAt: string | null
}

export interface MoodConfig {
  key: MoodKey
  label: string
  emoji: string
}
