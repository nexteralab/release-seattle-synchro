import type { ReactNode } from 'react'
import type { z } from 'zod'
import { ShowHero } from '#/features/programs/shows/components/ShowHero'
import { ShowOffer } from '#/features/programs/shows/components/ShowOffer.'
import { ShowOverview } from '#/features/programs/shows/components/ShowOverview'
import type { SHOWS_BLOCKS } from '#/lib/page-blocks/programs/shows'

// TODO(integración): cambiar por BlockProps<T> de '#/lib/page-blocks' cuando estén en el registro.
type P<T extends keyof typeof SHOWS_BLOCKS> = z.output<(typeof SHOWS_BLOCKS)[T]['schema']>

// Los bloques de /programs/shows pintan los mismos componentes de siempre.
export const SHOWS_RENDER = {
  showsHero: (p: P<'showsHero'>) => <ShowHero image={p.image.src} alt={p.image.alt} />,
  showsOverview: (p: P<'showsOverview'>) => <ShowOverview title={p.title} button={p.button} text={p.text} />,
  showsOffer: (p: P<'showsOffer'>) => <ShowOffer title={p.title} items={p.items} image={p.image.src} imageAlt={p.image.alt} />,
} satisfies Record<string, (p: never) => ReactNode>
