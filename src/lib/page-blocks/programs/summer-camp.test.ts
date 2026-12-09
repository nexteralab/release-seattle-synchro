import { describe, expect, it } from 'vitest'
import { SUMMER_CAMP_DEFAULTS } from '#/features/programs/summer-camp/defaults'
import { LOCATIONS } from '#/features/programs/summer-camp/locations/data'
import { COMMON_BLOCKS } from '../common'
import { CAMP_CITY_SLUGS, SUMMER_CAMP_BLOCKS, campCityLayout, summerCampLayout } from './summer-camp'

// Si un default no valida, guardar la página falla: el servidor usa estos mismos esquemas.
const BLOCKS = { ...COMMON_BLOCKS, ...SUMMER_CAMP_BLOCKS } as Record<string, { schema: { parse: (v: unknown) => unknown }; defaults: object }>

describe('summer camp blocks', () => {
  it.each(Object.keys(SUMMER_CAMP_BLOCKS))('defaults of %s validate', (t) => {
    expect(() => BLOCKS[t].schema.parse(BLOCKS[t].defaults)).not.toThrow()
  })
  it('main page layout validates', () => {
    for (const e of summerCampLayout(SUMMER_CAMP_DEFAULTS)) BLOCKS[e.type].schema.parse({ ...BLOCKS[e.type].defaults, ...e.props })
  })
  it('stored reviews map to the reviews block', () => {
    const layout = summerCampLayout({ ...SUMMER_CAMP_DEFAULTS, reviews: [{ name: 'Mom', paras: ['A', 'B'], photos: [{ src: '/x.webp', alt: 'x' }] }] })
    const r = layout.find((e) => e.type === 'reviews')!
    expect(BLOCKS.reviews.schema.parse({ ...BLOCKS.reviews.defaults, ...r.props })).toMatchObject({ items: [{ name: 'Mom', text: 'A\n\nB' }] })
  })
  it.each(CAMP_CITY_SLUGS)('city layout of %s validates', (slug) => {
    const layout = campCityLayout(slug)
    for (const e of layout) BLOCKS[e.type].schema.parse({ ...BLOCKS[e.type].defaults, ...e.props })
    expect(layout.find((e) => e.type === 'campCityPricing')?.props?.title).toContain(' in ')
  })
  it('has the 6 city pages', () => {
    expect(CAMP_CITY_SLUGS).toEqual(['bellevue', 'redmond', 'kirkland', 'newcastle', 'mercer-island', 'seattle'])
  })
})

it('las ciudades del constructor son las de LOCATIONS', () => {
  expect([...CAMP_CITY_SLUGS].sort()).toEqual(Object.keys(LOCATIONS).sort())
})
