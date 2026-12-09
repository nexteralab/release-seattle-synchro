import { describe, expect, it } from 'vitest'
import { COMMON_BLOCKS } from '../common'
import type { BlockDef } from '../define'
import { PROGRAMS_INDEX_BLOCKS, programsIndexLayout } from './programs-index'

// El diseño por defecto y los defaults de cada bloque tienen que validar (si no, guardar falla).
const BLOCKS: Record<string, BlockDef> = { ...COMMON_BLOCKS, ...PROGRAMS_INDEX_BLOCKS }

describe('programs-index blocks', () => {
  it.each(Object.keys(PROGRAMS_INDEX_BLOCKS))('defaults of %s validate', (t) => {
    const r = BLOCKS[t].schema.safeParse(BLOCKS[t].defaults)
    expect(r.success, JSON.stringify(!r.success && r.error.issues)).toBe(true)
  })
  it.each(programsIndexLayout().map((b, i) => [i, b.type, b] as const))('layout entry %i (%s) validates', (_i, type, b) => {
    expect(BLOCKS[type], type).toBeDefined()
    const r = BLOCKS[type].schema.safeParse({ ...(BLOCKS[type].defaults as object), ...b.props })
    expect(r.success, JSON.stringify(!r.success && r.error.issues)).toBe(true)
  })
})
