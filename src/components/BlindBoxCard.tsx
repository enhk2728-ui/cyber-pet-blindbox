interface BlindBoxCardProps {
  isDrawing: boolean
  animate: boolean
}

export function BlindBoxCard({ isDrawing, animate }: BlindBoxCardProps) {
  return (
    <div className="flex justify-center mb-8">
      <div
        className={`w-[140px] h-[140px] rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg transition-transform select-none ${
          animate ? 'animate-[wiggle_0.3s_ease-in-out_infinite]' : ''
        } ${isDrawing ? 'scale-105' : 'hover:scale-[1.02]'}`}
        style={{
          animationDuration: animate ? '0.3s' : undefined,
        }}
      >
        <span className="text-white text-5xl font-bold select-none">
          {isDrawing ? '...' : '?'}
        </span>
      </div>
    </div>
  )
}
