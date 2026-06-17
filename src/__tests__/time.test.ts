import { describe, it, expect } from 'vitest'
import { formatCountdown, secondsUntil, isCoolingDown, formatDate } from '../utils/time'

describe('formatCountdown', () => {
  it('returns 00:00:00 for 0 or negative', () => {
    expect(formatCountdown(0)).toBe('00:00:00')
    expect(formatCountdown(-5)).toBe('00:00:00')
  })

  it('formats seconds only', () => {
    expect(formatCountdown(5)).toBe('00:00:05')
    expect(formatCountdown(59)).toBe('00:00:59')
  })

  it('formats minutes and seconds', () => {
    expect(formatCountdown(65)).toBe('00:01:05')
    expect(formatCountdown(3599)).toBe('00:59:59')
  })

  it('formats hours', () => {
    expect(formatCountdown(3600)).toBe('01:00:00')
    expect(formatCountdown(3661)).toBe('01:01:01')
  })

  it('formats full 24h cooldown', () => {
    expect(formatCountdown(86400)).toBe('24:00:00')
  })
})

describe('secondsUntil', () => {
  it('returns 0 for past date', () => {
    const past = new Date(Date.now() - 10000).toISOString()
    expect(secondsUntil(past)).toBe(0)
  })

  it('returns positive seconds for future date', () => {
    const future = new Date(Date.now() + 5000).toISOString()
    const sec = secondsUntil(future)
    expect(sec).toBeGreaterThan(0)
    expect(sec).toBeLessThanOrEqual(5)
  })
})

describe('isCoolingDown', () => {
  it('returns false for null', () => {
    expect(isCoolingDown(null)).toBe(false)
  })

  it('returns false for past date', () => {
    const past = new Date(Date.now() - 10000).toISOString()
    expect(isCoolingDown(past)).toBe(false)
  })

  it('returns true for future date', () => {
    const future = new Date(Date.now() + 3600000).toISOString()
    expect(isCoolingDown(future)).toBe(true)
  })
})

describe('formatDate', () => {
  it('formats ISO date to YYYY-MM-DD', () => {
    expect(formatDate('2026-06-17T12:00:00Z')).toBe('2026-06-17')
    expect(formatDate('2025-01-01T00:00:00Z')).toBe('2025-01-01')
  })
})
