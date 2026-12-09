import { z } from 'zod'
import { COMMON_BLOCKS } from './common'
import type { BlockDef } from './define'
import { HOME_BLOCKS, homeLayout } from './home'
import { BEGINNER_BLOCKS, beginnerLayout } from './programs/beginner'
import { BEGINNER_DEFAULTS } from '#/features/programs/beginner/defaults'
import { RECREATIONAL_BLOCKS, recreationalLayout } from './programs/recreational'
import { RECREATIONAL_DEFAULTS } from '#/features/programs/recreational/defaults'
import { PROGRAMS_INDEX_BLOCKS, programsIndexLayout } from './programs/programs-index'
import { PRIVATE_LESSONS_BLOCKS, privateLessonsLayout } from './programs/private-lessons'
import { SHOWS_BLOCKS, showsLayout } from './programs/shows'
import { SUMMER_CAMP_BLOCKS, summerCampLayout, campCityLayout, CAMP_CITY_SLUGS } from './programs/summer-camp'
import { SUMMER_CAMP_DEFAULTS } from '#/features/programs/summer-camp/defaults'
import { COMPETITIVE_BLOCKS, competitiveLayout } from './programs/competitive'
import { ELITE_CLINIC_BLOCKS, eliteClinicLayout } from './programs/elite-clinic'
import { COMPETITIVE_DEFAULTS } from '#/features/programs/competitive/defaults'
import { ELITE_CLINIC_DEFAULTS } from '#/features/programs/elite-clinic/defaults'
import { COMPARE_BLOCKS } from './programs/compare'
import { FREE_TRY_BLOCKS, freeTryLayout } from './programs/free-try'
import { TRY_OUT_BLOCKS, tryOutLayout } from './programs/try-out'
import { FREE_TRY_DEFAULTS } from '#/features/programs/free-try/defaults'
import { TRY_OUT_DEFAULTS } from '#/features/programs/try-out/defaults'
import { TEAM_BLOCKS, TEAM_LAYOUTS } from './team'
import { HALL_OF_FAME_BLOCKS, HALL_OF_FAME_LAYOUTS } from './hall-of-fame'
import { ATHLETES_BLOCKS, ATHLETES_LAYOUTS } from './athletes'
import { KNOX_BOOSTER_BLOCKS, KNOX_BOOSTER_LAYOUTS } from './knoxing-booster'

// Constructor de páginas (Admin › Pages › Edit page): una página = bloques en orden
// { id, type, hidden, props }, guardados en config['page:<path>']. Sin fila = la composición
// del diseño (DEFAULT_LAYOUTS). Cualquier bloque se puede agregar a cualquier página del
// constructor. Patrón de bison / Cleaning Paradise.

/** Secciones de las páginas de programas (para agrupar el catálogo de "Add section"). */
export const PROGRAM_BLOCKS = { ...BEGINNER_BLOCKS, ...RECREATIONAL_BLOCKS, ...PROGRAMS_INDEX_BLOCKS, ...PRIVATE_LESSONS_BLOCKS, ...SHOWS_BLOCKS, ...SUMMER_CAMP_BLOCKS,
  ...COMPETITIVE_BLOCKS, ...ELITE_CLINIC_BLOCKS, ...COMPARE_BLOCKS, ...FREE_TRY_BLOCKS, ...TRY_OUT_BLOCKS }

/** Secciones de Athletes y Boosters. */
export const ATHLETES_BOOSTER_BLOCKS = { ...HALL_OF_FAME_BLOCKS, ...ATHLETES_BLOCKS, ...KNOX_BOOSTER_BLOCKS }

export const BLOCKS = { ...COMMON_BLOCKS, ...HOME_BLOCKS, ...PROGRAM_BLOCKS, ...TEAM_BLOCKS, ...ATHLETES_BOOSTER_BLOCKS } satisfies Record<string, BlockDef>
export type BlockType = keyof typeof BLOCKS
export const BLOCK_TYPES = Object.keys(BLOCKS) as [BlockType, ...BlockType[]]
export type BlockProps<T extends BlockType> = z.output<(typeof BLOCKS)[T]['schema']>
export { COMMON_BLOCKS, HOME_BLOCKS, TEAM_BLOCKS }

export type Json = string | number | boolean | null | Json[] | { [k: string]: Json }
export interface PageBlock {
  id: string
  type: BlockType
  hidden: boolean
  props: { [k: string]: Json }
}

export const newBlockId = () => `b-${Math.random().toString(36).slice(2, 10)}`

