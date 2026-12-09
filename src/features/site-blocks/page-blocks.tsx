import { Fragment, type ReactNode } from 'react'
import type { BlockProps, BlockType, PageBlock } from '#/lib/page-blocks'
import { CardGrid, Checklist, CtaBannerBlock, Faq, Gallery, LogoGrid, ReviewsBlock, StatsBand, Steps, Testimonial, TextBlock, TextImage, Video } from './common'
import { CoachesSection, HomeHero, LatestNews, LatestPosts } from './home'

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
