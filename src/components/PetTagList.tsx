import { PET_POOL } from '../data/pets'

export function PetTagList() {
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-gray-700">部分可获得的赛博宠物</h3>
      <div className="flex flex-wrap gap-2">
        {PET_POOL.slice(0, 12).map((pet) => (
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
  )
}
