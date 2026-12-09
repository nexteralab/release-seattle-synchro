import { describe, expect, it } from 'vitest'
import { COMMON_BLOCKS } from './common'
import type { BlockDef } from './define'
import { KNOX_BOOSTER_BLOCKS, KNOX_BOOSTER_LAYOUTS } from './knoxing-booster'

// El diseño por defecto y los defaults de cada bloque tienen que validar (si no, guardar falla).
const BLOCKS: Record<string, BlockDef> = { ...COMMON_BLOCKS, ...KNOX_BOOSTER_BLOCKS }
const entries = Object.entries(KNOX_BOOSTER_LAYOUTS).flatMap(([path, l]) => l.map((b, i) => [path, i, b.type, b] as const))

describe('knoxing + booster blocks', () => {
  it.each(Object.keys(KNOX_BOOSTER_BLOCKS))('defaults of %s validate', (t) => {
    const r = BLOCKS[t].schema.safeParse(BLOCKS[t].defaults)
    expect(r.success, JSON.stringify(!r.success && r.error.issues)).toBe(true)
  })
  it.each(entries)('%s entry %i (%s) validates', (_p, _i, type, b) => {
    expect(BLOCKS[type], type).toBeDefined()
    const r = BLOCKS[type].schema.safeParse({ ...(BLOCKS[type].defaults as object), ...('props' in b ? b.props : {}) })
    expect(r.success, JSON.stringify(!r.success && r.error.issues)).toBe(true)
  })
})
