interface CountdownTimerProps {
  display: string
  canDraw: boolean
  onDraw: () => void
  isDrawing: boolean
}

export function CountdownTimer({ display, canDraw, onDraw, isDrawing }: CountdownTimerProps) {
  return (
    <div className="mb-8">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-semibold text-gray-700">距离下次抽取</span>
        <span className="font-mono text-lg font-bold tabular-nums text-gray-800">{display}</span>
      </div>
      <button
        onClick={onDraw}
        disabled={!canDraw || isDrawing}
        className={`w-full rounded-xl py-3 text-base font-semibold text-white transition-all ${
          canDraw && !isDrawing
            ? 'cursor-pointer bg-[#5d8fd6] hover:bg-[#4f7fc4] active:scale-[0.98]'
            : 'cursor-not-allowed bg-[#9bb8df] text-white/90'
        }`}
      >
        {isDrawing ? '抽取中...' : canDraw ? '立即抽取' : '冷却中...'}
      </button>
    </div>
  )
}
