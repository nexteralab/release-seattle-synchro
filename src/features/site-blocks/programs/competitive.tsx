import type { ReactNode } from 'react'
import type { z } from 'zod'
import { Competitive12Under } from '#/features/programs/competitive/components/Competitive12Under'
import { Competitive1315 } from '#/features/programs/competitive/components/Competitive1315'
import { CompetitiveHero } from '#/features/programs/competitive/components/CompetitiveHero'
import { CompetitiveJunior } from '#/features/programs/competitive/components/CompetitiveJunior'
import { CompetitiveOverview } from '#/features/programs/competitive/components/CompetitiveOverview'
import { CompetitiveSenior } from '#/features/programs/competitive/components/CompetitiveSenior'
import type { COMPETITIVE_BLOCKS } from '#/lib/page-blocks/programs/competitive'

// TODO al integrar: cambiar por BlockProps<T> de '#/lib/page-blocks'.
type P<T extends keyof typeof COMPETITIVE_BLOCKS> = z.output<(typeof COMPETITIVE_BLOCKS)[T]['schema']>

// Los bloques de /programs/competitive pintan los mismos componentes de siempre.
export const COMPETITIVE_RENDER = {
  competitiveHero: (p: P<'competitiveHero'>) => <CompetitiveHero hero={{ image: p.image.src, alt: p.image.alt }} />,
  competitiveOverview: (p: P<'competitiveOverview'>) => <CompetitiveOverview overview={p} />,
  competitiveUnder12: ({ labels, ...g }: P<'competitiveUnder12'>) => <Competitive12Under group={g} labels={labels} />,
  competitiveTeen: ({ labels, ...g }: P<'competitiveTeen'>) => <Competitive1315 group={g} labels={labels} />,
  competitiveJunior: ({ labels, image, ...g }: P<'competitiveJunior'>) => <CompetitiveJunior group={g} labels={labels} image={image} />,
  competitiveSenior: (p: P<'competitiveSenior'>) => <CompetitiveSenior senior={p} />,
} satisfies Record<string, (p: never) => ReactNode>
