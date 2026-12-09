import { createServerFn } from '@tanstack/react-start'
import { eq, like } from 'drizzle-orm'
import { db } from '#/db'
import { config } from '#/db/schema'
import { authed } from '#/lib/auth-guard'
import { hasSeo, pageSeoInput, type PageSeo } from '#/lib/page-seo'

// config['seo:<ruta>'] = PageSeo. Sin fila = SEO_SEED (lo que tenía la ruta).
const PREFIX = 'seo:'

/** Todo el SEO guardado ({ ruta: PageSeo }). Lo carga /_public una vez para todas las páginas. */
const listFn = createServerFn({ method: 'GET' }).handler(async () => {
  const rows = await db.select({ key: config.key, value: config.value }).from(config).where(like(config.key, `${PREFIX}%`)).all()
  return Object.fromEntries(rows.map((r) => [r.key.slice(PREFIX.length), r.value as PageSeo])) as Record<string, PageSeo>
})

const saveFn = createServerFn({ method: 'POST' })
  .middleware([authed])
  .inputValidator((input: { path: string; seo: unknown | null }) => {
    if (!hasSeo(input.path)) throw new Error('Unknown page')
    if (input.seo === null) return { path: input.path, seo: null }
    const r = pageSeoInput.safeParse(input.seo)
    if (!r.success) throw new Error(r.error.issues[0]?.message ?? 'Invalid SEO')
    return { path: input.path, seo: r.data }
  })
  .handler(async ({ data, context }) => {
    const key = PREFIX + data.path
    // null = volver al SEO original de la página.
    if (!data.seo) return void (await db.delete(config).where(eq(config.key, key)))
    // noindex es técnico: solo los admin lo cambian (como el schema del blog).
    const prev = (await db.select({ value: config.value }).from(config).where(eq(config.key, key)).get())?.value as PageSeo | undefined
    const value = { ...data.seo, noindex: context.user.role === 'admin' ? !!data.seo.noindex : !!prev?.noindex }
    await db.insert(config).values({ key, value }).onConflictDoUpdate({ target: config.key, set: { value, updated_at: new Date().toISOString() } })
  })

export const getSavedSeo = () => listFn()
export const savePageSeo = (path: string, seo: PageSeo | null) => saveFn({ data: { path, seo } })
