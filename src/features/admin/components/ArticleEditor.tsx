import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useForm, useFormContext, useWatch, type Control } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { ImageIcon, Trash2, Upload, X } from 'lucide-react'
import { useBlocker } from '@tanstack/react-router'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { useConfirm } from '#/components/confirm-dialog'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#/components/ui/card'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '#/components/ui/form'
import { Input } from '#/components/ui/input'
import { Switch } from '#/components/ui/switch'
import { Textarea } from '#/components/ui/textarea'
import { Editor, type ImagePickerResult } from '#/components/ui/editor'
import { cn } from '#/lib/utils'
import { authorIsClub, parseJsonLd, postJsonLd } from '#/features/team/blog/post-schema'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '#/components/ui/select'
import type { MediaFolder } from '#/lib/media'
import { useAdminAuth } from '#/features/admin/auth/use-admin-auth'
import { ImagePickerDialog } from './ImagePickerDialog'
import { PublishCard, type PublishAction } from './PublishCard'

/** Campos comunes de posts y news. */
export interface ArticleRow {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  cover_url: string | null
  cover_alt: string
  author: string
  user_id: string | null
  tags: string[]
  meta_title: string | null
  meta_description: string | null
  og_image: string
  noindex: boolean
  json_ld: string
  published: boolean
  published_at: string | null
  updated_at: string
  category?: string | null
}

export type ArticlePayload = Omit<ArticleRow, 'id' | 'updated_at' | 'category'> & { read_time_minutes: number; category?: string | null }

const calcReadTime = (html: string) =>
  Math.max(1, Math.round(html.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length / 200))

const slugify = (title: string) =>
  title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-').replace(/-+/g, '-')

const KIND = {
  blog: { noun: 'post', section: 'Post', publicBase: '/team/blog', bucket: 'blog', titlePlaceholder: 'How to prepare for your first synchro meet' },
  news: { noun: 'news', section: 'News', publicBase: '/team/news', bucket: 'news', titlePlaceholder: 'Seattle Synchro wins gold at the regional championship' },
} as const

const TITLE_MAX = 70
const DESCRIPTION_MAX = 170

const schema = z.object({
  title: z.string().trim().min(1, 'Required'),
  slug: z.string().trim().min(1, 'Required').regex(/^[a-z0-9-]+$/, 'Only lowercase letters, numbers and dashes'),
  excerpt: z.string(),
  content: z.string(),
  cover_url: z.string(),
  cover_alt: z.string(),
  author: z.string(),
  tags: z.array(z.string()),
  meta_title: z.string(),
  meta_description: z.string(),
  og_image: z.string(),
  noindex: z.boolean(),
  category: z.string(),
  json_ld: z.string().superRefine((v, ctx) => {
    const r = parseJsonLd(v)
    if (!r.ok) ctx.addIssue({ code: 'custom', message: r.error })
  }),
})

type FormValues = z.infer<typeof schema>

const EMPTY: FormValues = {
  title: '', slug: '', excerpt: '', content: '', cover_url: '', cover_alt: '',
  author: '', tags: [], meta_title: '', meta_description: '', og_image: '', noindex: false, json_ld: '', category: '',
}

const toForm = (p: ArticleRow): FormValues => ({
  title: p.title,
  slug: p.slug,
  excerpt: p.excerpt ?? '',
  content: p.content ?? '',
  cover_url: p.cover_url ?? '',
  cover_alt: p.cover_alt ?? '',
  author: p.author ?? '',
  tags: p.tags ?? [],
  meta_title: p.meta_title ?? '',
  meta_description: p.meta_description ?? '',
  og_image: p.og_image ?? '',
  noindex: p.noindex ?? false,
  json_ld: p.json_ld ?? '',
  category: p.category ?? '',
})

interface Props<T extends ArticleRow> {
  kind: keyof typeof KIND
  /** Guardado (null = nuevo). */
  item: T | null
  pending: boolean
  /** Crea o actualiza según `item`; devuelve la fila guardada. */
  save: (payload: ArticlePayload) => Promise<T>
  /** Tras crear: normalmente navegar a la ruta de edición. */
  onCreated: (row: T) => void
  upload: (file: File) => Promise<string>
  /** Sin categorías = el campo no aparece ni se envía. */
  categories?: readonly { value: string; label: string }[]
  backLink: ReactNode
  preview?: ReactNode
  /** Diálogo de borrado; `onDeleted` deja salir sin el aviso de cambios sin guardar. */
  deleteDialog: (p: { open: boolean; onClose: () => void; onDeleted: () => void }) => ReactNode
  onDeleted: () => void
}

