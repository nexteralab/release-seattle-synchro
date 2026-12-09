import { createFileRoute } from '@tanstack/react-router'
import { loadPageBlocks } from '#/features/site-blocks/designs'
import { PageBlocks } from '#/features/site-blocks/page-blocks'
import { usePageDraft } from '#/features/site-blocks/preview'
import type { PageBlock } from '#/lib/page-blocks'
import type { TryOutBlockProps } from '#/lib/page-blocks/programs/try-out'
import { faqJsonLd } from '#/lib/seo'

const SITE_URL = 'https://seattlesynchro.com'
const PAGE_URL = `${SITE_URL}/programs/try-out`
const OG_IMAGE = `${SITE_URL}/images/programs/try-out/hero.webp`
const TITLE = 'Try Out for Synchronized Swimming | Seattle Synchro'
const DESCRIPTION =
  "Try out for Seattle Synchro's Novice Team at Triangle Pool in Bellevue, WA. Free to attend, ages 6–11. Register in advance — results the same day."

/** Preguntas del bloque FAQ visible (para el JSON-LD de Google). */
function faqOf(blocks: PageBlock[] | undefined) {
  const b = blocks?.find((x) => x.type === 'tryOutFaq' && !x.hidden)
  return b ? (b.props as unknown as TryOutBlockProps<'tryOutFaq'>).faq : []
}

export const Route = createFileRoute('/_public/programs/try-out')({
  // Secciones de Admin › Pages (sin editar = lo guardado en config['try-out'] + el diseño).
  loader: () => loadPageBlocks('/programs/try-out'),
  head: ({ loaderData }) => ({
    meta: [
      { title: TITLE },
      { name: 'description', content: DESCRIPTION },
      { name: 'robots', content: 'index, follow' },
      {
        name: 'keywords',
        content:
          'artistic swimming tryout, synchronized swimming tryout, Seattle, Bellevue, Triangle Pool, Novice team, kids swimming, ages 6-11',
      },
      { property: 'og:title', content: TITLE },
      { property: 'og:description', content: DESCRIPTION },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: PAGE_URL },
      { property: 'og:image', content: OG_IMAGE },
      { property: 'og:site_name', content: 'Seattle Synchro' },
      { property: 'og:locale', content: 'en_US' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: TITLE },
      { name: 'twitter:description', content: DESCRIPTION },
      { name: 'twitter:image', content: OG_IMAGE },
    ],
    links: [{ rel: 'canonical', href: PAGE_URL }],
    scripts: faqOf(loaderData).length ? [faqJsonLd(faqOf(loaderData))] : [],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  return <PageBlocks blocks={usePageDraft('/programs/try-out', Route.useLoaderData())} />
}
