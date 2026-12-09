import { describe, expect, it } from 'vitest'
import { videoEmbed } from '#/features/site-blocks/rich'
import { BLOCK_TYPES, BUILDER_PAGES, blockWithDefaults, defaultBlocks, pageBlocksInput } from './index'

// Si un default no valida, guardar la página falla: el servidor usa estos mismos esquemas.
describe('page blocks', () => {
  it.each(BLOCK_TYPES)('defaults of %s validate', (t) => {
    const r = pageBlocksInput.safeParse({ blocks: [blockWithDefaults(t)] })
    expect(r.success, JSON.stringify(!r.success && r.error.issues)).toBe(true)
  })
  it.each(BUILDER_PAGES)('default layout of %s validates', (path) => {
    const r = pageBlocksInput.safeParse({ blocks: defaultBlocks(path) })
    expect(r.success, JSON.stringify(!r.success && r.error.issues)).toBe(true)
  })
  it('recognizes YouTube and Vimeo links', () => {
    expect(videoEmbed('https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=1')).toBe('https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ')
    expect(videoEmbed('https://youtu.be/dQw4w9WgXcQ')).toBe('https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ')
    expect(videoEmbed('https://vimeo.com/123456')).toBe('https://player.vimeo.com/video/123456')
    expect(videoEmbed('https://example.com')).toBeNull()
  })
})
