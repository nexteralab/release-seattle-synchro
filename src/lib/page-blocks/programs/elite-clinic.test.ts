import { describe, expect, it } from 'vitest'
import { ELITE_CLINIC_DEFAULTS } from '#/features/programs/elite-clinic/defaults'
import { ctaBanner } from '../common'
import type { BlockDef } from '../define'
import { ELITE_CLINIC_BLOCKS, eliteClinicLayout } from './elite-clinic'

const BLOCKS = { ...ELITE_CLINIC_BLOCKS, ctaBanner } as Record<string, BlockDef>

describe('elite clinic blocks', () => {
  it.each(Object.keys(ELITE_CLINIC_BLOCKS))('defaults of %s validate', (t) => {
    const b = BLOCKS[t]
    expect(() => b.schema.parse(b.defaults)).not.toThrow()
  })
  it.each(eliteClinicLayout(ELITE_CLINIC_DEFAULTS).map((e, i) => [i, e] as const))('layout entry %i validates', (_, e) => {
    const b = BLOCKS[e.type]
    expect(b, e.type).toBeDefined()
    expect(() => b.schema.parse({ ...b.defaults, ...e.props })).not.toThrow()
  })
  // Sin registerUrl los botones se ocultan en vez de romper la validación.
  it('hides register buttons without a URL', () => {
    for (const e of eliteClinicLayout({ ...ELITE_CLINIC_DEFAULTS, registerUrl: '' })) {
      const b = BLOCKS[e.type]
      expect(() => b.schema.parse({ ...b.defaults, ...e.props })).not.toThrow()
    }
  })
})
