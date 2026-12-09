import { describe, expect, it } from 'vitest'
import { FREE_TRY_DEFAULTS } from '#/features/programs/free-try/defaults'
import { TRY_OUT_DEFAULTS } from '#/features/programs/try-out/defaults'
import { COMMON_BLOCKS } from '../common'
import type { BlockDef } from '../define'
import { COMPARE_BLOCKS } from './compare'
import { FREE_TRY_BLOCKS, freeTryLayout } from './free-try'
import { TRY_OUT_BLOCKS, tryOutLayout } from './try-out'

const BLOCKS: Record<string, BlockDef> = { ...COMMON_BLOCKS, ...COMPARE_BLOCKS, ...FREE_TRY_BLOCKS, ...TRY_OUT_BLOCKS }
const OWN = { ...COMPARE_BLOCKS, ...FREE_TRY_BLOCKS, ...TRY_OUT_BLOCKS }

describe('free-try / try-out blocks', () => {
  it.each(Object.keys(OWN))('defaults of %s validate', (t) => {
    const b = BLOCKS[t]
    const r = b.schema.safeParse(b.defaults)
    expect(r.success, JSON.stringify(!r.success && r.error.issues)).toBe(true)
  })
  it.each([
    ['/programs/free-try', freeTryLayout(FREE_TRY_DEFAULTS)],
    ['/programs/try-out', tryOutLayout(TRY_OUT_DEFAULTS)],
  ] as const)('layout of %s validates', (_, layout) => {
    for (const e of layout) {
      const b = BLOCKS[e.type]
      expect(b, e.type).toBeDefined()
      const r = b.schema.safeParse({ ...b.defaults, ...e.props })
      expect(r.success, `${e.type}: ${JSON.stringify(!r.success && r.error.issues)}`).toBe(true)
    }
  })
})
