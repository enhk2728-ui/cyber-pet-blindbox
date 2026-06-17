import type { MoodKey } from '../types/pet'
import { MOODS } from '../data/moods'

interface PetAvatarProps {
  emoji: string
  mood: MoodKey
  animate: boolean
}

export function PetAvatar({ emoji, mood, animate }: PetAvatarProps) {
  const moodConfig = MOODS.find((m) => m.key === mood) ?? MOODS[0]

  return (
    <div className="flex justify-center mb-4">
      <div className="relative">
        <div className="w-[170px] h-[170px] rounded-full bg-gradient-to-br from-blue-100 to-blue-50 border-4 border-blue-200 flex items-center justify-center">
          <span
            className={`text-6xl select-none transition-transform ${
              animate ? 'animate-[bounce_0.4s_ease-out]' : ''
            }`}
          >
            {emoji}
          </span>
        </div>
        <span className="absolute bottom-2 right-3 text-2xl bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-sm border border-gray-100 select-none">
          {moodConfig.emoji}
        </span>
      </div>
    </div>
  )
}
