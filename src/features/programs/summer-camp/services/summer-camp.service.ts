import { getConfig } from '#/features/programs/config.service'
import type { SummerCampContent } from '../types'
import { SUMMER_CAMP_DEFAULTS } from '../defaults'

export { SUMMER_CAMP_DEFAULTS }

/** Rellena lo que falte: filas guardadas cuando solo existían details/sessions/precio. */
function withDefaults(stored: Partial<SummerCampContent> | undefined): SummerCampContent {
  if (!stored) return SUMMER_CAMP_DEFAULTS
  return {
    ...SUMMER_CAMP_DEFAULTS,
    ...stored,
    hero: { ...SUMMER_CAMP_DEFAULTS.hero, ...stored.hero },
    overview: { ...SUMMER_CAMP_DEFAULTS.overview, ...stored.overview },
    details: { ...SUMMER_CAMP_DEFAULTS.details, ...stored.details },
    dates: { ...SUMMER_CAMP_DEFAULTS.dates, ...stored.dates },
    requirements: { ...SUMMER_CAMP_DEFAULTS.requirements, ...stored.requirements },
    banner: { ...SUMMER_CAMP_DEFAULTS.banner, ...stored.banner },
  }
}

export async function getSummerCampContent(): Promise<SummerCampContent> {
  const stored = await getConfig<{ content?: Partial<SummerCampContent> }>('summer-camp')
  return withDefaults(stored?.content)
}
