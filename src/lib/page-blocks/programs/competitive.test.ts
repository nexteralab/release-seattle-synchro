import { describe, expect, it } from 'vitest'
import { COMPETITIVE_DEFAULTS } from '#/features/programs/competitive/defaults'
import { ctaBanner } from '../common'
import type { BlockDef } from '../define'
import { COMPETITIVE_BLOCKS, competitiveLayout } from './competitive'

const BLOCKS = { ...COMPETITIVE_BLOCKS, ctaBanner } as Record<string, BlockDef>

describe('competitive blocks', () => {
  it.each(Object.keys(COMPETITIVE_BLOCKS))('defaults of %s validate', (t) => {
    const b = BLOCKS[t]
    expect(() => b.schema.parse(b.defaults)).not.toThrow()
  })
  it.each(competitiveLayout(COMPETITIVE_DEFAULTS).map((e, i) => [i, e] as const))('layout entry %i validates', (_, e) => {
    const b = BLOCKS[e.type]
    expect(b, e.type).toBeDefined()
    expect(() => b.schema.parse({ ...b.defaults, ...e.props })).not.toThrow()
  })
})
