interface ActionGridProps {
  affinity: number
  onPet: () => void
  onOutfit: () => void
  onColor: () => void
  onAttributes: () => void
}

export function ActionGrid({ affinity, onPet, onOutfit, onColor, onAttributes }: ActionGridProps) {
  const outfitLocked = affinity < 50

  const base =
    'flex h-[88px] flex-col items-center justify-center gap-2 rounded-2xl border text-sm font-semibold transition-all hover:-translate-y-0.5'

  return (
    <div className="mb-5 grid grid-cols-4 gap-3 max-[460px]:grid-cols-2">
      <button onClick={onPet} className={`${base} border-blue-100 bg-blue-50 text-blue-700 hover:bg-blue-100`}>
        <span className="text-2xl">🤚</span>
        抚摸
      </button>
      <button
        onClick={onOutfit}
        className={`${base} ${outfitLocked ? 'border-gray-100 bg-gray-50 text-gray-400' : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'}`}
      >
        <span className="text-2xl">{outfitLocked ? '🔒' : '🎽'}</span>
        换装
      </button>
      <button onClick={onColor} className={`${base} border-gray-200 bg-white text-gray-700 hover:bg-gray-50`}>
        <span className="text-2xl">🎨</span>
        配色
      </button>
      <button onClick={onAttributes} className={`${base} border-gray-200 bg-white text-gray-700 hover:bg-gray-50`}>
        <span className="text-2xl">📋</span>
        属性
      </button>
    </div>
  )
}
