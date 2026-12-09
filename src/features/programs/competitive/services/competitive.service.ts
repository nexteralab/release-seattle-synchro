import { getConfig } from '#/features/programs/config.service'
import type { CompetitiveData } from '../types'
import { COMPETITIVE_DEFAULTS } from '../defaults'

export { COMPETITIVE_DEFAULTS }

/** Forma vieja: solo coaches y días por grupo, en la raíz de la fila. */
interface LegacyConfig {
  age_groups?: { id: '12u' | '13-15' | 'junior'; coaches: string; workout_days: string }[]
}

interface Stored extends LegacyConfig {
  content?: Partial<CompetitiveData>
}

/** Rellena lo que falte y migra coaches/días guardados con la forma vieja. */
function withDefaults(stored: Stored | null): CompetitiveData {
  const d = COMPETITIVE_DEFAULTS
  const c = stored?.content ?? {}
  const legacy = new Map((stored?.age_groups ?? []).map(g => [g.id, g]))
  const fromLegacy = (id: '12u' | '13-15' | 'junior') => {
    const g = legacy.get(id)
    return g ? { coaches: g.coaches, workoutDays: g.workout_days } : {}
  }
  return {
    hero: { ...d.hero, ...c.hero },
    overview: { ...d.overview, ...c.overview },
    under12: { ...d.under12, ...fromLegacy('12u'), ...c.under12 },
    teen: { ...d.teen, ...fromLegacy('13-15'), ...c.teen },
    junior: { ...d.junior, ...fromLegacy('junior'), ...c.junior },
    senior: { ...d.senior, ...c.senior },
    banner: { ...d.banner, ...c.banner },
  }
}

export async function getCompetitiveData(): Promise<CompetitiveData> {
  return withDefaults(await getConfig<Stored>('competitive'))
}
