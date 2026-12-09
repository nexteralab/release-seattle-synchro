import { createFileRoute } from '@tanstack/react-router'
import { PageBlocks } from '#/features/site-blocks/page-blocks'
import { loadPageBlocks } from '#/features/site-blocks/designs'
import { usePageDraft } from '#/features/site-blocks/preview'
import { SEO_SEED, withSeo } from '#/lib/page-seo'

const SITE_URL = 'https://seattlesynchro.com'
const PAGE_URL = `${SITE_URL}/programs/summer-camp`
const OG_IMAGE = `${SITE_URL}${SEO_SEED['/programs/summer-camp'].image}`
const TITLE = SEO_SEED['/programs/summer-camp'].title
const DESCRIPTION = SEO_SEED['/programs/summer-camp'].description
const KEYWORDS =
  'summer camp, artistic swimming camp, kids summer camp 2026, Bellevue WA camp, synchronized swimming camp, ages 6-11, Seattle summer activities'

const CAMP_JSONLD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'SportsEvent',
  name: 'Seattle Synchro Summer Camp 2026',
  description: DESCRIPTION,
  url: PAGE_URL,
  image: OG_IMAGE,
  sport: 'Artistic Swimming',
  startDate: '2026-07-27T09:00:00-07:00',
  endDate: '2026-08-07T11:00:00-07:00',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: {
    '@type': 'Place',
    name: 'Bellevue, WA',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bellevue',
      addressRegion: 'WA',
      addressCountry: 'US',
    },
  },
  organizer: {
    '@type': 'SportsOrganization',
    name: 'Seattle Synchro',
    url: SITE_URL,
  },
  audience: {
    '@type': 'PeopleAudience',
    suggestedMinAge: 6,
    suggestedMaxAge: 11,
  },
  subEvent: [
    {
      '@type': 'SportsEvent',
      name: 'July in Bellevue (Newport Hills)',
      startDate: '2026-07-27T09:00:00-07:00',
      endDate: '2026-07-31T11:00:00-07:00',
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: {
        '@type': 'Place',
        name: 'Newport Swim and Tennis Club',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '5464 119th Ave SE',
          addressLocality: 'Bellevue',
          addressRegion: 'WA',
          postalCode: '98006',
          addressCountry: 'US',
        },
      },
    },
    {
      '@type': 'SportsEvent',
      name: 'August in Somerset',
      startDate: '2026-08-03T09:00:00-07:00',
      endDate: '2026-08-07T11:00:00-07:00',
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: {
        '@type': 'Place',
        name: 'Somerset',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '4445 Somerset Blvd SE',
          addressLocality: 'Bellevue',
          addressRegion: 'WA',
          postalCode: '98006',
          addressCountry: 'US',
        },
      },
    },
  ],
})

export const Route = createFileRoute('/_public/programs/summer-camp/')({
  // Secciones de Admin › Pages (sin editar = lo publicado en config['summer-camp']).
  loader: () => loadPageBlocks('/programs/summer-camp'),
  head: ({ match }) => withSeo(match, '/programs/summer-camp', {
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
    scripts: [{ type: 'application/ld+json', children: CAMP_JSONLD }],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  return <PageBlocks blocks={usePageDraft('/programs/summer-camp', Route.useLoaderData())} />
}
