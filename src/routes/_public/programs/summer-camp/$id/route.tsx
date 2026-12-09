import { createFileRoute, notFound } from '@tanstack/react-router'
import { getLocation } from '#/features/programs/summer-camp'
import { PageBlocks } from '#/features/site-blocks/page-blocks'
import { loadPageBlocks } from '#/features/site-blocks/designs'
import { usePageDraft } from '#/features/site-blocks/preview'
import type { BuilderPath } from '#/lib/page-blocks'
import { faqJsonLd } from '#/lib/seo'
import { SEO_SEED, withSeo } from '#/lib/page-seo'

const SITE_URL = 'https://seattlesynchro.com'

// ponytail: piscinas fijas (mismas para todas las ciudades); coords reales para
// las señales locales de "near me" en el JSON-LD.
const POOLS = [
  { name: 'Newport Swim & Tennis Club', street: '5464 119th Ave SE', lat: 47.5532877, lng: -122.1778828 },
  { name: 'Somerset Recreation Club', street: '4445 Somerset Blvd SE', lat: 47.5658127, lng: -122.1592734 },
]

export const Route = createFileRoute('/_public/programs/summer-camp/$id')({
  // Cada ciudad es su propia página en Admin › Pages (sin editar = los datos de locations/data.ts).
  loader: ({ params }) => {
    const location = getLocation(params.id)
    if (!location) throw notFound()
    return loadPageBlocks(`/programs/summer-camp/${location.slug}` as BuilderPath)
  },
  head: ({ loaderData, params, match }) => {
    const loc = getLocation(params.id)
    if (!loc || !loaderData) return {}
    // FAQ del JSON-LD = las preguntas visibles (bloques campCityFaq no ocultos).
    const faqs = loaderData.flatMap((b) =>
      (b.type as string) === 'campCityFaq' && !b.hidden ? (b.props.items as { q: string; a: string }[]) : [],
    )
    const url = `${SITE_URL}/programs/summer-camp/${loc.slug}`
    const path = `/programs/summer-camp/${loc.slug}`
    const { title, description } = SEO_SEED[path]
    // Datos estructurados: le dicen a Google qué es, dónde queda y sus coordenadas
    // (señal local para búsquedas "near me").
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: loc.metaTitle,
      description,
      url,
      provider: { '@type': 'Organization', name: 'Seattle Synchro', url: SITE_URL },
      location: POOLS.map((p) => ({
        '@type': 'Place',
        name: p.name,
        address: {
          '@type': 'PostalAddress',
          streetAddress: p.street,
          addressLocality: 'Bellevue',
          addressRegion: 'WA',
          postalCode: '98006',
          addressCountry: 'US',
        },
        geo: { '@type': 'GeoCoordinates', latitude: p.lat, longitude: p.lng },
      })),
    }
    return withSeo(match, path, {
      meta: [
        { title },
        { name: 'description', content: description },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: url },
        { property: 'og:site_name', content: 'Seattle Synchro' },
      ],
      links: [{ rel: 'canonical', href: url }],
      scripts: [
        { type: 'application/ld+json', children: JSON.stringify(jsonLd) },
        ...(faqs.length ? [faqJsonLd(faqs.map((f) => ({ question: f.q, answer: f.a })))] : []),
      ],
    })
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { id } = Route.useParams()
  const path = `/programs/summer-camp/${getLocation(id)?.slug ?? id}`
  return <PageBlocks blocks={usePageDraft(path, Route.useLoaderData())} />
}
