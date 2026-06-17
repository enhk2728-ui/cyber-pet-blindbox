export function formatCountdown(seconds: number): string {
  if (seconds <= 0) return '00:00:00'
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':')
}

export function secondsUntil(targetISO: string): number {
  const target = new Date(targetISO).getTime()
  const now = Date.now()
  return Math.max(0, Math.floor((target - now) / 1000))
}

export function formatDate(iso: string): string {
  const d = new Date(iso)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function isCoolingDown(nextDrawAt: string | null): boolean {
  if (!nextDrawAt) return false
  return new Date(nextDrawAt).getTime() > Date.now()
}
