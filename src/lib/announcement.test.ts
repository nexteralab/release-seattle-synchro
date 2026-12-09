import { describe, expect, it } from 'vitest'
import { ANNOUNCEMENT_DEFAULTS as D, announcementApplies, announcementSchema } from './announcement'

describe('announcement', () => {
  it('defaults validate', () => {
    const r = announcementSchema.safeParse(D)
    expect(r.success, JSON.stringify(!r.success && r.error.issues)).toBe(true)
  })
  it('off = never', () => expect(announcementApplies({ ...D, enabled: false }, '/', '2026-12-08')).toBe(false))
  it('dates are inclusive', () => {
    const a = { ...D, startsOn: '2026-12-01', endsOn: '2026-12-08' }
    expect(announcementApplies(a, '/', '2026-11-30')).toBe(false)
    expect(announcementApplies(a, '/', '2026-12-01')).toBe(true)
    expect(announcementApplies(a, '/', '2026-12-08')).toBe(true)
    expect(announcementApplies(a, '/', '2026-12-09')).toBe(false)
  })
  it('home only', () => {
    expect(announcementApplies({ ...D, pages: 'home' }, '/', '2026-12-08')).toBe(true)
    expect(announcementApplies({ ...D, pages: 'home' }, '/programs', '2026-12-08')).toBe(false)
  })
  it('some pages match the page and its subpages', () => {
    const a = { ...D, pages: 'some' as const, paths: ['/programs/'] }
    expect(announcementApplies(a, '/programs', '2026-12-08')).toBe(true)
    expect(announcementApplies(a, '/programs/beginner', '2026-12-08')).toBe(true)
    expect(announcementApplies(a, '/programs-x', '2026-12-08')).toBe(false)
    expect(announcementApplies(a, '/', '2026-12-08')).toBe(false)
  })
  it('bad date is rejected', () => {
    expect(announcementSchema.safeParse({ ...D, endsOn: '12/08/2026' }).success).toBe(false)
  })
})
