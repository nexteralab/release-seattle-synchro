import { Link } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft, ExternalLink, Loader2, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '#/components/ui/button'
import { getPageBlocks } from '#/features/site-blocks/page-blocks.service'
import { getSavedSeo } from '#/features/site-blocks/page-seo.service'
import { PageSeoDialog } from './page-seo-dialog'
import { loadDesign } from '#/features/site-blocks/designs'
import { clearDraft } from '#/features/site-blocks/preview'
import { isBuilderPage } from '#/lib/page-blocks'
import { SectionsEditor } from './blocks-editor'
import { SITE_PAGES } from './inventory'
import { PreviewFrame } from './preview-frame'

/** Admin › Pages › Edit page: las secciones de una página, con la vista previa en vivo al lado. */
export function PageEditorPage({ path }: { path: string }) {
  const saved = useQuery({ queryKey: ['page-blocks', path], queryFn: () => getPageBlocks(path), staleTime: Infinity })
  const design = useQuery({ queryKey: ['page-design', path], queryFn: () => (isBuilderPage(path) ? loadDesign(path) : []), staleTime: Infinity })
  const [focus, setFocus] = useState<string | null>(null)
  const [seoOpen, setSeoOpen] = useState(false)
  const seo = useQuery({ queryKey: ['page-seo'], queryFn: getSavedSeo })
  // Al salir del editor, el borrador de la vista previa ya no aplica.
  useEffect(() => clearDraft, [])
  const page = SITE_PAGES.find((p) => p.path === path)

  if (!page || !isBuilderPage(path)) return <p className="p-8 text-sm text-muted-foreground">This page has no sections editor yet.</p>

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <Button asChild variant="ghost" size="sm" className="-ml-3">
            <Link to="/app/pages"><ArrowLeft /> All pages</Link>
          </Button>
          <h2 className="text-2xl font-bold tracking-tight">{page.name}</h2>
          <p className="text-sm text-muted-foreground">seattlesynchro.com{path === '/' ? '' : path}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setSeoOpen(true)}><Search /> Edit SEO</Button>
          <Button asChild variant="outline">
            <a href={path} target="_blank" rel="noreferrer"><ExternalLink /> View page</a>
          </Button>
        </div>
      </div>
      {seoOpen && !seo.isPending && (
        <PageSeoDialog path={path} name={page.name} saved={seo.data?.[path]} open onOpenChange={setSeoOpen} />
      )}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="min-w-0">
          {saved.isPending || design.isPending ? (
            <div className="flex justify-center py-24"><Loader2 className="animate-spin text-muted-foreground" /></div>
          ) : (
            <SectionsEditor path={path} saved={saved.data ?? null} design={design.data ?? []} onFocus={setFocus} />
          )}
        </div>
        <div className="hidden xl:block">
          <div className="sticky top-20 h-[calc(100svh-7rem)]">
            <PreviewFrame path={path} focus={focus} />
          </div>
        </div>
      </div>
    </div>
  )
}
