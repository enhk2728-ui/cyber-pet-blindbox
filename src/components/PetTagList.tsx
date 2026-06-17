import { PET_POOL } from '../data/pets'

export function PetTagList() {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-gray-700">可获得的赛博宠物</h3>
        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
          {PET_POOL.length} 只
        </span>
      </div>
      <div className="max-h-60 overflow-y-auto rounded-2xl border border-gray-100 bg-gray-50/60 p-3">
        <div className="flex flex-wrap gap-2">
          {PET_POOL.map((pet) => (
            <span
              key={pet.id}
              className="inline-flex items-center gap-1 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700"
            >
              <span>{pet.emoji}</span>
              {pet.baseName}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
