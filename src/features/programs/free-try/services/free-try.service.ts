import { getConfig } from '#/features/programs/config.service'
import type { FreeTryData } from '../types'

import { FREE_TRY_DEFAULTS } from '../defaults'

export { FREE_TRY_DEFAULTS }

/** Rellena lo que falte: filas guardadas antes de que existieran hero y banner. */
function withDefaults(stored: Partial<FreeTryData> | undefined): FreeTryData {
  if (!stored) return FREE_TRY_DEFAULTS
  return {
    ...FREE_TRY_DEFAULTS,
    ...stored,
    location: { ...FREE_TRY_DEFAULTS.location, ...stored.location },
    hero: { ...FREE_TRY_DEFAULTS.hero, ...stored.hero },
    safety: { ...FREE_TRY_DEFAULTS.safety, ...stored.safety },
    // Una lista vacía es una decisión legítima del editor; solo se cae al
    // default cuando la clave no existe todavía.
    faq: stored.faq ?? FREE_TRY_DEFAULTS.faq,
    banner: { ...FREE_TRY_DEFAULTS.banner, ...stored.banner },
  }
}

export async function getFreeTryData(): Promise<FreeTryData> {
  const stored = await getConfig<{ content?: Partial<FreeTryData> }>('free-try')
  return withDefaults(stored?.content)
}
