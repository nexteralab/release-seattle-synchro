import type { ReactNode } from 'react'
import { ProgramCompare } from '#/components/ProgramCompare'
import { FreeTryFaq } from '#/features/programs/free-try/components/FreeTryFaq'
import { FreeTryHero } from '#/features/programs/free-try/components/FreeTryHero'
import { FreeTryOverview } from '#/features/programs/free-try/components/FreeTryOverview'
import { FreeTryRequirements } from '#/features/programs/free-try/components/FreeTryRequirements'
import { FreeTrySafety } from '#/features/programs/free-try/components/FreeTrySafety'
import type { ProgramCompareProps } from '#/lib/page-blocks/programs/compare'
import type { FreeTryBlockProps } from '#/lib/page-blocks/programs/free-try'

// Comparativa Free Try / Try Out (la usan las dos páginas).
export const COMPARE_RENDER = {
  programCompare: (p: ProgramCompareProps) => <ProgramCompare p={p} />,
} satisfies Record<string, (p: never) => ReactNode>

// Los bloques de /programs/free-try pintan los mismos componentes de siempre.
export const FREE_TRY_RENDER = {
  freeTryHero: (p: FreeTryBlockProps<'freeTryHero'>) => <FreeTryHero p={p} />,
  freeTryOverview: (p: FreeTryBlockProps<'freeTryOverview'>) => <FreeTryOverview p={p} />,
  freeTrySafety: (p: FreeTryBlockProps<'freeTrySafety'>) => <FreeTrySafety p={p} />,
  freeTryRequirements: (p: FreeTryBlockProps<'freeTryRequirements'>) => <FreeTryRequirements p={p} />,
  freeTryFaq: (p: FreeTryBlockProps<'freeTryFaq'>) => <FreeTryFaq p={p} />,
} satisfies Record<string, (p: never) => ReactNode>
