import type { RarityConfig } from '../types/pet'

export const RARITY_CONFIG: RarityConfig[] = [
  { key: 'epic', label: '史诗级', icon: '🔥', probability: 3, color: '#b23a48' },
  { key: 'legendary', label: '传说级', icon: '⭐', probability: 7, color: '#c66a2e' },
  { key: 'top', label: '顶尖级', icon: '💎', probability: 15, color: '#7b3f98' },
  { key: 'advanced', label: '中高级', icon: '🔷', probability: 30, color: '#1f6f8b' },
  { key: 'common', label: '普通级', icon: '⚪', probability: 45, color: '#6d7771' },
]
