import type { ReactNode } from 'react'
import { SummerCampDates } from '#/features/programs/summer-camp/components/SummerCampDates'
import { SummerCampHero } from '#/features/programs/summer-camp/components/SummerCampHero'
import { SummerCampOverview } from '#/features/programs/summer-camp/components/SummerCampOverview'
import { SummerCampRequirements } from '#/features/programs/summer-camp/components/SummerCampRequirements'
import {
  CampCityAbout,
  CampCityFaq,
  CampCityHero,
  CampCityMap,
  CampCityPack,
  CampCityPricing,
  CampCityWhy,
} from '#/features/programs/summer-camp/locations/LocationCampPage'
import type { SummerCampBlockProps as P } from '#/lib/page-blocks/programs/summer-camp'

// Los bloques de /programs/summer-camp (y sus landings por ciudad) pintan los mismos componentes de siempre.
export const SUMMER_CAMP_RENDER = {
  summerCampHero: (p: P<'summerCampHero'>) => (
    <SummerCampHero
      hero={{ badge: p.badge, kicker: p.kicker, title: p.title, subtitle: p.subtitle, ctaLabel: p.cta.label, ctaUrl: p.cta.href, image: p.image.src }}
      alt={p.image.alt}
    />
  ),
  summerCampOverview: (p: P<'summerCampOverview'>) => {
    const d = p.details
    return (
      <SummerCampOverview
        overview={{ heading: p.heading, body: p.body, detailsHeading: p.detailsHeading }}
        details={{ ages: d.ages, skill_level: d.skill_level, schedule: d.schedule }}
        sessions={p.sessions}
        labels={{ ages: d.agesLabel, skill: d.skillLabel, schedule: d.scheduleLabel, locations: d.locationsLabel, datesPrefix: d.datesPrefix }}
      />
    )
  },
  summerCampDates: (p: P<'summerCampDates'>) => (
    <SummerCampDates
      dates={{ kicker: p.kicker, heading: p.heading, registerLabel: p.registerLabel, investmentLabel: p.investmentLabel }}
      sessions={p.sessions}
      schedule={p.schedule}
      pricePerWeek={p.price_per_week}
      sessionLabel={p.sessionLabel}
    />
  ),
  summerCampRequirements: (p: P<'summerCampRequirements'>) => <SummerCampRequirements requirements={p} />,
  campCityHero: (p: P<'campCityHero'>) => <CampCityHero p={p} />,
  campCityWhy: (p: P<'campCityWhy'>) => <CampCityWhy p={p} />,
  campCityAbout: (p: P<'campCityAbout'>) => <CampCityAbout p={p} />,
  campCityPack: (p: P<'campCityPack'>) => <CampCityPack p={p} />,
  campCityPricing: (p: P<'campCityPricing'>) => <CampCityPricing p={p} />,
  campCityMap: (p: P<'campCityMap'>) => <CampCityMap p={p} />,
  campCityFaq: (p: P<'campCityFaq'>) => <CampCityFaq p={p} />,
} satisfies Record<string, (p: never) => ReactNode>
