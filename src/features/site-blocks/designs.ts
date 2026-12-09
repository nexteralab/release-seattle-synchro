import { getBeginnerData } from '#/features/programs/beginner/services/beginner.service'
import { beginnerLayout } from '#/lib/page-blocks/programs/beginner'
import { getRecreationalData } from '#/features/programs/recreational/services/recreational.service'
import { recreationalLayout } from '#/lib/page-blocks/programs/recreational'
import { getSummerCampContent } from '#/features/programs/summer-camp/services/summer-camp.service'
import { summerCampLayout } from '#/lib/page-blocks/programs/summer-camp'
import { getCompetitiveData } from '#/features/programs/competitive/services/competitive.service'
import { getEliteClinicData } from '#/features/programs/elite-clinic/services/elite-clinic.service'
import { getFreeTryData } from '#/features/programs/free-try/services/free-try.service'
import { getTryOutData } from '#/features/programs/try-out/services/try-out.service'
import { competitiveLayout } from '#/lib/page-blocks/programs/competitive'
import { eliteClinicLayout } from '#/lib/page-blocks/programs/elite-clinic'
import { freeTryLayout } from '#/lib/page-blocks/programs/free-try'
import { tryOutLayout } from '#/lib/page-blocks/programs/try-out'
import { defaultBlocks, layoutBlocks, type BuilderPath, type PageBlock } from '#/lib/page-blocks'
import { getPageBlocks } from './page-blocks.service'

/**
 * "El diseño" de cada página = lo que se publicaba antes del constructor. Las páginas que
 * ya tenían su editor (config['beginner'], …) arrancan con esos datos, no con el texto de ejemplo.
 */
const LEGACY: Partial<Record<BuilderPath, () => Promise<readonly { type: string; props?: object }[]>>> = {
  '/programs/beginner': async () => beginnerLayout(await getBeginnerData()),
  '/programs/summer-camp': async () => summerCampLayout(await getSummerCampContent()),
  '/programs/competitive': async () => competitiveLayout(await getCompetitiveData()),
  '/programs/elite-clinic': async () => eliteClinicLayout(await getEliteClinicData()),
  '/programs/free-try': async () => freeTryLayout(await getFreeTryData()),
  '/programs/try-out': async () => tryOutLayout(await getTryOutData()),
  '/programs/recreational': async () => recreationalLayout(await getRecreationalData()),
}

export async function loadDesign(path: BuilderPath): Promise<PageBlock[]> {
  const legacy = LEGACY[path]
  return legacy ? layoutBlocks(path, await legacy()) : defaultBlocks(path)
}

/** Para el loader de una página pública: lo guardado en el constructor, o su diseño. */
export async function loadPageBlocks(path: BuilderPath): Promise<PageBlock[]> {
  return (await getPageBlocks(path)) ?? loadDesign(path)
}
