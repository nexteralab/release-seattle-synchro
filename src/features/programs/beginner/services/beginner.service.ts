import { getConfig } from '#/features/programs/config.service'
import type { BeginnerData, BeginnerSubProgram } from '../types'

import { BEGINNER_DEFAULTS } from '../defaults'

export { BEGINNER_DEFAULTS }

/** Forma vieja (antes de `content`): solo los datos de cada equipo en la raíz. */
interface LegacyBeginnerConfig {
  sub_programs?: Partial<BeginnerSubProgram>[]
}

type Stored = { content?: Partial<BeginnerData> } & LegacyBeginnerConfig

/** Rellena lo que falte y migra la forma vieja `{ sub_programs }` sin perder datos. */
function withDefaults(stored: Stored | null): BeginnerData {
  const legacy = (id: BeginnerSubProgram['id']) => stored?.sub_programs?.find(p => p.id === id)
  const c = stored?.content ?? {}
  const D = BEGINNER_DEFAULTS
  return {
    ...D,
    ...c,
    hero: { ...D.hero, ...c.hero },
    overview: { ...D.overview, ...c.overview },
    novice: { ...D.novice, ...legacy('novice'), ...c.novice },
    intermediate: { ...D.intermediate, ...legacy('intermediate'), ...c.intermediate },
    tryouts: { ...D.tryouts, ...c.tryouts },
    first_practice: { ...D.first_practice, ...c.first_practice },
    banner: { ...D.banner, ...c.banner },
  }
}

export async function getBeginnerData(): Promise<BeginnerData> {
  return withDefaults(await getConfig<Stored>('beginner'))
}