/** Editor de blog y news (mismo layout que bison / Cleaning Paradise): todo el contenido a la izquierda, publicar + detalles fijos a la derecha. */
export function ArticleEditor<T extends ArticleRow>({ kind, item, pending, save, onCreated, upload, categories, backLink, preview, deleteDialog, onDeleted }: Props<T>) {
  const k = KIND[kind]
  // Schema, imagen para redes y noindex solo los ve el admin; sus valores se conservan al guardar.
  const isAdmin = useAdminAuth().user?.role === 'admin'
  const saved = item
  const [slugTouched, setSlugTouched] = useState(!!saved)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [inlinePickerOpen, setInlinePickerOpen] = useState(false)
  const inlineResolver = useRef<((r: ImagePickerResult | null) => void) | null>(null)
  const leaving = useRef(false)

  const form = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: saved ? toForm(saved) : EMPTY, mode: 'onTouched' })
  const dirty = form.formState.isDirty

  // Datos frescos del servidor (tras guardar) reemplazan el form si no hay cambios sin guardar.
  useEffect(() => {
    if (saved && !form.formState.isDirty) form.reset(toForm(saved))
  }, [saved]) // eslint-disable-line react-hooks/exhaustive-deps

  // El slug sigue al título hasta que alguien lo edita a mano.
  const [title, content, coverUrl] = useWatch({ control: form.control, name: ['title', 'content', 'cover_url'] })
  useEffect(() => {
    if (!slugTouched) form.setValue('slug', slugify(title ?? ''), { shouldDirty: true })
  }, [title, slugTouched]) // eslint-disable-line react-hooks/exhaustive-deps

  // Avisar antes de salir con cambios sin guardar.
  const [confirmDialog, confirm] = useConfirm()
  useBlocker({
    shouldBlockFn: async () => form.formState.isDirty && !leaving.current && !(await confirm({ title: 'Leave without saving?', description: 'You have unsaved changes. They will be lost.', confirmLabel: 'Leave', cancelLabel: 'Stay', destructive: true })),
    enableBeforeUnload: () => dirty && !leaving.current,
  })

  const onSave = (action: PublishAction, message: string) =>
    form.handleSubmit(
      async (values) => {
        const publish = action === 'keep'
          ? { published: saved?.published ?? false, published_at: saved?.published_at ?? null }
          : action
        const { category, ...rest } = values
        const payload: ArticlePayload = {
          ...rest,
          ...(categories ? { category: category || null } : {}),
          cover_url: values.cover_url || null,
          meta_title: values.meta_title || null,
          meta_description: values.meta_description || null,
          read_time_minutes: calcReadTime(values.content),
          user_id: saved?.user_id ?? null,
          ...publish,
        }
        try {
          const row = await save(payload)
          form.reset(toForm(row))
          toast.success(message)
          if (!saved) {
            leaving.current = true
            onCreated(row)
          }
        } catch (e) {
          const msg = e instanceof Error ? e.message : ''
          toast.error(/UNIQUE.*slug/i.test(msg) ? `Another ${k.noun} already uses this URL.` : `Could not save the ${k.noun}`)
        }
      },
      () => toast.error('Some fields need attention (marked in red).'),
    )()

  // Imágenes dentro del artículo: el editor pide una y espera la respuesta del picker.
  function requestInlineImage(): Promise<ImagePickerResult | null> {
    return new Promise((resolve) => {
      inlineResolver.current = resolve
      setInlinePickerOpen(true)
    })
  }
  function closeInlinePicker(result: ImagePickerResult | null) {
    inlineResolver.current?.(result)
    inlineResolver.current = null
    setInlinePickerOpen(false)
  }

  return (
    <Form {...form}>
      {confirmDialog}
      <div className="peer-[.header-fixed]/header:mt-16 flex flex-col">
        {/* Header pegado bajo la barra del admin; el scroll es el de la página (uno solo) */}
        <div className="sticky top-16 z-20 flex items-center gap-3 px-6 py-3 border-b border-border bg-background">
          {backLink}
          <h2 className="truncate text-lg font-semibold">{saved ? saved.title || `Edit ${k.noun}` : `New ${k.noun}`}</h2>
        </div>

        <div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="grid items-start gap-8 px-6 py-6 pb-16 lg:grid-cols-[minmax(0,1fr)_340px]"
          >
            {/* Contenido estilo documento: portada, título, resumen y artículo */}
            <div className="min-w-0">
              <FormField
                control={form.control}
                name="cover_url"
                render={({ field }) => (
                  <CoverInput value={field.value} onChange={field.onChange} disabled={pending} upload={upload} bucket={k.bucket} />
                )}
              />
              {coverUrl && (
                <FormField
                  control={form.control}
                  name="cover_alt"
                  render={({ field }) => (
                    <FormItem className="-mt-5 mb-8">
                      <FormControl>
                        <Input placeholder="Image description (alt) — empty = the title" disabled={pending} {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
              )}

              {/* ponytail: field-sizing-content hace crecer el textarea solo; en Firefox queda en una línea con scroll */}
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem className="mb-3">
                    <FormControl>
                      <textarea
                        rows={1}
                        placeholder="Post title..."
                        disabled={pending}
                        {...field}
                        className="w-full resize-none field-sizing-content bg-transparent text-foreground text-4xl md:text-5xl font-bold tracking-tight leading-tight placeholder:text-muted-foreground/30 outline-none border-none"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="excerpt"
                render={({ field }) => (
                  <FormItem className="mb-8">
                    <FormControl>
                      <textarea
                        rows={1}
                        placeholder="Add a short description..."
                        disabled={pending}
                        {...field}
                        className="w-full resize-none field-sizing-content bg-transparent text-muted-foreground text-lg md:text-xl leading-relaxed placeholder:text-muted-foreground/30 outline-none border-none"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <div className="border-t border-border mb-8" />

              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <Editor
                    key={saved?.id ?? 'new'}
                    value={field.value}
                    onChange={field.onChange}
                    format="html"
                    enableImagePasteDrop
                    onUploadImage={async (file) => ({ src: await upload(file), alt: file.name })}
                    onRequestImage={requestInlineImage}
                    className="cn-editor cn-editor-document"
                  />
                )}
              />

              {isAdmin && (
                <Card className="mt-10">
                  <CardHeader>
                    <CardTitle>Schema</CardTitle>
                    <CardDescription>Admins only.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid items-start gap-6 xl:grid-cols-2">
                    <div className="min-w-0 space-y-4">
                      <ArticleSchema control={form.control} saved={saved} kind={kind} />
                      <ExtraSchemaField disabled={pending} />
                    </div>
                    <SharingFields control={form.control} disabled={pending} upload={upload} bucket={k.bucket} />
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Lateral: publicar, detalles y SEO */}
            <div className="space-y-6">
              <PublishCard post={saved} publicBase={k.publicBase} preview={preview} noun={k.noun} dirty={dirty || !saved} pending={pending} onSave={onSave} onDelete={() => setDeleteOpen(true)} />

              <Card>
                <CardHeader><CardTitle>Details</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="slug"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>URL</FormLabel>
                        <div className="flex items-center rounded-md border border-input focus-within:ring-2 focus-within:ring-ring/40">
                          <span className="pl-3 text-sm text-muted-foreground whitespace-nowrap">{k.publicBase}/</span>
                          <FormControl>
                            <Input
                              className="border-0 pl-0 shadow-none focus-visible:ring-0"
                              disabled={pending}
                              {...field}
                              onChange={(e) => { setSlugTouched(true); field.onChange(e) }}
                            />
                          </FormControl>
                        </div>
                        <FormDescription>
                          {saved?.published ? `Changing it on a published ${k.noun} breaks links that point to the old URL.` : 'Fills in from the title.'}
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {categories && (
                    <FormField
                      control={form.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Category</FormLabel>
                          <Select value={field.value} onValueChange={field.onChange} disabled={pending}>
                            <FormControl>
                              <SelectTrigger className="w-full"><SelectValue placeholder="Select category…" /></SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {categories.map((c) => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}
                            </SelectContent>
                          </Select>
                          <FormDescription>Sent to Google as the article section.</FormDescription>
                        </FormItem>
                      )}
                    />
                  )}
                  <FormField
                    control={form.control}
                    name="author"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Author</FormLabel>
                        <FormControl>
                          <Input placeholder="Coach Paty" disabled={pending} {...field} />
                        </FormControl>
                        <FormDescription>A real name helps Google trust the article. Empty = Seattle Synchro.</FormDescription>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="tags"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tags</FormLabel>
                        <TagsInput value={field.value} onChange={field.onChange} disabled={pending} />
                      </FormItem>
                    )}
                  />
                  <p className="text-sm text-muted-foreground">≈ {calcReadTime(content ?? '')} min read</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>SEO</CardTitle></CardHeader>
                <CardContent>
                  <SeoFields control={form.control} disabled={pending} publicBase={k.publicBase} />
                </CardContent>
              </Card>

            </div>
          </form>
        </div>
      </div>

      <ImagePickerDialog
        open={inlinePickerOpen}
        onClose={() => closeInlinePicker(null)}
        onSelect={(url) => closeInlinePicker({ kind: 'url', src: url })}
        onUpload={upload}
        bucket={k.bucket}
        title="Insert image"
      />
      {deleteDialog({
        open: deleteOpen,
        onClose: () => setDeleteOpen(false),
        onDeleted: () => {
          leaving.current = true
          onDeleted()
        },
      })}
    </Form>
  )
}

/** Portada estilo documento: imagen a todo el ancho o el enlace "Add cover image". */
function CoverInput({ value, onChange, disabled, upload, bucket }: {
  value: string
  onChange: (url: string) => void
  disabled: boolean
  upload: (file: File) => Promise<string>
  bucket: MediaFolder
}) {
  const [open, setOpen] = useState(false)
  return (
    <>
      {value ? (
        <div className="group relative mb-8 aspect-[2/1] w-full overflow-hidden rounded-lg border border-border">
          <img src={value} alt="cover" className="h-full w-full object-cover" />
          <div className="absolute top-3 right-3 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
            <Button type="button" size="sm" variant="secondary" disabled={disabled} onClick={() => setOpen(true)}>Replace</Button>
            <Button type="button" size="icon-sm" variant="secondary" disabled={disabled} onClick={() => onChange('')} aria-label="Remove cover">
              <X />
            </Button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={disabled}
          onClick={() => setOpen(true)}
          className="group mb-8 flex items-center gap-2 text-[13px] text-muted-foreground/60 transition-colors hover:text-muted-foreground"
        >
          <Upload size={14} className="transition-transform group-hover:scale-110" /> Add cover image
        </button>
      )}
      <ImagePickerDialog
        open={open}
        onClose={() => setOpen(false)}
        onSelect={(url) => { onChange(url); setOpen(false) }}
        onUpload={upload}
        bucket={bucket}
        title="Cover image"
      />
    </>
  )
}

/** Imagen con su propio picker (subir o elegir de la biblioteca del blog). */
function ImageInput({ value, onChange, disabled, aspect, title, upload, bucket }: {
  value: string
  onChange: (url: string) => void
  disabled: boolean
  aspect: string
  title: string
  upload: (file: File) => Promise<string>
  bucket: MediaFolder
}) {
  const [open, setOpen] = useState(false)
  return (
    <>
      {value ? (
        <div className="relative overflow-hidden rounded-lg border border-border">
          <img src={value} alt="" className={cn('w-full object-cover', aspect)} />
          <div className="absolute top-3 right-3 flex gap-2">
            <Button type="button" size="sm" variant="secondary" disabled={disabled} onClick={() => setOpen(true)}>Replace</Button>
            <Button type="button" size="icon-sm" variant="secondary" disabled={disabled} onClick={() => onChange('')} aria-label="Remove image">
              <Trash2 />
            </Button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={disabled}
          onClick={() => setOpen(true)}
          className={cn('flex w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border text-sm text-muted-foreground transition-colors hover:bg-muted', aspect)}
        >
          <ImageIcon className="size-5" /> Choose image
        </button>
      )}
      <ImagePickerDialog
        open={open}
        onClose={() => setOpen(false)}
        onSelect={(url) => { onChange(url); setOpen(false) }}
        onUpload={upload}
        bucket={bucket}
        title={title}
      />
    </>
  )
}

export function Counter({ n, max }: { n: number; max: number }) {
  return (
    <span className={cn('text-xs tabular-nums', n > max ? 'font-medium text-destructive' : n > max * 0.9 ? 'text-amber-600' : 'text-muted-foreground')}>
      {n}/{max}
    </span>
  )
}

/** Vista previa de Google + SEO title y meta description. */
function SeoFields({ control, disabled, publicBase }: { control: Control<FormValues>; disabled: boolean; publicBase: string }) {
  const [title, slug, excerpt, metaTitle, metaDescription] = useWatch({ control, name: ['title', 'slug', 'excerpt', 'meta_title', 'meta_description'] })
  const defaultTitle = `${title || 'Title'} | Seattle Synchro`
  const defaultDescription = excerpt || 'The summary is used when this is empty.'
  return (
    <div className="min-w-0 space-y-4">
      <GooglePreview title={metaTitle || defaultTitle} description={metaDescription || defaultDescription} path={`${publicBase}/${slug || '…'}`} />
      <FormField
        control={control}
        name="meta_title"
        render={({ field }) => (
          <FormItem>
            <div className="flex items-center justify-between">
              <FormLabel>SEO title</FormLabel>
              <Counter n={field.value.length} max={TITLE_MAX} />
            </div>
            <FormControl><Input placeholder={defaultTitle} disabled={disabled} {...field} /></FormControl>
            <FormDescription>Leave empty to use the title.</FormDescription>
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="meta_description"
        render={({ field }) => (
          <FormItem>
            <div className="flex items-center justify-between">
              <FormLabel>Meta description</FormLabel>
              <Counter n={field.value.length} max={DESCRIPTION_MAX} />
            </div>
            <FormControl><Textarea rows={3} placeholder={defaultDescription} disabled={disabled} {...field} /></FormControl>
          </FormItem>
        )}
      />
    </div>
  )
}

/** Imagen para redes y noindex (solo admin). */
function SharingFields({ control, disabled, upload, bucket }: { control: Control<FormValues>; disabled: boolean; upload: (file: File) => Promise<string>; bucket: MediaFolder }) {
  return (
    <div className="space-y-4">
      <FormField
        control={control}
        name="og_image"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Social share image</FormLabel>
            <ImageInput value={field.value} onChange={field.onChange} disabled={disabled} aspect="aspect-[1200/630]" title="Social share image" upload={upload} bucket={bucket} />
            <FormDescription>Shown when the link is shared on Facebook, WhatsApp, iMessage, etc. Best at 1200×630. Empty = the cover image.</FormDescription>
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="noindex"
        render={({ field }) => (
          <FormItem className="flex items-center justify-between gap-4 rounded-md border border-border p-3">
            <div className="space-y-0.5">
              <FormLabel>Hide from search engines</FormLabel>
              <FormDescription>Adds “noindex” and takes it out of the sitemap. Google stops showing it.</FormDescription>
            </div>
            <FormControl>
              <Switch checked={field.value} onCheckedChange={field.onChange} disabled={disabled} />
            </FormControl>
          </FormItem>
        )}
      />
    </div>
  )
}

/** Aproximación de un resultado de Google. */
export function GooglePreview({ title, description, path }: { title: string; description: string; path: string }) {
  return (
    <div className="min-w-0 overflow-hidden rounded-md border border-border bg-white p-4 text-left font-[arial,sans-serif]">
      <p className="mb-2 text-[11px] font-medium tracking-wide text-neutral-500 uppercase">Google preview</p>
      <div className="flex items-center gap-2">
        <span className="flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F1F3F4]">
          <img src="/favicon.png" alt="" className="size-[18px]" />
        </span>
        <div className="min-w-0 leading-tight">
          <p className="text-[14px] text-[#202124]">Seattle Synchro</p>
          <p className="truncate text-[12px] text-[#4D5156]">https://seattlesynchro.com{path.split('/').filter(Boolean).map((c) => ` › ${c}`)}</p>
        </div>
      </div>
      <p className="mt-1.5 truncate text-[20px] leading-[1.3] text-[#1A0DAB]">{title}</p>
      <p className="line-clamp-2 text-[14px] leading-[1.58] text-[#4D5156]">{description}</p>
    </div>
  )
}

/** Lo que la página ya le envía a Google (postJsonLd), en vivo con lo que hay en el formulario. */
function ArticleSchema({ control, saved, kind }: { control: Control<FormValues>; saved: ArticleRow | null; kind: 'blog' | 'news' }) {
  const v = useWatch({ control }) as FormValues
  const extra = parseJsonLd(v.json_ld ?? '')
  const code = postJsonLd({
    slug: v.slug || '…',
    title: v.title || 'Title',
    description: v.meta_description || v.excerpt || '',
    cover_url: v.cover_url || null,
    og_image: v.og_image,
    author: v.author ?? '',
    tags: v.tags ?? [],
    published_at: saved?.published_at ?? null,
    updated_at: saved?.updated_at,
    json_ld: extra.ok ? v.json_ld : '',
    kind,
    category: v.category || null,
  })
  const rows: [string, string][] = [
    [kind === 'news' ? 'News article' : 'Blog post', v.title || 'Title'],
    ...(v.category ? [['Section', v.category] as [string, string]] : []),
    ['Breadcrumbs', `Home › ${KIND[kind].section === 'Post' ? 'Blog' : 'News'} › ${v.title || 'Title'}`],
    ['Author', authorIsClub(v.author ?? '') ? 'Seattle Synchro (the club) — a real name builds more trust' : `${v.author}, of Seattle Synchro`],
    ['Image', v.og_image ? 'Social share image' : v.cover_url ? 'Cover image' : 'Default image — add a cover'],
    ['Dates', saved?.published_at ? 'Published and last edited' : 'Set when you publish'],
    ['Keywords', v.tags?.join(' · ') || 'None — add tags'],
    ['Publisher', 'Seattle Synchro, with its logo'],
  ]
  if (extra.ok && extra.value.length) rows.push(['Extra', extra.value.map((o) => String((o as { '@type': unknown })['@type'])).join(' · ')])
  return (
    <div className="space-y-2 rounded-md border border-border p-3">
      <div className="text-sm font-medium">Schema the page already sends</div>
      <p className="text-sm text-muted-foreground">Built from this form, nothing to fill in. It updates as you edit.</p>
      <dl className="grid gap-x-4 gap-y-1.5 text-sm sm:grid-cols-[110px_minmax(0,1fr)]">
        {rows.map(([k, val]) => (
          <div key={k} className="contents">
            <dt className="text-muted-foreground">{k}</dt>
            <dd className="min-w-0">{val}</dd>
          </div>
        ))}
      </dl>
      <details>
        <summary className="cursor-pointer text-xs text-primary">View code</summary>
        <pre className="mt-2 max-h-80 overflow-y-auto rounded bg-muted p-3 font-mono text-xs break-all whitespace-pre-wrap">{JSON.stringify(code, null, 2)}</pre>
      </details>
    </div>
  )
}

const JSONLD_EXAMPLE = `[
  {
    "@type": "HowTo",
    "name": "How to do a ballet leg",
    "step": [{ "@type": "HowToStep", "text": "Float on your back." }]
  }
]`

/** JSON-LD escrito a mano que se suma al de la página. */
function ExtraSchemaField({ disabled }: { disabled: boolean }) {
  const { control } = useFormContext<FormValues>()
  return (
    <div className="space-y-2 rounded-md border border-border p-3">
      <div className="flex items-center gap-2 text-sm font-medium">
        Extra schema (JSON-LD) <Badge variant="outline" className="font-normal">Advanced</Badge>
      </div>
      <p className="text-sm text-muted-foreground">
        Added to the page's own schema. Use it for things the page doesn't describe yet (a HowTo, a Video, FAQs written in the body).{' '}
        <code>@context</code> is added for you.
      </p>
      <FormField
        control={control}
        name="json_ld"
        render={({ field }) => (
          <FormItem>
            <FormControl>
              <Textarea rows={10} spellCheck={false} className="font-mono text-xs" placeholder={JSONLD_EXAMPLE} disabled={disabled} {...field} />
            </FormControl>
            <FormDescription>An object or an array of objects, each with an "@type". Test it at search.google.com/test/rich-results.</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  )
}

/** Tags como chips: Enter o coma para agregar. */
function TagsInput({ value, onChange, disabled }: { value: string[]; onChange: (v: string[]) => void; disabled: boolean }) {
  const [input, setInput] = useState('')
  const add = () => {
    const t = input.trim().replace(/,$/, '')
    if (t && !value.includes(t)) onChange([...value, t])
    setInput('')
  }
  return (
    <div className="space-y-2">
      {value.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {value.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 text-xs font-medium">
              {tag}
              <button type="button" disabled={disabled} onClick={() => onChange(value.filter((x) => x !== tag))} className="text-muted-foreground hover:text-foreground" aria-label={`Remove ${tag}`}>
                <X size={10} strokeWidth={2.5} />
              </button>
            </span>
          ))}
        </div>
      )}
      <Input
        value={input}
        disabled={disabled}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add() } }}
        onBlur={add}
        placeholder="swimming, synchro…"
      />
      <FormDescription>Enter or comma to add.</FormDescription>
    </div>
  )
}
