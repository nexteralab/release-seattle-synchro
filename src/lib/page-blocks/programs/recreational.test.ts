import { describe, expect, it } from 'vitest'
import { RECREATIONAL_DEFAULTS } from '#/features/programs/recreational/defaults'
import { COMMON_BLOCKS } from '../common'
import type { BlockDef } from '../define'
import { RECREATIONAL_BLOCKS, recreationalLayout } from './recreational'

const BLOCKS: Record<string, BlockDef> = { ...COMMON_BLOCKS, ...RECREATIONAL_BLOCKS }

describe('/programs/recreational blocks', () => {
  it.each(Object.entries(RECREATIONAL_BLOCKS))('%s defaults satisfy the schema', (_, b) => {
    expect(() => b.schema.parse(b.defaults)).not.toThrow()
  })

  it('the layout from the defaults validates, block by block', () => {
    for (const e of recreationalLayout(RECREATIONAL_DEFAULTS)) {
      const b = BLOCKS[e.type]
      expect(b, e.type).toBeDefined()
      expect(() => b.schema.parse({ ...b.defaults, ...e.props }), e.type).not.toThrow()
    }
  })

  it('the layout from the defaults equals each block default (page looks the same out of the box)', () => {
    for (const e of recreationalLayout(RECREATIONAL_DEFAULTS)) {
      const b = RECREATIONAL_BLOCKS[e.type as keyof typeof RECREATIONAL_BLOCKS]
      if (b) expect({ ...b.defaults, ...e.props }, e.type).toEqual(b.defaults)
    }
  })

  it('empty optional buttons in stored data still validate', () => {
    const d = structuredClone(RECREATIONAL_DEFAULTS)
    d.program.register_label = ''
    d.summerCampFit.ctaLabel = ''
    d.faq.blogLabel = ''
    d.banner.contactLabel = ''
    d.hero.image = ''
    for (const e of recreationalLayout(d)) {
      const b = BLOCKS[e.type]
      expect(() => b.schema.parse({ ...b.defaults, ...e.props }), e.type).not.toThrow()
    }
  })
})