/** Un bloque: props validadas con el esquema de su tipo (los paths de error empiezan en el bloque). */
export const pageBlock = z
  .object({ id: z.string().regex(/^[a-z0-9-]{1,40}$/), type: z.enum(BLOCK_TYPES), hidden: z.boolean().default(false), props: z.record(z.string(), z.unknown()) })
  .transform((b, ctx) => {
    const r = BLOCKS[b.type].schema.safeParse(b.props)
    if (!r.success) {
      for (const i of r.error.issues) ctx.addIssue({ code: 'custom', message: i.message, path: ['props', ...i.path] })
      return z.NEVER
    }
    return { ...b, props: r.data as PageBlock['props'] } satisfies PageBlock
  })
export const pageBlocksInput = z.object({ blocks: z.array(pageBlock).min(1, 'Add at least one section').max(40, 'Up to 40 sections per page') })

type LayoutEntry = { type: BlockType; props?: Record<string, unknown> }
export type { LayoutDraft } from './define'

/** Composición del diseño de cada página del constructor (lo que se ve hasta que alguien la edita, y "Reset to design"). */
export const DEFAULT_LAYOUTS = {
  '/': homeLayout as readonly LayoutEntry[],
  '/programs': programsIndexLayout() as LayoutEntry[],
  '/programs/private-lessons': privateLessonsLayout() as LayoutEntry[],
  '/programs/shows': showsLayout() as LayoutEntry[],
  '/programs/summer-camp': summerCampLayout(SUMMER_CAMP_DEFAULTS) as LayoutEntry[],
  // Una página por ciudad del Summer Camp.
  ...(Object.fromEntries(CAMP_CITY_SLUGS.map((s) => [`/programs/summer-camp/${s}`, campCityLayout(s) as LayoutEntry[]])) as Record<
    `/programs/summer-camp/${(typeof CAMP_CITY_SLUGS)[number]}`, LayoutEntry[]>),
  '/programs/competitive': competitiveLayout(COMPETITIVE_DEFAULTS) as LayoutEntry[],
  '/programs/elite-clinic': eliteClinicLayout(ELITE_CLINIC_DEFAULTS) as LayoutEntry[],
  '/programs/free-try': freeTryLayout(FREE_TRY_DEFAULTS) as LayoutEntry[],
  '/programs/try-out': tryOutLayout(TRY_OUT_DEFAULTS) as LayoutEntry[],
  '/programs/beginner': beginnerLayout(BEGINNER_DEFAULTS) as LayoutEntry[],
  '/programs/recreational': recreationalLayout(RECREATIONAL_DEFAULTS) as LayoutEntry[],
  ...(TEAM_LAYOUTS as Record<keyof typeof TEAM_LAYOUTS, LayoutEntry[]>),
  ...(HALL_OF_FAME_LAYOUTS as Record<keyof typeof HALL_OF_FAME_LAYOUTS, LayoutEntry[]>),
  ...(ATHLETES_LAYOUTS as Record<keyof typeof ATHLETES_LAYOUTS, LayoutEntry[]>),
  ...(KNOX_BOOSTER_LAYOUTS as Record<keyof typeof KNOX_BOOSTER_LAYOUTS, LayoutEntry[]>),
} satisfies Record<string, readonly LayoutEntry[]>

export type BuilderPath = keyof typeof DEFAULT_LAYOUTS
export const BUILDER_PAGES = Object.keys(DEFAULT_LAYOUTS) as BuilderPath[]
export const isBuilderPage = (path: string): path is BuilderPath => path in DEFAULT_LAYOUTS

export const blockWithDefaults = (type: BlockType, props?: object, id = newBlockId()): PageBlock => ({
  id,
  type,
  hidden: false,
  props: structuredClone({ ...BLOCKS[type].defaults, ...props }) as PageBlock['props'],
})
const slugOf = (path: string) => (path === '/' ? 'home' : path.replace(/^\//, '').replace(/[^a-z0-9]+/g, '-')).slice(0, 30)
/** Bloques de una composición (ids estables por posición: la vista previa los usa para hacer scroll). */
export const layoutBlocks = (path: string, layout: readonly { type: string; props?: object }[]): PageBlock[] =>
  layout.map((e, i) => blockWithDefaults(e.type as BlockType, e.props, `${slugOf(path)}-${i + 1}`))
export const defaultBlocks = (path: BuilderPath): PageBlock[] => layoutBlocks(path, DEFAULT_LAYOUTS[path])
