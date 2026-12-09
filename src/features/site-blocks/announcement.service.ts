import { createServerFn } from '@tanstack/react-start'
import { eq } from 'drizzle-orm'
import { db } from '#/db'
import { config } from '#/db/schema'
import { authed } from '#/lib/auth-guard'
import { ANNOUNCEMENT_DEFAULTS, announcementSchema, type SavedAnnouncement } from '#/lib/announcement'

const KEY = 'announcement'

const read = async () =>
  ({ ...ANNOUNCEMENT_DEFAULTS, ...((await db.select({ value: config.value }).from(config).where(eq(config.key, KEY)).get())?.value as Partial<SavedAnnouncement> | undefined) })

/** Público: el aviso tal como se muestra (lo carga /_public una vez). */
const getFn = createServerFn({ method: 'GET' }).handler(read)

const saveFn = createServerFn({ method: 'POST' })
  .middleware([authed])
  .inputValidator((input: { announcement: unknown; showAgain: boolean }) => {
    const r = announcementSchema.safeParse(input.announcement)
    if (!r.success) throw new Error(r.error.issues[0]?.message ?? 'Invalid pop-up')
    return { announcement: r.data, showAgain: !!input.showAgain }
  })
  .handler(async ({ data }) => {
    const prev = await read()
    // "Show again to everyone": nueva versión = nueva clave de "ya lo cerré" en el navegador.
    const value: SavedAnnouncement = { ...data.announcement, version: prev.version + (data.showAgain ? 1 : 0) }
    await db.insert(config).values({ key: KEY, value }).onConflictDoUpdate({ target: config.key, set: { value, updated_at: new Date().toISOString() } })
    return value
  })

export const getAnnouncement = () => getFn()
export const saveAnnouncement = (announcement: unknown, showAgain: boolean) => saveFn({ data: { announcement, showAgain } })
