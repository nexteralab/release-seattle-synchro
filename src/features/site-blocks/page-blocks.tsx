import { Fragment, type ReactNode } from 'react'
import type { BlockProps, BlockType, PageBlock } from '#/lib/page-blocks'
import { CardGrid, Checklist, CtaBannerBlock, Faq, Gallery, LogoGrid, ReviewsBlock, StatsBand, Steps, Testimonial, TextBlock, TextImage, Video } from './common'
import { CoachesSection, HomeHero, LatestNews, LatestPosts } from './home'
import { BEGINNER_RENDER } from './programs/beginner'
import { RECREATIONAL_RENDER } from './programs/recreational'
import { PROGRAMS_INDEX_RENDER } from './programs/programs-index'
import { PRIVATE_LESSONS_RENDER } from './programs/private-lessons'
import { SHOWS_RENDER } from './programs/shows'
import { SUMMER_CAMP_RENDER } from './programs/summer-camp'
import { COMPETITIVE_RENDER } from './programs/competitive'
import { ELITE_CLINIC_RENDER } from './programs/elite-clinic'
import { COMPARE_RENDER, FREE_TRY_RENDER } from './programs/free-try'
import { TRY_OUT_RENDER } from './programs/try-out'
import { TEAM_RENDER } from './team'
import { HALL_OF_FAME_RENDER } from './hall-of-fame'
import { ATHLETES_RENDER } from './athletes'
import { KNOX_BOOSTER_RENDER } from './knoxing-booster'

const RENDER: { [T in BlockType]: (p: BlockProps<T>) => ReactNode } = {
  textImage: (p) => <TextImage p={p} />,
  cardGrid: (p) => <CardGrid p={p} />,
  ctaBanner: (p) => <CtaBannerBlock p={p} />,
  textBlock: (p) => <TextBlock p={p} />,
  checklist: (p) => <Checklist p={p} />,
  steps: (p) => <Steps p={p} />,
  statsBand: (p) => <StatsBand p={p} />,
  faq: (p) => <Faq p={p} />,
  gallery: (p) => <Gallery p={p} />,
  video: (p) => <Video p={p} />,
  testimonial: (p) => <Testimonial p={p} />,
  reviews: (p) => <ReviewsBlock p={p} />,
  logoGrid: (p) => <LogoGrid p={p} />,
  homeHero: (p) => <HomeHero p={p} />,
  latestNews: (p) => <LatestNews p={p} />,
  latestPosts: (p) => <LatestPosts p={p} />,
  coachesSpotlight: (p) => <CoachesSection p={p} />,
  ...BEGINNER_RENDER,
  ...RECREATIONAL_RENDER,
  ...PROGRAMS_INDEX_RENDER,
  ...PRIVATE_LESSONS_RENDER,
  ...SHOWS_RENDER,
  ...SUMMER_CAMP_RENDER,
  ...COMPETITIVE_RENDER,
  ...ELITE_CLINIC_RENDER,
  ...COMPARE_RENDER,
  ...FREE_TRY_RENDER,
  ...TRY_OUT_RENDER,
  ...TEAM_RENDER,
  ...HALL_OF_FAME_RENDER,
  ...ATHLETES_RENDER,
  ...KNOX_BOOSTER_RENDER,
}

/** Las secciones de una página del constructor, en orden (las ocultas no se pintan). */
export function PageBlocks({ blocks }: { blocks: PageBlock[] }) {
  return blocks
    .filter((b) => !b.hidden)
    .map((b) => (
      // data-block: el editor hace scroll en la vista previa hasta la sección que se está editando.
      <Fragment key={b.id}>
        <div data-block={b.id} className="scroll-mt-24" />
        {(RENDER[b.type] as (p: unknown) => ReactNode)(b.props)}
      </Fragment>
    ))
}
