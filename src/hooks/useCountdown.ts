import { useEffect, useState } from 'react'
import { secondsUntil, formatCountdown } from '../utils/time'

export function useCountdown(nextDrawAt: string | null) {
  const [nowTick, setNowTick] = useState(() => Date.now())

  useEffect(() => {
    if (!nextDrawAt) return

    const interval = setInterval(() => {
      setNowTick(Date.now())
    }, 250)

    return () => clearInterval(interval)
  }, [nextDrawAt])

  const remaining = nextDrawAt ? secondsUntil(nextDrawAt) : 0
  const canDraw = !nextDrawAt || remaining <= 0

  return { remaining, canDraw, display: formatCountdown(remaining), nowTick }
}
