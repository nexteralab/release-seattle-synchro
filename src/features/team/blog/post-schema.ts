// JSON-LD de un artículo (blog o news): lo usan las páginas públicas y el resumen del editor.
const SITE_URL = 'https://seattlesynchro.com'
const FALLBACK_IMAGE = `${SITE_URL}/images/header.png`

export interface PostSchemaInput {
  slug: string
  title: string
  description: string
  cover_url: string | null
  og_image?: string
  author: string
  tags: string[]
  published_at: string | null
  updated_at?: string | null
  /** JSON-LD extra del CMS (texto crudo); inválido = se ignora. */
  json_ld?: string
  /** Blog (BlogPosting) o News (NewsArticle). Por defecto blog. */
  kind?: 'blog' | 'news'
  category?: string | null
}

/** JSON-LD extra escrito a mano: objeto o array de objetos, cada uno con "@type". */
export function parseJsonLd(text: string): { ok: true; value: object[] } | { ok: false; error: string } {
  if (!text.trim()) return { ok: true, value: [] }
  try {
    const v = JSON.parse(text)
    const list = Array.isArray(v) ? v : [v]
    if (!list.every((o) => o && typeof o === 'object' && !Array.isArray(o) && '@type' in o)) {
      return { ok: false, error: 'Each item needs an "@type".' }
    }
    return { ok: true, value: list }
  } catch (e) {
    return { ok: false, error: `Invalid JSON: ${(e as Error).message}` }
  }
}

/** "Seattle Synchro Team" y similares son el club, no una persona. */
export const authorIsClub = (author: string) => !author.trim() || /seattle synchro/i.test(author)

export function postJsonLd(p: PostSchemaInput) {
  const kind = p.kind ?? 'blog'
  const section = kind === 'news' ? { name: 'News', path: '/team/news' } : { name: 'Blog', path: '/team/blog' }
  const url = `${SITE_URL}${section.path}/${p.slug}`
  const extra = parseJsonLd(p.json_ld ?? '')
  const article = {
    '@type': kind === 'news' ? 'NewsArticle' : 'BlogPosting',
    articleSection: p.category || undefined,
    headline: p.title,
    description: p.description,
    url,
    image: p.og_image || p.cover_url || FALLBACK_IMAGE,
    inLanguage: 'en-US',
    datePublished: p.published_at ?? undefined,
    dateModified: p.updated_at ?? p.published_at ?? undefined,
    author: !authorIsClub(p.author)
      ? { '@type': 'Person', name: p.author, worksFor: { '@type': 'SportsOrganization', name: 'Seattle Synchro' } }
      : { '@type': 'SportsOrganization', name: 'Seattle Synchro' },
    publisher: {
      '@type': 'SportsOrganization',
      name: 'Seattle Synchro',
      url: SITE_URL,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    keywords: p.tags.length ? p.tags.join(', ') : undefined,
  }
  const breadcrumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: section.name, item: `${SITE_URL}${section.path}` },
      { '@type': 'ListItem', position: 3, name: p.title, item: url },
    ],
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [article, breadcrumbs, ...(extra.ok ? extra.value : [])],
  }
}
