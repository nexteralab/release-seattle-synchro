import { describe, expect, it } from 'vitest'
import { COMMON_BLOCKS } from '../common'
import type { BlockDef } from '../define'
import { SHOWS_BLOCKS, showsLayout } from './shows'

// El diseño por defecto y los defaults de cada bloque tienen que validar (si no, guardar falla).
const BLOCKS: Record<string, BlockDef> = { ...COMMON_BLOCKS, ...SHOWS_BLOCKS }

describe('shows blocks', () => {
  it.each(Object.keys(SHOWS_BLOCKS))('defaults of %s validate', (t) => {
    const r = BLOCKS[t].schema.safeParse(BLOCKS[t].defaults)
    expect(r.success, JSON.stringify(!r.success && r.error.issues)).toBe(true)
  })
  it.each(showsLayout().map((b, i) => [i, b.type, b] as const))('layout entry %i (%s) validates', (_i, type, b) => {
    expect(BLOCKS[type], type).toBeDefined()
    const r = BLOCKS[type].schema.safeParse({ ...(BLOCKS[type].defaults as object), ...b.props })
    expect(r.success, JSON.stringify(!r.success && r.error.issues)).toBe(true)
  })
})
