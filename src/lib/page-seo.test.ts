import { describe, expect, it } from 'vitest'
import { SEO_SEED, pageSeoInput, withSeo } from './page-seo'

const head = {
  meta: [
    { title: 'Old' },
    { name: 'description', content: 'old d' },
    { name: 'robots', content: 'index, follow' },
    { property: 'og:title', content: 'Old' },
    { property: 'og:image', content: 'https://seattlesynchro.com/images/a.png' },
    { name: 'keywords', content: 'k' },
  ],
  links: [{ rel: 'canonical', href: 'x' }],
}
const m = (savedSeo: object) => ({ context: { savedSeo } })

describe('withSeo', () => {
  it('sin SEO guardado deja el head igual', () => {
    expect(withSeo(m({}), '/', head)).toBe(head)
  })
  it('aplica título, descripción, imagen y noindex', () => {
    const out = withSeo(m({ '/': { title: 'New', description: 'new d', image: '/images/b.png', noindex: true } }), '/', head)
    const get = (k: string) => out.meta.find((x) => ('name' in x ? x.name : 'property' in x ? x.property : '') === k)
    expect(out.meta[0]).toEqual({ title: 'New' })
    expect(get('description')?.content).toBe('new d')
    expect(get('og:title')?.content).toBe('New')
    expect(get('og:image')?.content).toBe('https://seattlesynchro.com/images/b.png')
    expect(get('twitter:image')?.content).toBe('https://seattlesynchro.com/images/b.png') // agregado
    expect(get('robots')?.content).toBe('noindex, nofollow')
    expect(get('keywords')?.content).toBe('k')
    expect(out.links).toBe(head.links)
  })
  it('imagen vacía conserva la de la ruta', () => {
    const out = withSeo(m({ '/': { title: 'T', description: 'D', image: '' } }), '/', head)
    expect(out.meta.find((x) => 'property' in x && x.property === 'og:image')?.content).toBe('https://seattlesynchro.com/images/a.png')
  })
})

describe('SEO_SEED', () => {
  it('cada página (incluidas las 6 ciudades) tiene un seed válido', () => {
    expect(Object.keys(SEO_SEED).filter((p) => p.startsWith('/programs/summer-camp/'))).toHaveLength(6)
    for (const [p, s] of Object.entries(SEO_SEED)) expect(pageSeoInput.safeParse(s).success, p).toBe(true)
  })
})
