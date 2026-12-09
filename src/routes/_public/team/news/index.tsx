import { createFileRoute } from '@tanstack/react-router'
import { PageBlocks } from '#/features/site-blocks/page-blocks'
import { loadPageBlocks } from '#/features/site-blocks/designs'
import { usePageDraft } from '#/features/site-blocks/preview'
import { publishedNewsQueryOptions } from '#/features/team/news/hooks/use-news-posts'
import { SEO_SEED, withSeo } from '#/lib/page-seo'

const PATH = '/team/news'
const SITE_URL = 'https://seattlesynchro.com'
const PAGE_URL = `${SITE_URL}/team/news`
const OG_IMAGE = `${SITE_URL}${SEO_SEED['/team/news'].image}`
const TITLE = SEO_SEED['/team/news'].title
const DESCRIPTION = SEO_SEED['/team/news'].description
const KEYWORDS =
  'Seattle Synchro news, swim team announcements, competition recaps, artistic swimming results, synchronized swimming news, swim updates, Pacific Northwest swimming'

const SCHEMA_JSONLD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: TITLE,
  description: DESCRIPTION,
  url: PAGE_URL,
  image: OG_IMAGE,
  inLanguage: 'en-US',
  about: { '@type': 'Thing', name: 'Seattle Synchro News and Announcements' },
  publisher: {
    '@type': 'SportsOrganization',
    name: 'Seattle Synchro',
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` },
  },
})

export const Route = createFileRoute('/_public/team/news/')({
  // Secciones de Admin › Pages; las noticias se precargan para el bloque de la lista.
  loader: async ({ context: { queryClient } }) => {
    await queryClient.ensureQueryData(publishedNewsQueryOptions)
    return loadPageBlocks(PATH)
  },
  head: ({ match }) => withSeo(match, '/team/news', {
    meta: [
      { title: TITLE },
      { name: 'description', content: DESCRIPTION },
      { name: 'robots', content: 'index, follow' },
      { name: 'keywords', content: KEYWORDS },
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
    scripts: [{ type: 'application/ld+json', children: SCHEMA_JSONLD }],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  return <PageBlocks blocks={usePageDraft(PATH, Route.useLoaderData())} />
}
