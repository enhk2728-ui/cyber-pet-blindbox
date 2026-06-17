import { RARITY_CONFIG } from '../data/rarity'

export function RarityProbabilityList() {
  return (
    <div className="mb-6">
      <h3 className="mb-3 text-sm font-semibold text-gray-700">稀有度概率</h3>
      <div className="space-y-2">
        {RARITY_CONFIG.map((rarity) => (
          <div key={rarity.key} className="flex items-center gap-3 text-sm">
            <span className="flex w-20 items-center gap-1.5 text-gray-600">
              <span className="w-5 text-center leading-none">{rarity.icon}</span>
              {rarity.label}
            </span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${rarity.probability}%`,
                  backgroundColor: rarity.color,
                }}
              />
            </div>
            <span className="w-10 text-right text-xs text-gray-500">{rarity.probability}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
