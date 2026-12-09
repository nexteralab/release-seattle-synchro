import type { ReactNode } from 'react'
import type { z } from 'zod'
import { RecreationalClassLook } from '#/features/programs/recreational/components/RecreationalClassLook'
import { RecreationalComparisonTable } from '#/features/programs/recreational/components/RecreationalComparisonTable'
import { RecreationalFaq } from '#/features/programs/recreational/components/RecreationalFaq'
import { RecreationalGymnasticsFit } from '#/features/programs/recreational/components/RecreationalGymnasticsFit'
import { RecreationalHero } from '#/features/programs/recreational/components/RecreationalHero'
import { RecreationalOverview } from '#/features/programs/recreational/components/RecreationalOverview'
import { RecreationalSharksMermaids } from '#/features/programs/recreational/components/RecreationalSeaStar'
import { RecreationalSummerCampFit } from '#/features/programs/recreational/components/RecreationalSummerCampFit'
import { RecreationalWhoFor } from '#/features/programs/recreational/components/RecreationalWhoFor'
import { RECREATIONAL_BLOCKS } from '#/lib/page-blocks/programs/recreational'

// Props de cada bloque (equivale a BlockProps<T> una vez registrados en #/lib/page-blocks).
type P<K extends keyof typeof RECREATIONAL_BLOCKS> = z.output<(typeof RECREATIONAL_BLOCKS)[K]['schema']>

// Los bloques de /programs/recreational pintan los mismos componentes de siempre.
export const RECREATIONAL_RENDER = {
  recreationalHero: (p: P<'recreationalHero'>) => <RecreationalHero hero={{ image: p.image.src, alt: p.image.alt }} />,
  recreationalOverview: (p: P<'recreationalOverview'>) => (
    <RecreationalOverview overview={{ title: p.title, subtitle: p.subtitle, body: p.body }} ages="" badge={p.badge} />
  ),
  recreationalProgram: ({ register, labels, ...p }: P<'recreationalProgram'>) => (
    <RecreationalSharksMermaids program={{ ...p, register_label: register.label, register_url: register.href }} labels={labels} />
  ),
  recreationalClassLook: ({ image, ...section }: P<'recreationalClassLook'>) => <RecreationalClassLook section={section} image={image} />,
  recreationalWhoFor: (p: P<'recreationalWhoFor'>) => <RecreationalWhoFor section={p} />,
  recreationalGymnasticsFit: ({ image, ...section }: P<'recreationalGymnasticsFit'>) => (
    <RecreationalGymnasticsFit section={section} image={image} />
  ),
  recreationalComparison: (p: P<'recreationalComparison'>) => <RecreationalComparisonTable section={p} />,
  recreationalSummerCampFit: ({ image, cta, ...p }: P<'recreationalSummerCampFit'>) => (
    <RecreationalSummerCampFit section={{ ...p, ctaLabel: cta.label }} ctaHref={cta.href} image={image} />
  ),
  recreationalFaq: ({ blog, ...p }: P<'recreationalFaq'>) => (
    <RecreationalFaq section={{ ...p, blogLabel: blog.label }} blogHref={blog.href} />
  ),
} satisfies Record<string, (p: never) => ReactNode>
