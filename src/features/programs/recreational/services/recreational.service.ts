import { getConfig } from '#/features/programs/config.service'
import type { RecreationalData, RecreationalProgram } from '../types'
import { RECREATIONAL_DEFAULTS } from '../defaults'

export { RECREATIONAL_DEFAULTS }

/** Lo que puede haber guardado: el shape nuevo (`content`) o el viejo (`sub_programs`). */
interface Stored {
  content?: Partial<RecreationalData>
  sub_programs?: (Partial<RecreationalProgram> & { id?: string })[]
}

/** Rellena lo que falte sección por sección y migra al vuelo el shape viejo. */
function withDefaults(stored: Stored | null): RecreationalData {
  const c = stored?.content ?? {}
  const d = RECREATIONAL_DEFAULTS
  const { id: _id, ...legacy } = stored?.sub_programs?.find(p => p.id === 'sharks-mermaids') ?? {}
  return {
    hero: { ...d.hero, ...c.hero },
    overview: { ...d.overview, ...c.overview },
    program: { ...d.program, ...legacy, ...c.program },
    classLook: { ...d.classLook, ...c.classLook },
    whoFor: { ...d.whoFor, ...c.whoFor },
    gymnasticsFit: { ...d.gymnasticsFit, ...c.gymnasticsFit },
    comparison: { ...d.comparison, ...c.comparison },
    summerCampFit: { ...d.summerCampFit, ...c.summerCampFit },
    faq: { ...d.faq, ...c.faq },
    banner: { ...d.banner, ...c.banner },
  }
}

export async function getRecreationalData(): Promise<RecreationalData> {
  return withDefaults(await getConfig<Stored>('recreational'))
}
