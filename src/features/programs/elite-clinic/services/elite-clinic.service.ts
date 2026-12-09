import { getConfig } from '#/features/programs/config.service'
import type { EliteClinicData } from '../types'
import { ELITE_CLINIC_DEFAULTS } from '../defaults'

export { ELITE_CLINIC_DEFAULTS }

/** Rellena lo que falte: filas guardadas cuando parte del contenido era fijo. */
function withDefaults(stored: Partial<EliteClinicData> | undefined): EliteClinicData {
  if (!stored) return ELITE_CLINIC_DEFAULTS
  return {
    ...ELITE_CLINIC_DEFAULTS,
    ...stored,
    location: { ...ELITE_CLINIC_DEFAULTS.location, ...stored.location },
    manager: { ...ELITE_CLINIC_DEFAULTS.manager, ...stored.manager },
    pricing: { ...ELITE_CLINIC_DEFAULTS.pricing, ...stored.pricing },
  }
}

export async function getEliteClinicData(): Promise<EliteClinicData> {
  const stored = await getConfig<{ content?: Partial<EliteClinicData> }>('elite-clinic')
  return withDefaults(stored?.content)
}
