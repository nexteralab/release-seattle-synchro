import type { ReactNode } from 'react'
import type { z } from 'zod'
import { PrivateLessonsBenefits } from '#/features/programs/private-lessons/components/PrivateLessonsBenefits'
import { PrivateLessonsHero } from '#/features/programs/private-lessons/components/PrivateLessonsHero'
import { PrivateLessonsHowItWorks } from '#/features/programs/private-lessons/components/PrivateLessonsHowItWorks'
import { PrivateLessonsOverview } from '#/features/programs/private-lessons/components/PrivateLessonsOverview'
import type { PRIVATE_LESSONS_BLOCKS } from '#/lib/page-blocks/programs/private-lessons'

// TODO(integración): cambiar por BlockProps<T> de '#/lib/page-blocks' cuando estén en el registro.
type P<T extends keyof typeof PRIVATE_LESSONS_BLOCKS> = z.output<(typeof PRIVATE_LESSONS_BLOCKS)[T]['schema']>

// Los bloques de /programs/private-lessons pintan los mismos componentes de siempre.
export const PRIVATE_LESSONS_RENDER = {
  privateLessonsHero: (p: P<'privateLessonsHero'>) => <PrivateLessonsHero image={p.image.src} alt={p.image.alt} />,
  privateLessonsOverview: (p: P<'privateLessonsOverview'>) => <PrivateLessonsOverview title={p.title} button={p.button} text={p.text} />,
  privateLessonsSteps: (p: P<'privateLessonsSteps'>) => <PrivateLessonsHowItWorks steps={p.steps} />,
  privateLessonsBenefits: (p: P<'privateLessonsBenefits'>) => (
    <PrivateLessonsBenefits title={p.title} benefits={p.items} image={p.image.src} imageAlt={p.image.alt} />
  ),
} satisfies Record<string, (p: never) => ReactNode>
