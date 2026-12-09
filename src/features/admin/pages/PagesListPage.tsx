import { Link } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { ExternalLink, Pencil, Search } from 'lucide-react'
import { useState } from 'react'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'
import { Input } from '#/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '#/components/ui/table'
import { Tabs, TabsList, TabsTrigger } from '#/components/ui/tabs'
import { listEditedPages } from '#/features/site-blocks/page-blocks.service'
import { getSavedSeo } from '#/features/site-blocks/page-seo.service'
import { SEO_SEED, type PageSeo } from '#/lib/page-seo'
import { AdminPageHeader } from '../components/AdminPageHeader'
import { SITE_PAGES, type SitePage } from './inventory'
import { PageSeoDialog } from './page-seo-dialog'

const GROUPS = [...new Set(SITE_PAGES.map((p) => p.group))]
const fmt = (iso: string) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

/** Admin › Pages: todas las páginas del sitio, con filtros rápidos por sección. */
export function PagesListPage() {
  const edited = useQuery({ queryKey: ['page-blocks'], queryFn: listEditedPages })
  const seo = useQuery({ queryKey: ['page-seo'], queryFn: getSavedSeo })
  const [group, setGroup] = useState('All')
  const [q, setQ] = useState('')
  const [seoPage, setSeoPage] = useState<SitePage | null>(null)

  const needle = q.trim().toLowerCase()
  const match = (p: SitePage) =>
    (group === 'All' || p.group === group) && (!needle || [p.name, p.path, (seo.data?.[p.path] ?? SEO_SEED[p.path])?.title ?? ''].some((v) => v.toLowerCase().includes(needle)))
  const shown = GROUPS.map((g) => ({ g, pages: SITE_PAGES.filter((p) => p.group === g && match(p)) })).filter((x) => x.pages.length)

  return (
    <div className="space-y-6">
      <AdminPageHeader title="Pages" description="Every page of the website. Edit its sections, add new ones, hide or reorder them, with a live preview. Edit how each page shows on Google." />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs value={group} onValueChange={setGroup}>
          <TabsList className="h-auto flex-wrap">
            {['All', ...GROUPS].map((g) => (
              <TabsTrigger key={g} value={g}>
                {g} <span className="ml-1 text-xs text-muted-foreground">{g === 'All' ? SITE_PAGES.length : SITE_PAGES.filter((p) => p.group === g).length}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search pages…" className="pl-8" />
        </div>
      </div>

      {shown.map(({ g, pages }) => (
        <Card key={g}>
          <CardHeader><CardTitle>{g}</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[220px]">Page</TableHead>
                  <TableHead>What you can edit</TableHead>
                  <TableHead className="w-[260px] text-right" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {pages.map((p) => (
                  <Row key={p.path} page={p} editedAt={edited.data?.[p.path]} customSeo={!!seo.data?.[p.path]} onSeo={() => setSeoPage(p)} />
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ))}
      {!shown.length && <p className="py-12 text-center text-sm text-muted-foreground">No pages match your search.</p>}

      {seoPage && (
        <PageSeoDialog
          key={seoPage.path}
          path={seoPage.path}
          name={seoPage.name}
          saved={seo.data?.[seoPage.path] as PageSeo | undefined}
          open
          onOpenChange={(o) => !o && setSeoPage(null)}
        />
      )}
    </div>
  )
}

function Row({ page: p, editedAt, customSeo, onSeo }: { page: SitePage; editedAt?: string; customSeo: boolean; onSeo: () => void }) {
  const e = p.editor
  return (
    <TableRow>
      <TableCell>
        <div className="font-medium">{p.name}</div>
        <a href={p.path} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:underline">
          {p.path} <ExternalLink className="size-3" />
        </a>
      </TableCell>
      <TableCell className="text-sm whitespace-normal text-muted-foreground">
        <span className="flex flex-wrap items-center gap-2">
          {e.kind === 'sections' && (
            <>
              <Badge>Sections editor</Badge>
              Every section, plus new ones. {editedAt ? `Last published ${fmt(editedAt)}.` : 'Showing the original design.'}
            </>
          )}
          {e.kind === 'own' && e.what}
          {e.kind === 'soon' && <Badge variant="outline">Sections: coming soon</Badge>}
          {customSeo && <Badge variant="secondary">Custom SEO</Badge>}
        </span>
      </TableCell>
      <TableCell className="text-right">
        <div className="flex justify-end gap-2">
          <Button size="sm" variant="outline" onClick={onSeo}><Search /> SEO</Button>
          {e.kind === 'sections' && (
            <Button asChild size="sm">
              <Link to="/app/pages/edit" search={{ path: p.path }}><Pencil /> Edit page</Link>
            </Button>
          )}
          {e.kind === 'own' && (
            <Button asChild size="sm" variant="outline">
              <Link to={e.to}><Pencil /> Open editor</Link>
            </Button>
          )}
        </div>
      </TableCell>
    </TableRow>
  )
}
