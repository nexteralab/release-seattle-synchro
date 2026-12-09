import { createServerFn } from '@tanstack/react-start'
import { eq, like } from 'drizzle-orm'
import { db } from '#/db'
import { config } from '#/db/schema'
import { authed } from '#/lib/auth-guard'
import { isBuilderPage, pageBlocksInput, type PageBlock } from '#/lib/page-blocks'

// Secciones editadas de cada página: config['page:<path>'] = { blocks }. Sin fila = diseño original.
const keyOf = (path: string) => `page:${path}`

const getFn = createServerFn({ method: 'GET' })
  .inputValidator((path: string) => path)
  .handler(async ({ data }) => {
    const row = await db.select({ value: config.value }).from(config).where(eq(config.key, keyOf(data))).get()
    return ((row?.value as { blocks?: PageBlock[] } | undefined)?.blocks ?? null) as PageBlock[] | null
  })

/** Páginas con secciones guardadas y cuándo se editaron (lista del admin). */
const listFn = createServerFn({ method: 'GET' })
  .middleware([authed])
  .handler(async () => {
    const rows = await db.select({ key: config.key, updated_at: config.updated_at }).from(config).where(like(config.key, 'page:%')).all()
    return Object.fromEntries(rows.map((r) => [r.key.slice('page:'.length), r.updated_at]))
  })

const saveFn = createServerFn({ method: 'POST' })
  .middleware([authed])
  .inputValidator((input: { path: string; blocks: unknown }) => {
    if (!isBuilderPage(input.path)) throw new Error('This page has no sections editor')
    // El servidor valida con los mismos esquemas que dibujan el formulario.
    const r = pageBlocksInput.safeParse({ blocks: input.blocks })
    if (!r.success) throw new Error(r.error.issues[0]?.message ?? 'Invalid sections')
    return { path: input.path, blocks: r.data.blocks }
  })
  .handler(async ({ data }) => {
    const value = { blocks: data.blocks }
    await db
      .insert(config)
      .values({ key: keyOf(data.path), value })
      .onConflictDoUpdate({ target: config.key, set: { value, updated_at: new Date().toISOString() } })
    return data.blocks as PageBlock[]
  })

/** null = la página nunca se editó (se muestra el diseño). */
export const getPageBlocks = (path: string) => getFn({ data: path })
export const listEditedPages = () => listFn()
export const savePageBlocks = (path: string, blocks: PageBlock[]) => saveFn({ data: { path, blocks } })
