import type { ReactNode } from 'react'
import { BeginnerDetails } from '#/features/programs/beginner/components/BeginnerDetails'
import { BeginnerHero } from '#/features/programs/beginner/components/BeginnerHero'
import { BeginnerIntermediate } from '#/features/programs/beginner/components/BeginnerIntermediate'
import { BeginnerOverview } from '#/features/programs/beginner/components/BeginnerOverview'
import type { BeginnerData } from '#/features/programs/beginner/types'
import type { BlockProps } from '#/lib/page-blocks'

// Los bloques de /programs/beginner pintan los mismos componentes de siempre.
export const BEGINNER_RENDER = {
  beginnerHero: (p: BlockProps<'beginnerHero'>) => <BeginnerHero hero={{ image: p.image.src }} alt={p.image.alt} />,
  beginnerOverview: (p: BlockProps<'beginnerOverview'>) => <BeginnerOverview overview={p} />,
  beginnerNovice: (p: BlockProps<'beginnerNovice'>) => (
    <BeginnerDetails data={{ novice: p.program, tryouts: p.tryouts, first_practice: p.first_practice, note: p.note } as BeginnerData} />
  ),
  beginnerTeam: (p: BlockProps<'beginnerTeam'>) => <BeginnerIntermediate program={p.program} />,
} satisfies Record<string, (p: never) => ReactNode>
