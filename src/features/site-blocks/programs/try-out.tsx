import type { ReactNode } from 'react'
import { TryOutAlternatives } from '#/features/programs/try-out/components/TryOutAlternatives'
import { TryOutFaq } from '#/features/programs/try-out/components/TryOutFaq'
import { TryOutGear } from '#/features/programs/try-out/components/TryOutGear'
import { TryOutHero } from '#/features/programs/try-out/components/TryOutHero'
import { TryOutRequirements } from '#/features/programs/try-out/components/TryOutRequirements'
import type { TryOutBlockProps } from '#/lib/page-blocks/programs/try-out'

// Los bloques de /programs/try-out pintan los mismos componentes de siempre.
export const TRY_OUT_RENDER = {
  tryOutHero: (p: TryOutBlockProps<'tryOutHero'>) => <TryOutHero p={p} />,
  tryOutRequirements: (p: TryOutBlockProps<'tryOutRequirements'>) => <TryOutRequirements p={p} />,
  tryOutGear: (p: TryOutBlockProps<'tryOutGear'>) => <TryOutGear p={p} />,
  tryOutAlternatives: (p: TryOutBlockProps<'tryOutAlternatives'>) => <TryOutAlternatives p={p} />,
  tryOutFaq: (p: TryOutBlockProps<'tryOutFaq'>) => <TryOutFaq p={p} />,
} satisfies Record<string, (p: never) => ReactNode>
