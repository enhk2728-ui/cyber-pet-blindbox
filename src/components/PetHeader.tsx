import type { RarityKey } from '../types/pet'
import { rarityColor, rarityLabel } from '../utils/drawPet'

interface PetHeaderProps {
  displayName: string
  rarity: RarityKey
  onOpenAttributes: () => void
}

export function PetHeader({ displayName, rarity, onOpenAttributes }: PetHeaderProps) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3">
        <span className="shrink-0 rounded-full px-3 py-1 text-xs font-semibold text-white" style={{ backgroundColor: rarityColor(rarity) }}>
          {rarityLabel(rarity)}
        </span>
        <h1 className="truncate text-xl font-bold text-gray-900">{displayName}</h1>
      </div>
      <button
        onClick={onOpenAttributes}
        className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 transition-colors hover:border-gray-300 hover:text-gray-700"
        title="设置"
      >
        ⚙
      </button>
    </div>
  )
}
