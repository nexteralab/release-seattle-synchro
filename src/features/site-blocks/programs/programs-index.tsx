import type { ReactNode } from 'react'
import type { z } from 'zod'
import { ProgramsIndexHero } from '#/features/programs/programs-index/components/ProgramsIndexHero'
import { SeasonalPrograms } from '#/features/programs/programs-index/components/SeasonalPrograms'
import { YearRoundProgramRow } from '#/features/programs/programs-index/components/YearRoundProgramRow'
import type { PROGRAMS_INDEX_BLOCKS } from '#/lib/page-blocks/programs/programs-index'

// TODO(integración): cambiar por BlockProps<T> de '#/lib/page-blocks' cuando estén en el registro.
type P<T extends keyof typeof PROGRAMS_INDEX_BLOCKS> = z.output<(typeof PROGRAMS_INDEX_BLOCKS)[T]['schema']>

// Los bloques de /programs pintan los mismos componentes de siempre.
export const PROGRAMS_INDEX_RENDER = {
  programsIndexHero: (p: P<'programsIndexHero'>) => <ProgramsIndexHero eyebrow={p.eyebrow} title={p.title} text={p.text} />,
  programsIndexYearRound: (p: P<'programsIndexYearRound'>) => (
    <YearRoundProgramRow
      eyebrow={p.eyebrow}
      title={p.title}
      description={p.description}
      image={p.image.src}
      imageAlt={p.image.alt}
      to={p.link.href}
      linkLabel={p.link.label}
      subPrograms={p.chips}
      imageRight={p.imageSide === 'right'}
      background={p.background}
    />
  ),
  programsIndexSeasonal: (p: P<'programsIndexSeasonal'>) => (
    <SeasonalPrograms
      eyebrow={p.eyebrow}
      title={p.title}
      intro={p.intro}
      programs={p.cards.map((c) => ({
        title: c.title,
        description: c.description,
        image: c.image.src,
        imageAlt: c.image.alt,
        to: c.link.href,
        linkLabel: c.link.label,
        badge: c.badge,
      }))}
    />
  ),
} satisfies Record<string, (p: never) => ReactNode>
