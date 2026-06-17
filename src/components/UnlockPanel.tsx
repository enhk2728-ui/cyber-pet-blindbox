interface UnlockPanelProps {
  affinity: number
}

const UNLOCKS = [
  { threshold: 50, locked: '亲密度达到 50 后解锁知识分享', unlocked: '已解锁知识分享' },
  { threshold: 100, locked: '亲密度达到 100 后解锁宠物聊天', unlocked: '已解锁宠物聊天' },
  { threshold: 1000, locked: '亲密度达到 1000 后解锁终极彩蛋', unlocked: '已解锁终极彩蛋' },
]

export function UnlockPanel({ affinity }: UnlockPanelProps) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white/80 p-5 shadow-sm backdrop-blur">
      <div className="space-y-2">
        {UNLOCKS.map((item) => {
          const unlocked = affinity >= item.threshold
          return (
            <div
              key={item.threshold}
              className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm transition-colors ${
                unlocked ? 'bg-green-50 text-green-700' : 'bg-gray-50 text-gray-500'
              }`}
            >
              <span className="text-base">{unlocked ? '✅' : '🔒'}</span>
              <span>{unlocked ? item.unlocked : item.locked}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
