import type { AffinityStage } from '../types/pet'

function getAffinityStage(affinity: number): AffinityStage {
  if (affinity >= 1000) return '终极羁绊'
  if (affinity >= 700) return '挚友'
  if (affinity >= 300) return '亲密'
  if (affinity >= 100) return '伙伴'
  if (affinity >= 50) return '熟悉'
  return '初识'
}

function getStageColor(stage: AffinityStage): string {
  switch (stage) {
    case '终极羁绊':
      return '#b23a48'
    case '挚友':
      return '#c66a2e'
    case '亲密':
      return '#7b3f98'
    case '伙伴':
      return '#1f6f8b'
    case '熟悉':
      return '#4a90d9'
    case '初识':
      return '#6d7771'
  }
}

interface AffinityCardProps {
  affinity: number
  maxAffinity: number
}

export function AffinityCard({ affinity, maxAffinity }: AffinityCardProps) {
  const stage = getAffinityStage(affinity)
  const pct = Math.min(100, (affinity / maxAffinity) * 100)
  const stageColor = getStageColor(stage)

  return (
    <div className="mb-5 rounded-2xl border border-gray-100 bg-white/80 p-5 shadow-sm backdrop-blur">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-700">亲密度</h3>
        <span className="rounded-full px-2 py-0.5 text-xs font-semibold text-white" style={{ backgroundColor: stageColor }}>
          {stage}
        </span>
      </div>
      <div className="mb-2 h-2.5 overflow-hidden rounded-full bg-gray-200">
        <div className="h-full rounded-full bg-blue-500 transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
      <div className="text-right text-xs tabular-nums text-gray-500">
        {affinity} / {maxAffinity}
      </div>
    </div>
  )
}
